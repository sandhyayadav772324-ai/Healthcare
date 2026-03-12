import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MessageCircle, Send, Bot, User } from "lucide-react";

const Chatbot = () => {
  const [messages, setMessages] = useState([
    { type: "bot", text: "Hello! I'm your AI Health Assistant. How can I help you today?" }
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (input.trim()) {
      setMessages([...messages, { type: "user", text: input }]);
      setTimeout(() => {
        setMessages(prev => [...prev, {
          type: "bot",
          text: "Thank you for your question. Based on your health profile, I recommend consulting with a healthcare provider for personalized advice."
        }]);
      }, 500);
      setInput("");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">AI Health Chatbot</h1>
        <p className="text-slate-600 dark:text-slate-400 mt-2">
          Get instant health guidance and wellness advice from our AI assistant.
        </p>
      </div>

      <Card className="border-slate-200 dark:border-slate-800 flex flex-col" style={{ height: "500px" }}>
        <CardContent className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex gap-3 ${msg.type === "user" ? "justify-end" : "justify-start"}`}
            >
              {msg.type === "bot" && <Bot className="h-5 w-5 text-blue-600 dark:text-blue-400 flex-shrink-0" />}
              <div
                className={`max-w-xs px-4 py-2 rounded-lg ${
                  msg.type === "user"
                    ? "bg-blue-500 text-white rounded-br-none"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-bl-none"
                }`}
              >
                {msg.text}
              </div>
              {msg.type === "user" && <User className="h-5 w-5 text-slate-400 flex-shrink-0" />}
            </div>
          ))}
        </CardContent>

        <div className="border-t border-slate-200 dark:border-slate-800 p-4">
          <div className="flex gap-2">
            <Input
              placeholder="Ask me anything..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSend()}
              className="border-slate-200 dark:border-slate-800"
            />
            <Button
              onClick={handleSend}
              className="bg-gradient-to-r from-blue-500 to-emerald-500 text-white hover:opacity-90"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Chatbot;
