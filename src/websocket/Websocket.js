import { useEffect, useRef, useState } from "react";

function SocketClient() {
  const ws = useRef(null);

  const [user, setUser] = useState("");
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    ws.current = new window.WebSocket("ws://localhost:8080");

    ws.current.onmessage = (event) => {
      const data = JSON.parse(event.data);

      if (data.type === "init") {
        setUser(data.user);
      }

      if (data.type === "message") {
        setMessages((prev) => [...prev, data]);
      }
    };

    return () => ws.current.close();
  }, []);

  const sendMessage = () => {
    if (!input.trim()) return;

    ws.current.send(
      JSON.stringify({
        type: "message",
        text: input,
      })
    );

    setInput("");
  };

  return (
    <div>
      <h3>You are: {user}</h3>

      <div style={{ border: "1px solid gray", padding: 10 }}>
        {messages.map((msg, i) => (
          <div key={i}>
            <b>{msg.user}</b>: {msg.text}
          </div>
        ))}
      </div>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && sendMessage()}
      />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
}

export default SocketClient;
