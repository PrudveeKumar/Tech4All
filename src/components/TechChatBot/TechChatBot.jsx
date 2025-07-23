import { useState } from "react";
import { Send } from "lucide-react";

const TechChatBot = () => {
    const [messages, setMessages] = useState([
        { sender: "bot", text: "Hey! 👋 I’m your Tech Buddy. How can I help you today?" }
    ]);
    const [input, setInput] = useState("");

    const quickReplies = [
        "Guide me on AI Tools",
        "Give me Tech News Summary",
        "Suggest Gadgets",
        "Career Advice"
    ];

    const handleSend = (text) => {
        if (!text.trim()) return;

        setMessages([...messages, { sender: "user", text }]);
        setInput("");

        // Placeholder bot response (you can integrate OpenAI API here later)
        setTimeout(() => {
            setMessages(prev => [
                ...prev,
                { sender: "bot", text: "🤖 I'm processing your request..." }
            ]);
        }, 500);
    };

    return (
        <div className="flex flex-col h-screen bg-gradient-to-br from-gray-900 to-black text-white">
            <div className="p-4 text-xl font-bold border-b border-gray-700">Tech ChatBot 🤖</div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((msg, idx) => (
                    <div
                        key={idx}
                        className={`max-w-xs md:max-w-md px-4 py-2 rounded-lg ${
                            msg.sender === "bot"
                                ? "bg-gray-800 text-left"
                                : "bg-blue-600 ml-auto text-right"
                        }`}
                    >
                        {msg.text}
                    </div>
                ))}
            </div>

            {/* Quick Replies */}
            <div className="flex flex-wrap gap-2 px-4 py-2 border-t border-gray-700 bg-gray-800">
                {quickReplies.map((reply, idx) => (
                    <button
                        key={idx}
                        onClick={() => handleSend(reply)}
                        className="bg-gray-700 hover:bg-blue-500 transition text-sm px-3 py-1 rounded-full"
                    >
                        {reply}
                    </button>
                ))}
            </div>

            {/* Input Box */}
            <div className="flex items-center px-4 py-3 border-t border-gray-700 bg-gray-900">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type your message..."
                    className="flex-1 bg-gray-800 text-white p-2 rounded-lg outline-none"
                />
                <button onClick={() => handleSend(input)} className="ml-3 bg-blue-600 p-2 rounded-full hover:bg-blue-500">
                    <Send size={18} />
                </button>
            </div>
        </div>
    );
};

export default TechChatBot;
