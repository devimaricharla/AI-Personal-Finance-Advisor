import { useState, useRef, useEffect } from "react";
import axios from "axios";

function App() {

  const [file, setFile] = useState(null);
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const chatEndRef = useRef(null);

  // Auto Scroll
  useEffect(() => {

    chatEndRef.current?.scrollIntoView({
      behavior: "smooth"
    });

  }, [messages]);

  // Upload PDF
  const uploadPDF = async () => {

    if (!file) {
      alert("Please select a PDF file");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {

      setLoading(true);

      await axios.post(
        "http://127.0.0.1:8000/upload",
        formData
      );

      const botMessage = {
        sender: "bot",
        text: "✅ PDF uploaded successfully. You can now ask finance questions."
      };

      setMessages((prev) => [...prev, botMessage]);

    } catch (error) {

      const errorMessage = {
        sender: "bot",
        text: "❌ Failed to upload PDF"
      };

      setMessages((prev) => [...prev, errorMessage]);

    } finally {

      setLoading(false);

    }
  };

  // Ask Question
  const askQuestion = async () => {

    if (!question.trim()) return;

    const userQuestion = question;

    // User Message
    const userMessage = {
      sender: "user",
      text: userQuestion
    };

    setMessages((prev) => [...prev, userMessage]);

    setQuestion("");

    try {

      setLoading(true);

      const res = await axios.get(
        `http://127.0.0.1:8000/ask?query=${userQuestion}`
      );

      const botMessage = {
        sender: "bot",
        text: res.data.response
      };

      setMessages((prev) => [...prev, botMessage]);

    } catch (error) {

      const errorMessage = {
        sender: "bot",
        text: "❌ Error getting AI response"
      };

      setMessages((prev) => [...prev, errorMessage]);

    } finally {

      setLoading(false);

    }
  };

  // Enter Key Support
  const handleKeyPress = (e) => {

    if (e.key === "Enter") {
      askQuestion();
    }

  };

  return (

    <div style={styles.appContainer}>

      {/* Sidebar */}
      <div style={styles.sidebar}>

        <div>

          <h2 style={styles.logo}>
            💰 Finance AI
          </h2>

          <p style={styles.sidebarText}>
            AI Personal Finance Advisor
          </p>

          <div style={styles.uploadSection}>

            <h3>Upload Financial PDF</h3>

            <input
              type="file"
              onChange={(e) => setFile(e.target.files[0])}
              style={styles.fileInput}
            />

            <button
              style={styles.uploadButton}
              onClick={uploadPDF}
            >
              Upload PDF
            </button>

          </div>

          <div style={styles.quickQuestions}>

            <h3>Quick Questions</h3>

            <button style={styles.quickBtn}>
              Shopping Expenses
            </button>

            <button style={styles.quickBtn}>
              Monthly Summary
            </button>

            <button style={styles.quickBtn}>
              Spending Analysis
            </button>

            <button style={styles.quickBtn}>
              Savings Report
            </button>

          </div>

        </div>

        <div style={styles.footer}>
          🚀 AI Powered Finance Assistant
        </div>

      </div>

      {/* Main Chat Area */}
      <div style={styles.chatSection}>

        {/* Header */}
        <div style={styles.chatHeader}>

          <div>
            <h2 style={{ margin: 0 }}>
              AI Personal Finance Advisor
            </h2>
            <p style={{ margin: 0, opacity: 0.7 }}>
              Smart Financial Assistant
            </p>
          </div>

          <div style={styles.onlineStatus}>
            🟢 Online
          </div>

        </div>

        {/* Chat Messages */}
        <div style={styles.chatContainer}>

          {messages.length === 0 && (

            <div style={styles.welcomeBox}>

              <h1>👋 Welcome</h1>

              <p>
                Upload your finance PDF and ask smart financial questions.
              </p>

            </div>

          )}

          {messages.map((msg, index) => (

            <div
              key={index}
              style={
                msg.sender === "user"
                  ? styles.userWrapper
                  : styles.botWrapper
              }
            >

              <div
                style={
                  msg.sender === "user"
                    ? styles.userMessage
                    : styles.botMessage
                }
              >

                <div style={{ whiteSpace: "pre-line" }}>
                  {msg.text}
                </div>

              </div>

            </div>

          ))}

          {loading && (

            <div style={styles.botWrapper}>

              <div style={styles.typingBubble}>
                Typing...
              </div>

            </div>

          )}

          <div ref={chatEndRef}></div>

        </div>

        {/* Input Area */}
        <div style={styles.inputArea}>

          <input
            type="text"
            placeholder="Ask your finance question..."
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={handleKeyPress}
            style={styles.input}
          />

          <button
            style={styles.sendButton}
            onClick={askQuestion}
          >
            Send
          </button>

        </div>

      </div>

    </div>
  );
}

const styles = {

  appContainer: {
    display: "flex",
    height: "100vh",
    backgroundColor: "#0f172a",
    color: "white",
    fontFamily: "Arial",
  },

  sidebar: {
    width: "280px",
    backgroundColor: "#111827",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    borderRight: "1px solid #1e293b",
  },

  logo: {
    marginBottom: "5px",
  },

  sidebarText: {
    opacity: 0.7,
    marginBottom: "30px",
  },

  uploadSection: {
    marginBottom: "30px",
  },

  fileInput: {
    marginTop: "10px",
    marginBottom: "15px",
    width: "100%",
  },

  uploadButton: {
    width: "100%",
    padding: "12px",
    backgroundColor: "#10b981",
    border: "none",
    color: "white",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "bold",
  },

  quickQuestions: {
    marginTop: "20px",
  },

  quickBtn: {
    width: "100%",
    marginBottom: "10px",
    padding: "12px",
    borderRadius: "10px",
    border: "none",
    backgroundColor: "#1e293b",
    color: "white",
    cursor: "pointer",
  },

  footer: {
    opacity: 0.6,
    fontSize: "14px",
  },

  chatSection: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
  },

  chatHeader: {
    padding: "20px",
    borderBottom: "1px solid #1e293b",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#111827",
  },

  onlineStatus: {
    backgroundColor: "#1e293b",
    padding: "8px 15px",
    borderRadius: "20px",
  },

  chatContainer: {
    flex: 1,
    overflowY: "auto",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },

  welcomeBox: {
    margin: "auto",
    textAlign: "center",
    opacity: 0.8,
  },

  userWrapper: {
    display: "flex",
    justifyContent: "flex-end",
  },

  botWrapper: {
    display: "flex",
    justifyContent: "flex-start",
  },

  userMessage: {
    backgroundColor: "#2563eb",
    padding: "15px",
    borderRadius: "18px",
    maxWidth: "70%",
    lineHeight: "1.6",
  },

  botMessage: {
    backgroundColor: "#1e293b",
    padding: "15px",
    borderRadius: "18px",
    maxWidth: "70%",
    lineHeight: "1.6",
  },

  typingBubble: {
    backgroundColor: "#1e293b",
    padding: "15px",
    borderRadius: "18px",
    width: "100px",
  },

  inputArea: {
    padding: "20px",
    display: "flex",
    gap: "10px",
    backgroundColor: "#111827",
    borderTop: "1px solid #1e293b",
  },

  input: {
    flex: 1,
    padding: "15px",
    borderRadius: "15px",
    border: "none",
    outline: "none",
    fontSize: "16px",
  },

  sendButton: {
    padding: "15px 25px",
    border: "none",
    backgroundColor: "#3b82f6",
    color: "white",
    borderRadius: "15px",
    cursor: "pointer",
    fontWeight: "bold",
  },
};

export default App; 