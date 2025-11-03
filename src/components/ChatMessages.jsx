import { useState } from "react";
import ChatMessage from "./ChatMessage";

function ChatMessages() {
  const [chatMessages, setChatMessages] = useState([
    {
      message: "Hello Chatbot",
      sender: "user",
      id: "id1",
    },
    {
      message: "Hello, how can I help you?",
      sender: "bot",
      id: "id2",
    },
    {
      message: "Can you get me todays date",
      sender: "user",
      id: "id3",
    },
    {
      message: "Sure, todays date is October 27, 2025",
      sender: "bot",
      id: "id4",
    },
  ]);

  return (
    <div>

      {chatMessages.map((chatMessage) => (
        <ChatMessage
          message={chatMessage.message}
          sender={chatMessage.sender}
          key={chatMessage.id}
        />
      ))}
    </div>
  );
}
export default ChatMessages;
