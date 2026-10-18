import uuid
from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel
from sqlalchemy.orm import Session
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain.prompts import PromptTemplate
from langchain.chains import LLMChain

from db.database import get_db
from models.db_models import Patient, Report
from auth.utils import get_current_patient
from reports.embeddings import chroma_manager
from config import settings

router = APIRouter(prefix="/query", tags=["query"])

class QueryRequest(BaseModel):
    report_id: uuid.UUID
    question: str

@router.post("")
def query_report(
    request_data: QueryRequest,
    current_patient: Patient = Depends(get_current_patient),
    db: Session = Depends(get_db)
):
    # 1. Verify ownership of the report by current patient
    report = db.query(Report).filter(
        Report.report_id == request_data.report_id,
        Report.patient_id == current_patient.patient_id
    ).first()
    
    if not report:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Report not found or access denied"
        )

    # Verify analysis is complete
    if report.processing_stage != "analysis_ready":
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Report processing is not complete. Current stage: {report.processing_stage}"
        )

    # 2. Retrieve relevant chunks from ChromaDB using MMR
    # Use n_results between 8 and 10 as requested
    chunks = chroma_manager.query_report_context(
        report_id=request_data.report_id,
        query_text=request_data.question,
        n_results=9
    )

    if not chunks:
        # Fallback to full extracted text if embeddings yield nothing
        context = report.extracted_text or ""
    else:
        context = "\n\n---\n\n".join(chunks)

    # 3. Setup Gemini Chat Model via LangChain
    # Gemini models: gemini-1.5-flash is ideal for fast Q&A RAG
    llm = ChatGoogleGenerativeAI(
        model="gemini-1.5-flash",
        google_api_key=settings.GEMINI_API_KEY,
        temperature=0.2
    )

    # Define prompt template
    prompt_template = """You are a helpful, professional medical report interpreter assistant.
Use the following extracted report context to answer the patient's question. 
If the answer cannot be determined from the context, use your medical knowledge to explain the terms or findings mentioned in the question, but make sure to declare that it is general information and not directly found in the uploaded report.

Always keep your tone professional, clear, empathetic, and explain medical jargon in simple terms.
Provide warnings that this does not substitute for real medical advice.

Report Context:
{context}

Patient Question: {question}

Helpful Answer:"""

    prompt = PromptTemplate(
        template=prompt_template,
        input_variables=["context", "question"]
    )

    # 4. Chain execution (Stateless per query)
    chain = LLMChain(llm=llm, prompt=prompt)
    answer = chain.run(context=context, question=request_data.question)

    return {
        "report_id": str(request_data.report_id),
        "question": request_data.question,
        "answer": answer.strip()
    }
