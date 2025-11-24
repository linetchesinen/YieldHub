import type { ChatMessage } from "../types/chat"

interface ChatMessagesProps {
  messages: ChatMessage[]
}

export function ChatMessages({ messages }: ChatMessagesProps) {
  return (
    <div className="flex flex-1 flex-col gap-3 overflow-y-auto p-4 bg-background">
      {messages.map((msg) => (
        <div
          key={msg.id}
          className={`flex flex-col ${
            msg.role === "user" ? "items-end" : "items-start"
          }`}
        >
          <div
            className={`
              max-w-[75%] px-4 py-2 rounded-xl
              ${msg.role === "user"
                ? "bg-primary text-primary-foreground"
                : "bg-card text-foreground"}
            `}
          >
            <p className="whitespace-pre-line text-base leading-relaxed">
              {msg.content}
            </p>
          </div>
          <span className="mt-1 text-xs text-text-secondary">
            {msg.timestamp}
          </span>
        </div>
      ))}
    </div>
  )
}
