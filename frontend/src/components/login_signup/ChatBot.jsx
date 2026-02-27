import React, { useState, useEffect, useRef } from "react";
import { FaRobot, FaTimes, FaPaperPlane, FaArrowRight } from "react-icons/fa";
import "./ChatBot.css";

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "bot",
      text: "Hello! 👋 How can I help you with AI-HRMS today?",
      options: [
        "Tell me about your HRMS features",
        "I need pricing information",
        "Book a demo",
        "Technical support",
      ],
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    // Make chatbot accessible globally
    window.chatBot = {
      openChat: () => setIsOpen(true),
    };
    return () => {
      window.chatBot = undefined;
    };
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateBotResponse = async (userMessage) => {
    setIsTyping(true);

    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    let response = {
      sender: "bot",
      text: "I'm here to help! Could you please specify what you'd like to know about our HRMS solution?",
      options: ["Features", "Pricing", "Implementation", "Support"],
    };

    // Simple response logic
    if (
      userMessage.toLowerCase().includes("price") ||
      userMessage.toLowerCase().includes("cost")
    ) {
      response.text =
        "Our pricing starts at $10 per user/month. Would you like to see our detailed pricing plans?";
      response.options = ["View pricing plans", "Book a demo", "Talk to sales"];
    } else if (userMessage.toLowerCase().includes("feature")) {
      response.text =
        "Our HRMS includes:\n• Employee Management\n• Attendance Tracking\n• Performance Analytics\n• Payroll Management\n\nWhich feature would you like to learn more about?";
      response.options = [
        "Employee Management",
        "Attendance System",
        "Performance Analytics",
        "Payroll",
      ];
    } else if (userMessage.toLowerCase().includes("demo")) {
      response.text =
        "I'd be happy to set up a demo for you! When would you like to schedule it?";
      response.options = ["This week", "Next week", "Talk to sales"];
    }

    setIsTyping(false);
    return response;
  };

  const handleSendMessage = async (text = input) => {
    if (!text.trim()) return;

    setLoading(true);

    // Add user message
    const userMessage = {
      id: messages.length + 1,
      sender: "user",
      text: text,
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");

    // Generate and add bot response
    try {
      const botResponse = await generateBotResponse(text);
      setMessages((prev) => [
        ...prev,
        {
          id: prev.length + 1,
          sender: "bot",
          text: botReply,
        },
      ]);
    } catch (error) {
      console.error("ChatGPT error:", error);
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "Sorry, something went wrong. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="chatbot-container">
      {isOpen && (
        <div className="chatbot-window">
          <div className="chatbot-header">
            <div className="chatbot-title">
              <FaRobot size={20} /> AI Assistant
            </div>
            <FaTimes
              className="chatbot-close"
              onClick={() => setIsOpen(false)}
            />
          </div>

          <div className="chatbot-messages">
            {messages.map((msg, i) => (
              <div key={i} className={`message ${msg.sender}`}>
                <div className="message-text">{msg.text}</div>
                {msg.options && (
                  <div className="message-options">
                    {msg.options.map((option, index) => (
                      <button
                        key={index}
                        className="option-button"
                        onClick={() => handleSendMessage(option)}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </div>
            )}
          </div>

          <div className="chatbot-input">
            <input
              type="text"
              placeholder="Type your question..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
              disabled={loading}
            />
            <button
              onClick={() => handleSendMessage()}
              disabled={loading || !input.trim()}
            >
              {loading ? (
                "Sending..."
              ) : (
                <>
                  Send <FaPaperPlane size={12} style={{ marginLeft: 4 }} />
                </>
              )}
            </button>
          </div>
        </div>
      )}

      <div
        className={`chatbot-button ${isOpen ? "open" : ""}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <FaRobot size={28} />
      </div>
    </div>
  );
}
