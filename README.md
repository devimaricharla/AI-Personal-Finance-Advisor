# 💰 AI Personal Finance Advisor

## 📌 Project Overview

AI Personal Finance Advisor is an AI-powered financial assistant that helps users analyze their expenses, track spending patterns, generate financial summaries, and receive personalized budgeting suggestions through an interactive chatbot interface.

The project combines **Retrieval-Augmented Generation (RAG)**, **Vector Search**, and a **Modern Chatbot UI** to provide intelligent financial insights from uploaded financial documents.

---

## 🚀 Features

### 📄 PDF Upload & Analysis

* Upload bank statements and financial reports
* Extract financial information from PDF documents

### 🤖 AI Chatbot

* Interactive real-time chatbot interface
* Ask multiple finance-related questions
* ChatGPT/WhatsApp-style conversation experience

### 🔍 RAG Pipeline

* Retrieval-Augmented Generation architecture
* Semantic search using vector embeddings
* Context-aware responses

### 📊 Financial Insights

* Expense tracking
* Spending analysis
* Monthly financial summaries
* Category-wise expense breakdown
* Savings analysis

### 💡 Smart Recommendations

* Budget planning suggestions
* Spending optimization tips
* Financial habit analysis

---

## 🛠️ Tech Stack

### Frontend

* React.js
* Vite
* Axios
* CSS

### Backend

* FastAPI
* Python

### AI & RAG

* LangChain
* FAISS Vector Database
* Hugging Face Embeddings

---

## 📂 Project Structure

```bash
AI-Personal-Finance-Advisor/
│
├── backend/
│   ├── agents/
│   ├── rag/
│   ├── main.py
│   ├── requirements.txt
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│
├── README.md
```

---

## ⚙️ Installation

### 1. Clone Repository

```bash
git clone https://github.com/devimaricharla/AI-Personal-Finance-Advisor.git

cd AI-Personal-Finance-Advisor
```

---

### 2. Backend Setup

```bash
cd backend

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt
```

Run Backend:

```bash
uvicorn main:app --reload
```

Backend URL:

```text
http://127.0.0.1:8000/docs
```

---

### 3. Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

---

## 💬 Example Questions

* How much did I spend on shopping?
* What is my total food expense?
* Show all my expenses.
* Analyze my spending habits.
* Give me my monthly financial summary.
* What is my biggest expense category?
* Give me budgeting advice.

---

## 📸 Sample Output

### Monthly Financial Summary

```text
📊 Monthly Financial Summary

🍔 Food Expense: ₹4850
🛍 Shopping Expense: ₹6700
🚕 Travel Expense: ₹1250
🎬 Entertainment Expense: ₹600
💡 Bills: ₹1800

💰 Savings: ₹5000

📈 Highest Spending Category:
Shopping (₹6700)
```

---

## 🎯 Learning Outcomes

This project helped me gain hands-on experience in:

* Full Stack Development
* AI Chatbot Development
* FastAPI APIs
* React Development
* Retrieval-Augmented Generation (RAG)
* Vector Databases (FAISS)
* Semantic Search
* PDF Data Processing

---

## 👨‍💻 Author

**Devi Maricharla**

B.Tech Computer Science Engineering Student

---

## 🙏 Acknowledgements

Special thanks to:

* SolveMPire Private Limited
* Syam Sundar Yadla
* Hanish Jyosyabhatla
* LOHITH .MEDISETTI
* Bhuvana Sarika Ch

for their guidance and support throughout the project.

---

## ⭐ If you like this project

Please consider giving this repository a ⭐ on GitHub.
