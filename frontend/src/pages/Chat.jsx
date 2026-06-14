import { useState } from "react";
import API from "../services/api";

function Chat() {
  const token = localStorage.getItem("token");

  if (!token) {
    window.location.href = "/";
  }

  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");

  const sendMessage = async () => {
    try {
      const res = await API.post("/ai/chat", {
        message,
      });

      setReply(res.data.reply);
    } catch (error) {
      alert("AI Error");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen bg-gray-100">
      
      <div className="bg-blue-600 text-white p-4 flex justify-between">
        <h1 className="text-2xl font-bold">
          AI Developer Assistant
        </h1>

        <button
          onClick={handleLogout}
          className="bg-red-500 px-4 py-2 rounded"
        >
          Logout
        </button>
      </div>

      <div className="max-w-3xl mx-auto mt-10 bg-white p-6 rounded-xl shadow">

        <input
          type="text"
          placeholder="Ask anything..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full border p-3 rounded"
        />

        <button
          onClick={sendMessage}
          className="mt-4 bg-blue-600 text-white px-6 py-2 rounded"
        >
          Send
        </button>

        <div className="mt-6 p-4 bg-gray-100 rounded">
          <h3 className="font-bold mb-2">
            AI Response
          </h3>

          <p>{reply}</p>
        </div>

      </div>
    </div>
  );
}

export default Chat;