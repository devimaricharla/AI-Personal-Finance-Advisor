import { useState } from "react";
import axios from "axios";

function ChatBox() {

  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const askQuestion = async () => {

    const res = await axios.get(
      `http://127.0.0.1:8000/ask?query=${question}`
    );

    setAnswer(res.data.response);
  };

  return (
    <div>

      <input
        type="text"
        onChange={(e) => setQuestion(e.target.value)}
      />

      <button onClick={askQuestion}>
        Ask
      </button>

      <p>{answer}</p>

    </div>
  );
}

export default ChatBox;