'use client'

import { useEffect, useRef } from 'react'
import { Message } from '@/types/chat'
import { MessageBubble } from './MessageBubble'

interface Props {
  messages: Message[]
  isLoading: boolean
}

export function MessageList({ messages, isLoading }: Props) {
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  if (messages.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center relative z-10">
        <div className="text-center px-6">
          <div className="relative inline-block mb-6">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full blur-2xl opacity-30" />
            <div className="relative text-7xl">✨</div>
          </div>
          <h2 className="text-3xl font-bold mb-3 gradient-text">Welcome to CodeBro AI</h2>
          <p className="text-gray-400 mb-8 max-w-md mx-auto">
            Your intelligent coding companion. Ask me anything about code, debugging, or building amazing projects.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {['Explain React hooks', 'Debug my code', 'Write a function', 'Best practices'].map((suggestion) => (
              <span
                key={suggestion}
                className="px-4 py-2 glass rounded-full text-sm text-gray-300 hover:bg-white/10 transition-all cursor-default"
              >
                {suggestion}
              </span>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 overflow-y-auto scrollbar-thin relative z-10">
      <div className="max-w-4xl mx-auto p-6 space-y-6">
        {messages.map((message, index) => (
          <div key={message.id} className="message-enter" style={{ animationDelay: `${index * 0.05}s` }}>
            <MessageBubble message={message} />
          </div>
        ))}
        {isLoading && messages[messages.length - 1]?.content === '' && (
          <div className="flex items-center gap-3 text-gray-400 message-enter">
            <div className="flex gap-1.5">
              <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
              <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
              <span className="w-2 h-2 bg-pink-400 rounded-full animate-bounce" />
            </div>
            <span className="text-sm">Thinking...</span>
          </div>
        )}
        <div ref={bottomRef} />
      </div>
    </div>
  )
}
