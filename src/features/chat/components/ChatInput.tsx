import { useState, useRef, useEffect } from "react"

interface ChatInputProps {
  onSend: (message: string) => void
}

export function ChatInput({ onSend }: ChatInputProps) {
  const [input, setInput] = useState("")
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      if (input.trim()) {
        onSend(input)
        setInput("")
      }
    }
  }

  useEffect(() => {
    const textarea = textareaRef.current
    if (textarea) {
      textarea.style.height = "auto"
      textarea.style.height = `${textarea.scrollHeight}px`
    }
  }, [input])

  return (
    <div className="border-t border-border bg-background p-4">
      <div className="flex items-end gap-3">
        <textarea
          ref={textareaRef}
          className="
            flex-1 resize-none rounded-lg border border-border
            bg-card p-3 text-base text-foreground
            placeholder:text-text-secondary
            outline-none focus:ring-2 focus:ring-primary/40
            transition-all
          "
          rows={1}
          placeholder="Type a message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button
          onClick={() => {
            if (input.trim()) {
              onSend(input)
              setInput("")
            }
          }}
          className="
            rounded-lg bg-primary px-5 py-2 text-primary-foreground
            hover:bg-primary-hover transition-colors text-base font-medium
          "
        >
          Send
        </button>
      </div>
    </div>
  )
}
