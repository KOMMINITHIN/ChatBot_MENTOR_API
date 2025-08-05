# Mentor Chatbot - Final Project Report

## Project Overview

**Project Name:** Mentor - University Chatbot  
**Developer:** Kommi Nithin  
**Institution:** SRM University AP  
**Technology Stack:** Next.js, FastAPI, Python, RAG (Retrieval-Augmented Generation)  
**Completion Date:** July 2025  

## Executive Summary

Mentor is an intelligent university chatbot designed specifically for SRM University AP students, faculty, and staff. The system combines modern web technologies with advanced AI capabilities to provide accurate, contextual responses about university-related queries while also handling general academic and coding questions.

## System Architecture

### Frontend (Next.js Application)
- **Framework:** Next.js 15.3.3 with React 19
- **Styling:** TailwindCSS 4.1.8 with custom CSS
- **UI Components:** Lucide React icons, Framer Motion animations
- **3D Graphics:** Three.js with React Three Fiber
- **Features:**
  - Modern, responsive landing page with animated elements
  - Real-time chat interface with ChatGPT-style design
  - Dark theme with glassmorphism effects
  - Mobile-responsive design

### Backend (FastAPI + RAG System)
- **Framework:** FastAPI with Python
- **AI Model:** Meta Llama-4 Scout via Groq API
- **Vector Database:** FAISS (Facebook AI Similarity Search)
- **Embeddings:** SentenceTransformers (all-MiniLM-L6-v2)
- **Document Processing:** BeautifulSoup4, PyPDF2
- **Features:**
  - Retrieval-Augmented Generation (RAG) implementation
  - Real-time document ingestion
  - Context-aware responses with source citations
  - CORS-enabled API endpoints

## Key Features

### 1. University-Specific Knowledge Base
- **Data Sources:** 17+ official SRM AP web pages
- **PDF Support:** University documents and policies
- **Auto-Citation:** Responses include source links for verification
- **Real-time Updates:** Dynamic knowledge base expansion

### 2. Intelligent Query Processing
- **Context Detection:** Automatically identifies university vs. general queries
- **RAG Implementation:** Retrieves relevant context before generating responses
- **Response Quality:** Concise 2-3 line answers with professional tone
- **Fallback Handling:** Graceful handling of out-of-scope queries

### 3. Modern User Interface
- **Landing Page:** Professional design with animated elements
- **Chat Interface:** Clean, intuitive messaging system
- **Visual Feedback:** Loading states and error handling
- **Accessibility:** Responsive design for all devices

### 4. Data Management System
- **Batch Ingestion:** Process multiple URLs and PDFs
- **Vector Storage:** Efficient similarity search with FAISS
- **Document Chunking:** Optimized text segmentation (400 chars with 50 char overlap)
- **Incremental Updates:** Add new sources without rebuilding entire index

## Technical Implementation

### Frontend Architecture
```
app/
├── page.tsx          # Landing page with search functionality
├── chat/page.tsx     # Main chat interface
├── layout.tsx        # Global layout and metadata
├── globals.css       # Global styles
└── landing.css       # Landing page specific styles
```

### Backend Architecture
```
backend/
├── main.py           # FastAPI application with chat endpoint
├── ingest.py         # Document processing and indexing
├── requirements.txt  # Python dependencies
├── links.txt         # University URLs for ingestion
├── pdfs/            # University PDF documents
├── faiss_index.bin  # Vector database
└── docs_store.npy   # Document metadata storage
```

### API Endpoints
- `POST /chat` - Main chat endpoint accepting message arrays
- `POST /ingest/pdf` - Upload and process PDF documents
- `POST /ingest/url` - Process web URLs for knowledge base

## Data Sources

### Web Sources (17 URLs)
- University homepage and admission information
- Student services (health, wellness, affairs)
- Academic departments and research centers
- Campus facilities (hostels, sports, clubs)
- Anti-ragging policies and student support

### Document Sources
- University policies and procedures (PDF format)
- Academic regulations and guidelines
- Student handbook and resources

## Performance Metrics

### Response Quality
- **University Queries:** High accuracy with source citations
- **General Queries:** Concise, helpful responses
- **Response Time:** Sub-second response times
- **Context Relevance:** Effective RAG retrieval with 400-character chunks

### System Performance
- **Frontend:** Fast loading with Next.js optimization
- **Backend:** Efficient vector search with FAISS
- **Scalability:** Modular architecture for easy expansion
- **Reliability:** Error handling and graceful degradation

## Deployment Configuration

### Frontend Deployment
- **Development:** `npm run dev` with Turbopack
- **Production:** `npm run build && npm start`
- **Port:** 3000 (configurable)

### Backend Deployment
- **Development:** `uvicorn main:app --reload`
- **Production:** `uvicorn main:app --host 0.0.0.0 --port 8000`
- **Dependencies:** All listed in requirements.txt

## Security Features

- **CORS Configuration:** Properly configured for cross-origin requests
- **API Key Management:** Secure Groq API integration
- **Input Validation:** Pydantic models for request validation
- **Error Handling:** Comprehensive error responses

## Future Enhancements

### Planned Features
1. **User Authentication:** Student/faculty login integration
2. **Conversation History:** Persistent chat sessions
3. **Advanced Analytics:** Usage tracking and insights
4. **Multi-language Support:** Regional language capabilities
5. **Voice Interface:** Speech-to-text integration
6. **Mobile App:** Native mobile application

### Technical Improvements
1. **Caching Layer:** Redis for improved response times
2. **Database Integration:** PostgreSQL for user data
3. **Load Balancing:** Horizontal scaling capabilities
4. **Monitoring:** Application performance monitoring
5. **CI/CD Pipeline:** Automated deployment workflow

## Challenges Overcome

### Technical Challenges
1. **RAG Implementation:** Successfully integrated vector search with LLM
2. **Context Management:** Optimized chunk size and overlap for better retrieval
3. **UI/UX Design:** Created modern, accessible interface
4. **API Integration:** Seamless frontend-backend communication

### Data Challenges
1. **Web Scraping:** Handled various website structures
2. **PDF Processing:** Extracted clean text from university documents
3. **Context Relevance:** Fine-tuned retrieval parameters
4. **Response Quality:** Balanced conciseness with completeness

## Conclusion

The Mentor chatbot successfully demonstrates the integration of modern web technologies with advanced AI capabilities to create a practical, university-specific assistant. The system provides accurate, contextual responses while maintaining a professional user experience.

### Key Achievements
- ✅ Functional RAG-based chatbot with university knowledge
- ✅ Modern, responsive web interface
- ✅ Scalable architecture for future enhancements
- ✅ Comprehensive documentation and deployment guides
- ✅ Real-time document ingestion capabilities

### Impact
The Mentor chatbot serves as a valuable resource for the SRM University AP community, providing instant access to university information and general academic support. The system demonstrates the potential for AI-powered educational tools in enhancing student experience and institutional efficiency.

---

**Project Repository:** Desktop/version2  
**Documentation:** Complete with setup and deployment guides  
**Status:** Production-ready prototype  
**Next Steps:** User testing and feature expansion based on feedback
