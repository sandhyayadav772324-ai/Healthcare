import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MessageCircle, X, Send, Bot, User } from "lucide-react";

type Message = { role: "bot" | "user"; text: string };

const defaultMessages: Message[] = [
  { role: "bot", text: "Hi! I'm your AI Health Assistant. How can I help you today?" },
];

const quickReplies = [
  "How to reduce stress?",
  "Healthy diet tips",
  "Sleep improvement",
];

export function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(defaultMessages);
  const [input, setInput] = useState("");

  const botResponses: Record<string, string> = {
    "stress": "Try deep breathing (4-7-8 technique), regular exercise, and limiting screen time before bed. Would you like a guided meditation?",
    "diet": "Focus on whole foods: fruits, vegetables, lean proteins, and whole grains. Reduce processed foods and sugar. Stay hydrated!",
    "sleep": "Maintain a consistent sleep schedule, keep your room dark and cool, avoid caffeine after 2 PM, and try relaxation techniques before bed.",
    "default": "I can help with stress management, diet tips, exercise plans, and mental wellness. What would you like to know?",
  };

  const getResponse = (msg: string) => {
    const lower = msg.toLowerCase();
    if (lower.includes("stress") || lower.includes("anxiety")) return botResponses.stress;
    if (lower.includes("diet") || lower.includes("food") || lower.includes("eat")) return botResponses.diet;
    if (lower.includes("sleep") || lower.includes("rest")) return botResponses.sleep;
    return botResponses.default;
  };

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = { role: "user" as const, text: input };
    const botMsg = { role: "bot" as const, text: getResponse(input) };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  };

  return (
    <>
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-6 right-6 h-14 w-14 rounded-full health-gradient shadow-lg flex items-center justify-center hover:opacity-90 transition-all hover:scale-105 z-50"
        >
          <MessageCircle className="h-6 w-6 text-primary-foreground" />
        </button>
      )}

      {open && (
        <div className="fixed bottom-6 right-6 w-80 sm:w-96 h-[480px] bg-card border border-border rounded-2xl shadow-2xl flex flex-col z-50 animate-fade-in overflow-hidden">
          <div className="health-gradient px-4 py-3 flex items-center justify-between rounded-t-2xl">
            <div className="flex items-center gap-2">
              <Bot className="h-5 w-5 text-primary-foreground" />
              <span className="font-semibold text-primary-foreground text-sm">Health Assistant</span>
            </div>
            <button onClick={() => setOpen(false)} className="text-primary-foreground/80 hover:text-primary-foreground">
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((msg, i) => (
              <div key={i} className={`flex gap-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                {msg.role === 'bot' && (
                  <div className="h-7 w-7 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
                    <Bot className="h-3.5 w-3.5 text-accent-foreground" />
                  </div>
                )}
                <div className={`max-w-[75%] rounded-xl px-3 py-2 text-sm ${
                  msg.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted text-foreground'
                }`}>
                  {msg.text}
                </div>
                {msg.role === 'user' && (
                  <div className="h-7 w-7 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                    <User className="h-3.5 w-3.5 text-primary-foreground" />
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="px-3 pb-2">
            <div className="flex gap-2 overflow-x-auto pb-2">
              {quickReplies.map((q) => (
                <button
                  key={q}
                  onClick={() => { setInput(q); }}
                  className="text-xs px-3 py-1.5 rounded-full border border-border text-muted-foreground hover:bg-muted whitespace-nowrap transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          <div className="px-3 pb-3">
            <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me anything..."
                className="flex-1 text-sm"
              />
              <Button type="submit" size="icon" className="health-gradient text-primary-foreground border-0 hover:opacity-90">
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
