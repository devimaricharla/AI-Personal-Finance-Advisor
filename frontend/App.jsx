import { useState, useRef, useEffect } from "react";
import axios from "axios";

function App() {

  const [file, setFile] = useState(null);

  const [question, setQuestion] = useState("");

  const [messages, setMessages] = useState([]);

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
      alert("Please select a PDF");
      return;
    }

    const formData = new FormData();

    formData.append("file", file);

    try {

      await axios.post(
        "http://127.0.0.1:8000/upload",
        formData
      );

      const botMessage = {
        sender: "bot",
        text: "✅ PDF uploaded successfully"
      };

      setMessages((prev) => [
        ...prev,
        botMessage
      ]);

    } catch (error) {

      const errorMessage = {
        sender: "bot",
        text: "❌ Upload failed"
      };

      setMessages((prev) => [
        ...prev,
        errorMessage
      ]);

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

    setMessages((prev) => [
      ...prev,
      userMessage
    ]);

    setQuestion("");

    try {

      const res = await axios.get(
        `http://127.0.0.1:8000/ask?query=${userQuestion}`
      );

      // Bot Message
      const botMessage = {
        sender: "bot",
        text: res.data.response
      };

      setMessages((prev) => [
        ...prev,
        botMessage
      ]);

    } catch (error) {

      const errorMessage = {
        sender: "bot",
        text: "❌ Error getting response"
      };

      setMessages((prev) => [
        ...prev,
        errorMessage
      ]);

    }
  };

  // Enter Key Support
  const handleKeyPress = (e) => {

    if (e.key === "Enter") {
      askQuestion();
    }

  };

  return (

    <div style={styles.container}>

      {/* Header */}
      <div style={styles.header}>
        AI Personal Finance Advisor
      </div>

      {/* Upload Section */}
      <div style={styles.uploadContainer}>

        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <button
          style={styles.uploadButton}
          onClick={uploadPDF}
        >
          Upload PDF
        </button>

      </div>

      {/* Chat Area */}
      <div style={styles.chatContainer}>

        {messages.map((msg, index) => (

          <div
            key={index}
            style={
              msg.sender === "user"
                ? styles.userContainer
                : styles.botContainer
            }
          >

            <div
              style={
                msg.sender === "user"
                  ? styles.userMessage
                  : styles.botMessage
              }
            >

              {/* IMPORTANT FIX */}
              <div style={{ whiteSpace: "pre-line" }}>
                {msg.text}
              </div>

            </div>

          </div>

        ))}

        <div ref={chatEndRef}></div>

      </div>

      {/* Input Area */}
      <div style={styles.inputContainer}>

        <input
          type="text"
          placeholder="Type your finance question..."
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
  );
}

const styles = {

  container: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    backgroundColor: "#0f172a",
    color: "white",
    fontFamily: "Arial",
  },

  header: {
    backgroundColor: "#1e293b",
    padding: "20px",
    textAlign: "center",
    fontSize: "24px",
    fontWeight: "bold",
  },

  uploadContainer: {
    padding: "15px",
    display: "flex",
    gap: "10px",
    backgroundColor: "#111827",
  },

  uploadButton: {
    backgroundColor: "#10b981",
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: "5px",
    cursor: "pointer",
  },

  chatContainer: {
    flex: 1,
    overflowY: "auto",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },

  userContainer: {
    display: "flex",
    justifyContent: "flex-end",
  },

  botContainer: {
    display: "flex",
    justifyContent: "flex-start",
  },

  userMessage: {
    backgroundColor: "#2563eb",
    padding: "12px 16px",
    borderRadius: "15px",
    maxWidth: "70%",
  },

  botMessage: {
    backgroundColor: "#1e293b",
    padding: "12px 16px",
    borderRadius: "15px",
    maxWidth: "70%",
  },

  inputContainer: {
    display: "flex",
    padding: "15px",
    backgroundColor: "#111827",
    gap: "10px",
  },

  input: {
    flex: 1,
    padding: "12px",
    borderRadius: "10px",
    border: "none",
    outline: "none",
  },

  sendButton: {
    backgroundColor: "#3b82f6",
    color: "white",
    border: "none",
    padding: "12px 20px",
    borderRadius: "10px",
    cursor: "pointer",
  },
};

export default App;