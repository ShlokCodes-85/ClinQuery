import uuid
from typing import List
import chromadb
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain_google_genai import GoogleGenaiEmbeddings

from config import settings

class ChromaManager:
    def __init__(self):
        # Initialize persistent Chroma client
        self.client = chromadb.PersistentClient(path=settings.CHROMA_PATH)
        # Use Google Gemini Embeddings
        self.embeddings = GoogleGenaiEmbeddings(
            model="models/embedding-001",
            google_api_key=settings.GEMINI_API_KEY
        )
        # Default collection
        self.collection_name = "clinquery_reports"
        
    def get_or_create_collection(self):
        # We define a custom embedding function adapter for Chroma if needed, 
        # or we handle embedding generation manually, which is extremely robust and avoids version incompatibilities.
        return self.client.get_or_create_collection(name=self.collection_name)

    def add_report_text(self, report_id: uuid.UUID, patient_id: uuid.UUID, text: str):
        if not text.strip():
            return

        # Split text into chunks
        text_splitter = RecursiveCharacterTextSplitter(
            chunk_size=1000,
            chunk_overlap=200
        )
        chunks = text_splitter.split_text(text)
        if not chunks:
            return

        # Generate embeddings
        embeddings_list = self.embeddings.embed_documents(chunks)
        
        # Prepare metadata and IDs
        ids = [f"{report_id}-chunk-{i}" for i in range(len(chunks))]
        metadatas = [{
            "report_id": str(report_id),
            "patient_id": str(patient_id)
        } for _ in range(len(chunks))]

        collection = self.get_or_create_collection()
        collection.add(
            ids=ids,
            embeddings=embeddings_list,
            metadatas=metadatas,
            documents=chunks
        )

    def query_report_context(self, report_id: uuid.UUID, query_text: str, n_results: int = 10) -> List[str]:
        # Generate query embedding
        query_embedding = self.embeddings.embed_query(query_text)
        
        collection = self.get_or_create_collection()
        
        # Query ChromaDB using MMR / similarity search filtered by report_id
        # Chroma natively supports filtering via 'where' dictionary.
        results = collection.query(
            query_embeddings=[query_embedding],
            n_results=n_results,
            where={"report_id": str(report_id)}
        )
        
        # Return documents/chunks
        if results and "documents" in results and results["documents"]:
            return results["documents"][0]
        return []

chroma_manager = ChromaManager()
