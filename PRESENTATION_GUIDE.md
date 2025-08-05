# Mentor Chatbot - Presentation Guide

## 🎯 Project Introduction

### What is Mentor?
**Mentor** is an intelligent university chatbot specifically designed for SRM University AP. It combines the power of modern web technologies with advanced AI to provide instant, accurate responses to university-related queries and general academic questions.

### Key Highlights
- 🤖 **AI-Powered:** Uses Meta Llama-4 Scout via Groq API
- 🎓 **University-Specific:** Trained on official SRM AP content
- 🔍 **RAG Technology:** Retrieval-Augmented Generation for accurate responses
- 💻 **Modern Interface:** ChatGPT-style web application
- 📱 **Responsive Design:** Works on all devices

---

## 🏗️ System Architecture Overview

### Frontend Stack
```
Next.js 15.3.3 + React 19
├── TailwindCSS (Styling)
├── Framer Motion (Animations)
├── Three.js (3D Graphics)
└── Lucide React (Icons)
```

### Backend Stack
```
FastAPI + Python
├── Groq API (LLM)
├── FAISS (Vector Database)
├── SentenceTransformers (Embeddings)
└── RAG Implementation
```

### Data Flow
```
User Query → Context Retrieval → LLM Processing → Response + Citation
```

---

## 🚀 Live Demo Script

### Demo 1: University-Specific Query
**Query:** "What are the hostel facilities at SRM AP?"
**Expected Response:** Detailed information about hostel amenities with source link

### Demo 2: Academic Query
**Query:** "How do I apply for admission?"
**Expected Response:** Step-by-step admission process with official link

### Demo 3: General Query
**Query:** "Explain machine learning in simple terms"
**Expected Response:** Concise explanation without university context

### Demo 4: Campus Life Query
**Query:** "What clubs and societies are available?"
**Expected Response:** Information about student organizations with source

---

## 💡 Key Features Showcase

### 1. Intelligent Context Detection
- Automatically identifies university vs. general queries
- Routes to appropriate response generation
- Maintains conversation context

### 2. RAG Implementation
- **Retrieval:** Searches 17+ official SRM AP sources
- **Augmentation:** Enhances query with relevant context
- **Generation:** Produces accurate, cited responses

### 3. Modern User Experience
- **Landing Page:** Professional design with animations
- **Chat Interface:** Clean, intuitive messaging
- **Real-time Responses:** Instant feedback and loading states
- **Mobile Responsive:** Optimized for all screen sizes

### 4. Data Management
- **Dynamic Ingestion:** Add new sources without downtime
- **PDF Support:** Process university documents
- **Vector Search:** Efficient similarity matching
- **Source Citations:** Automatic link attribution

---

## 🔧 Technical Deep Dive

### RAG Pipeline
```python
# 1. Document Processing
text_chunks = chunk_text(document, size=400, overlap=50)

# 2. Embedding Generation
embeddings = model.encode(text_chunks)

# 3. Vector Storage
faiss_index.add(embeddings)

# 4. Query Processing
query_embedding = model.encode(user_query)
similar_chunks = faiss_index.search(query_embedding, k=3)

# 5. Response Generation
context = "\n".join(similar_chunks)
response = llm.generate(context + user_query)
```

### API Architecture
```python
@app.post("/chat")
def chat(req: ChatRequest):
    # Context retrieval for university queries
    if is_university_question(user_message):
        context_chunks = search_index(user_message)
        context = "\n".join([c["text"] for c in context_chunks])
    
    # LLM processing with system prompt
    response = groq_api.chat_completion(
        messages=[system_prompt, context, user_message]
    )
    
    # Add source citation for university responses
    if context_chunks:
        response += f"\n\nLearn more: [{source_url}]({source_url})"
    
    return response
```

---

## 📊 Performance Metrics

### Response Quality
- ✅ **Accuracy:** High precision for university queries
- ✅ **Relevance:** Context-aware responses
- ✅ **Conciseness:** 2-3 line responses as specified
- ✅ **Citations:** Automatic source attribution

### System Performance
- ⚡ **Response Time:** < 2 seconds average
- 🔍 **Search Efficiency:** FAISS vector similarity
- 📱 **UI Responsiveness:** Smooth animations and interactions
- 🔄 **Real-time Updates:** Dynamic knowledge base expansion

### Data Coverage
- 📚 **17+ Web Sources:** Official SRM AP pages
- 📄 **PDF Documents:** University policies and guides
- 🔄 **Expandable:** Easy addition of new sources
- 🎯 **Targeted Content:** University-specific information

---

## 🎨 User Interface Highlights

### Landing Page Features
- **Hero Section:** Prominent search functionality
- **Animated Elements:** Smooth transitions and effects
- **Professional Design:** Clean, modern aesthetic
- **Call-to-Action:** Direct path to chat interface

### Chat Interface Features
- **Message History:** Persistent conversation view
- **Typing Indicators:** Real-time feedback
- **Error Handling:** Graceful failure management
- **Source Links:** Clickable citations

### Design Philosophy
- **Minimalist:** Focus on functionality
- **Accessible:** WCAG compliance considerations
- **Responsive:** Mobile-first approach
- **Professional:** University-appropriate styling

---

## 🔄 Development Workflow

### Setup Process
```bash
# Frontend Setup
npm install
npm run dev

# Backend Setup
pip install -r requirements.txt
python ingest.py  # Build knowledge base
uvicorn main:app --reload
```

### Data Ingestion
```bash
# Add new URLs to links.txt
echo "https://new-srmap-page.edu.in" >> links.txt

# Add PDFs to pdfs/ directory
cp new-document.pdf pdfs/

# Rebuild knowledge base
python ingest.py
```

### Deployment
```bash
# Production Frontend
npm run build
npm start

# Production Backend
uvicorn main:app --host 0.0.0.0 --port 8000
```

---

## 🚀 Future Roadmap

### Phase 1: Enhanced Features
- 👤 **User Authentication:** Student/faculty login
- 💾 **Conversation History:** Persistent sessions
- 📊 **Analytics Dashboard:** Usage insights
- 🔔 **Notifications:** Important university updates

### Phase 2: Advanced Capabilities
- 🗣️ **Voice Interface:** Speech-to-text integration
- 🌐 **Multi-language:** Regional language support
- 📱 **Mobile App:** Native iOS/Android applications
- 🤝 **Integration:** LMS and university systems

### Phase 3: AI Enhancements
- 🧠 **Personalization:** User-specific responses
- 📈 **Learning:** Continuous improvement from interactions
- 🔮 **Predictive:** Proactive information delivery
- 🎯 **Specialization:** Department-specific knowledge

---

## 💼 Business Value

### For Students
- ⏰ **24/7 Availability:** Instant access to information
- 🎯 **Accurate Responses:** Reliable university information
- 📱 **Convenient Access:** Web-based, no app installation
- 🔗 **Source Verification:** Direct links to official pages

### For University
- 📞 **Reduced Support Load:** Automated query handling
- 📊 **Usage Analytics:** Insights into student needs
- 🔄 **Easy Updates:** Dynamic content management
- 💰 **Cost Effective:** Scalable support solution

### For IT Department
- 🛠️ **Easy Maintenance:** Simple content updates
- 📈 **Scalable Architecture:** Handle growing user base
- 🔒 **Secure Implementation:** Proper API management
- 📋 **Comprehensive Logging:** Full audit trail

---

## 🎯 Conclusion

### Project Success Metrics
- ✅ **Functional Prototype:** Complete working system
- ✅ **Modern Technology:** Latest frameworks and AI
- ✅ **University Integration:** Official content sources
- ✅ **User Experience:** Professional, intuitive interface
- ✅ **Scalable Design:** Ready for production deployment

### Key Achievements
1. **RAG Implementation:** Successfully integrated vector search with LLM
2. **University Knowledge:** Comprehensive SRM AP information base
3. **Modern Interface:** ChatGPT-style user experience
4. **Production Ready:** Complete with documentation and deployment guides

### Next Steps
1. **User Testing:** Gather feedback from students and faculty
2. **Content Expansion:** Add more university sources
3. **Feature Enhancement:** Implement planned improvements
4. **Production Deployment:** Launch for university community

---

## 📋 Code Structure Overview

### Frontend Code Structure
```
app/
├── page.tsx              # Landing page with search and animations
├── chat/page.tsx         # Main chat interface with message handling
├── chat/styles.css       # Chat-specific styling
├── layout.tsx            # Global layout and metadata
├── globals.css           # Global styles and variables
└── landing.css           # Landing page animations and effects
```

### Backend Code Structure
```
backend/
├── main.py               # FastAPI app with chat endpoint and RAG logic
├── ingest.py             # Document processing and FAISS indexing
├── requirements.txt      # Python dependencies
├── links.txt             # University URLs for knowledge base
├── pdfs/                 # University PDF documents
├── faiss_index.bin       # Vector database file
└── docs_store.npy        # Document metadata storage
```

### Key Code Components

#### 1. Chat Interface (app/chat/page.tsx)
```typescript
// Message handling with backend API
async function sendMessage(e: React.FormEvent) {
  const userMessage = { role: "user", content: input };
  setMessages((msgs) => [...msgs, userMessage]);

  const res = await fetch(BACKEND_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages: [...messages, userMessage] }),
  });

  const data = await res.json();
  const botReply = data.answer || "Sorry, I couldn't get a response.";
  setMessages((msgs) => [...msgs, { role: "assistant", content: botReply }]);
}
```

#### 2. RAG Backend (backend/main.py)
```python
@app.post("/chat")
def chat(req: ChatRequest):
    user_message = req.messages[-1]["content"]

    # Check if university-related query
    if is_university_question(user_message):
        context_chunks = search_index(user_message)
        context = "\n".join([c["text"] for c in context_chunks])
    else:
        context = ""

    # Generate response with Groq API
    response = requests.post(GROQ_API_URL, json=payload, headers=headers)
    answer = response.json()["choices"][0]["message"]["content"]

    # Add citation for university queries
    if context_chunks:
        source_url = context_chunks[0]["source"]
        answer += f"\n\nLearn more: [{source_url}]({source_url})"

    return JSONResponse(content={"answer": answer})
```

#### 3. Document Ingestion (backend/ingest.py)
```python
def main():
    docs = []

    # Process URLs from links.txt
    with open(LINKS_PATH, "r") as f:
        urls = [line.strip() for line in f if line.strip()]

    for url in urls:
        text = extract_text_from_url(url)
        for chunk in chunk_text(text):
            docs.append({"text": chunk, "source": url})

    # Generate embeddings and build FAISS index
    texts = [d["text"] for d in docs]
    embeddings = model.encode(texts).astype(np.float32)

    index = faiss.IndexFlatL2(embeddings.shape[1])
    index.add(embeddings)
    faiss.write_index(index, VECTOR_STORE_PATH)
```

---

**Thank you for your attention!**

*Questions and feedback are welcome.*
