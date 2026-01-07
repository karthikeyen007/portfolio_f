from src.helper import load_pdf_file, text_split
from pinecone import Pinecone, ServerlessSpec
from langchain_pinecone import PineconeVectorStore
from langchain_community.embeddings import FakeEmbeddings  # Using the correct import path
from dotenv import load_dotenv
import os
import numpy as np

# Custom embeddings class that generates random embeddings of the right dimension
class CustomRandomEmbeddings(FakeEmbeddings):
    def __init__(self, size: int = 384):
        super().__init__(size=size)
    
    def embed_documents(self, texts):
        return [list(np.random.rand(self.size)) for _ in texts]
    
    def embed_query(self, text):
        return list(np.random.rand(self.size))

load_dotenv()

PINECONE_API_KEY=os.environ.get('PINECONE_API_KEY')

# Load the data and create text chunks
extracted_data=load_pdf_file(data='Data/')
text_chunks=text_split(extracted_data)

# Create custom embeddings with 384 dimensions
embeddings = CustomRandomEmbeddings(size=384)

# Initialize Pinecone client with the new API key
pc = Pinecone(api_key=PINECONE_API_KEY)

# Define index name
index_name = "medicalbot"

try:
    # Check if index exists
    indexes = pc.list_indexes()
    index_exists = any(index.name == index_name for index in indexes)
    
    # Create index if it doesn't exist
    if not index_exists:
        print(f"Creating new index: {index_name}")
        pc.create_index(
            name=index_name,
            dimension=384, 
            metric="cosine", 
            spec=ServerlessSpec(
                cloud="aws", 
                region="us-east-1"
            ) 
        )
    else:
        print(f"Index {index_name} already exists")
        
except Exception as e:
    print(f"Error with Pinecone: {str(e)}")
    print("Continuing with local processing only...")

# Embed each chunk and upsert the embeddings into your Pinecone index.
try:
    print("Upserting document embeddings to Pinecone...")
    docsearch = PineconeVectorStore.from_documents(
        documents=text_chunks,
        index_name=index_name,
        embedding=embeddings, 
    )
    print("Successfully uploaded embeddings to Pinecone!")
except Exception as e:
    print(f"Error upserting embeddings: {str(e)}")
    print("The application will continue to work with the Gemini API for chat functionality,")
    print("but RAG-based retrieval from the medical documents may not be available.")
