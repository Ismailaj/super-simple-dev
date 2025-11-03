import React from "react";
import userImage from "../assets/user.png";
import botImage from "../assets/bot.png";

const ChatMessage = ({ message, sender }) => {
  //   if (sender === "bot") {
  //     return (
  //       <div>
  //         <img src={botImage} />
  //         {message}
  //       </div>
  //     );
  //   }

  return (
    <div>
      {sender === "bot" && <img src={botImage} width={40} />}
      {message}
      {sender === "user" && <img src={userImage} width={40} />}
    </div>
  );
};

export default ChatMessage;
