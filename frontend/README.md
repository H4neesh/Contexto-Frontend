# Contexto

Chatbot for educators to plan their study and detailed clarifications , conceptual and practical implementations of use cases based on the material uploaded locally without any internet connection, cloud setup or cross platform implementations.

Upload lesson plans or curriculum documents and ask questions about them.
Runs fully offline — no API keys, no cloud costs.

Detailed local implementation steps are included along with steps which we need to check before testing the application.

In Future automation steps needs to be added to this project so that it will be foolproof.

## Stack

- **LLM**:          Ollama (Mistral or Llama3, local)
- **Backend**:      FastAPI + LangChain
- **Vector Store**: ChromaDB (local)
- **Frontend**:     React + Vite

## Setup

### 1. Install Ollama

```bash
# macOS / Linux
curl -fsSL https://ollama.com/install.sh | sh

# Windows: https://ollama.com/download
```

Pull the model:
```bash
ollama pull mistral
```

### 2. Backend

```bash
cd contexto/backend
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

### 3. Frontend

```bash
cd contexto/frontend
npm install
```

## Running

Open 3 terminals:

**Terminal 1 — Ollama**
```bash
ollama serve
```

**Terminal 2 — Backend**
```bash
cd backend
source venv/bin/activate
uvicorn main:app --reload --port 8000
```

**Terminal 3 — Frontend**
```bash
cd frontend
npm run dev
```

Open http://localhost:5173

## Usage

1. Upload a PDF or DOCX document using the left panel
2. Ask questions about it in the chat

## Few checks before testing the application

- **Ollama not responding** — run `ollama serve` before starting the backend
- **CORS error**            — backend must be on port 8000, frontend on 5173
- **No answers**            — upload at least one document first
- **ChromaDB errors**       — delete the `contexto_store/` folder and re-upload
