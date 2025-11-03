import React, { useState } from "react";

const ChatInput = () => {
  const [inputText, setInputText] = useState("");

  const handleInput = (event) => {
    setInputText(event.target.value);
  };
  const sendMessage = () => {
    setChatMessages([
      ...chatMessages,
      {
        message: "test",
        sender: "user",
        id: crypto.randomUUID(),
      },
    ])
  };
  const placeholder = "Send a message to Chatbot";

  return (
    <div>
      <input
        onChange={handleInput}
        size={40}
        type="text"
        placeholder={placeholder}
      />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
};

export default ChatInput;
