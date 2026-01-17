'use client'

import { useState, useRef, useEffect, KeyboardEvent } from 'react'

interface Props {
  onSend: (message: string) => void
  onStop: () => void
  isLoading: boolean
  disabled?: boolean
}

export function ChatInput({ onSend, onStop, isLoading, disabled }: Props) {
  const [input, setInput] = useState('')
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`
    }
  }, [input])

  const handleSubmit = () => {
    if (input.trim() && !isLoading) {
      onSend(input)
      setInput('')
    }
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  return (
    <div className="relative z-10 border-t border-white/5 glass-strong">
      <div className="max-w-4xl mx-auto p-4">
        <div className="relative">
          {/* Glow effect */}
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl blur opacity-20" />
          
          <div className="relative flex items-end gap-3 glass rounded-2xl p-3 border border-white/10">
            <textarea
              ref={textareaRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask me anything..."
              disabled={disabled}
              rows={1}
              className="flex-1 bg-transparent resize-none outline-none text-white placeholder-gray-500 max-h-[200px] py-1"
            />
            
            {isLoading ? (
              <button
                onClick={onStop}
                className="flex-shrink-0 p-3 bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 rounded-xl transition-all btn-glow group"
                title="Stop generating"
              >
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <rect x="5" y="5" width="10" height="10" rx="1" />
                </svg>
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={!input.trim() || disabled}
                className="flex-shrink-0 p-3 bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed rounded-xl transition-all btn-glow group"
                title="Send message"
              >
                <svg className="w-5 h-5 text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            )}
          </div>
        </div>
        
        <div className="flex items-center justify-center gap-4 mt-3">
          <p className="text-xs text-gray-500">
            <kbd className="px-1.5 py-0.5 bg-white/5 rounded text-gray-400">Enter</kbd> to send
            <span className="mx-2">•</span>
            <kbd className="px-1.5 py-0.5 bg-white/5 rounded text-gray-400">Shift + Enter</kbd> for new line
          </p>
        </div>
      </div>
    </div>
  )
}
