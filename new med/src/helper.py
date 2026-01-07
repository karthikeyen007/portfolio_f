import os
from pypdf import PdfReader

# Extract Data From the PDF File
def load_pdf_file(data):
    """Load PDF files from a directory and extract text content"""
    documents = []
    for file in os.listdir(data):
        if file.endswith('.pdf'):
            pdf_path = os.path.join(data, file)
            reader = PdfReader(pdf_path)
            for page in reader.pages:
                text = page.extract_text()
                if text.strip():  # Only add non-empty pages
                    documents.append(text)
    return documents


# Split the Data into Text Chunks
def text_split(extracted_data, chunk_size=500, overlap=20):
    """Split text into chunks with overlap"""
    text_chunks = []
    for text in extracted_data:
        # Clean and normalize text
        text = text.replace('\n', ' ').strip()
        words = text.split()
        
        # Create chunks with overlap
        for i in range(0, len(words), chunk_size - overlap):
            chunk = ' '.join(words[i:i + chunk_size])
            if chunk:  # Only add non-empty chunks
                text_chunks.append(chunk)
    
    return text_chunks
