import { useState, useRef, useEffect } from 'react'
import { X, Send, Sparkles } from 'lucide-react'
import aiService from '../../services/aiService'
import clsx from 'clsx'

const QUICK_PROMPTS = [
  'Best car for a family trip?',
  'SUV under ₹3000/day?',
  'Car for Kolhapur to Goa trip?',
  '7-seater available?',
]

export default function AIChatWidget() {
  const [open, setOpen]       = useState(false)
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "Hello! 👋 I'm DriveIQ, your smart car rental assistant. Tell me about your trip — I'll find the perfect car for you! 🚗" }
  ])
  const [input, setInput]     = useState('')
  const [loading, setLoading] = useState(false)
  const [hasNew, setHasNew]   = useState(true)
  const endRef = useRef(null)

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages])

  const openChat  = () => { setOpen(true); setHasNew(false) }
  const closeChat = () => setOpen(false)

  const send = async (text) => {
    const msg = text || input.trim()
    if (!msg || loading) return
    setInput('')
    const newMessages = [...messages, { role: 'user', content: msg }]
    setMessages(newMessages)
    setLoading(true)
    try {
      const reply = await aiService.chat(
        newMessages.filter(m => m.role !== 'system').map(m => ({ role: m.role, content: m.content }))
      )
      setMessages(p => [...p, { role: 'assistant', content: reply }])
    } catch {
      setMessages(p => [...p, { role: 'assistant', content: 'Sorry, a technical issue occurred. Please try again! 🙏' }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {open && <div className="fixed inset-0 z-40" onClick={closeChat} />}

      {/* FAB */}
      <button onClick={open ? closeChat : openChat}
        className="fixed bottom-20 right-5 z-50 w-14 h-14 bg-primary-500 hover:bg-primary-600 text-white rounded-full shadow-glow flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95"
        aria-label="Toggle AI Chat"
      >
        <Sparkles size={22} />
        {hasNew && !open && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white animate-pulse" />
        )}
      </button>

      {/* Chat panel */}
      <div
        className={clsx(
          'fixed bottom-36 right-5 z-50 w-[360px] max-w-[calc(100vw-2.5rem)] flex flex-col rounded-2xl shadow-2xl border border-surface-200 bg-white transition-all duration-300 origin-bottom-right',
          open ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-90 pointer-events-none'
        )}
        style={{ height: '500px' }}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center gap-3 px-4 py-3.5 bg-surface-900 rounded-t-2xl flex-shrink-0">
          <div className="relative flex-shrink-0">
            <div className="w-9 h-9 bg-primary-500 rounded-xl flex items-center justify-center shadow-md">
              <Sparkles size={16} className="text-white" />
            </div>
            <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-yellow-400 rounded-full border-2 border-surface-900" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-white tracking-wide">DriveIQ</p>
            <p className="text-xs text-green-400 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-green-400 rounded-full inline-block animate-pulse" />
              Online · Replies instantly
            </p>
          </div>
          <button onClick={closeChat} className="text-surface-400 hover:text-white transition-colors p-1">
            <X size={18} />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {messages.map((m, i) => (
            <div key={i} className={clsx('flex gap-2', m.role === 'user' ? 'flex-row-reverse' : 'flex-row')}>
              {m.role === 'assistant' && (
                <div className="w-7 h-7 bg-primary-500 rounded-xl flex items-center justify-center flex-shrink-0 mt-1 shadow-sm">
                  <Sparkles size={13} className="text-white" />
                </div>
              )}
              <div className={clsx(
                'max-w-[80%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed',
                m.role === 'user'
                  ? 'bg-primary-500 text-white rounded-tr-sm'
                  : 'bg-surface-50 text-surface-800 rounded-tl-sm border border-surface-100'
              )}
                dangerouslySetInnerHTML={{ __html: m.content
                  .replace(/\*\*(.*?)\*\*/g, '<b>$1</b>')
                  .replace(/₹([\d,]+)/g, '<span style="color:#d97706;font-weight:600">₹$1</span>')
                  .replace(/\n/g, '<br/>')
                }}
              />
            </div>
          ))}
          {loading && (
            <div className="flex gap-2">
              <div className="w-7 h-7 bg-primary-500 rounded-xl flex items-center justify-center flex-shrink-0 mt-1">
                <Sparkles size={13} className="text-white" />
              </div>
              <div className="bg-surface-50 border border-surface-100 px-4 py-3 rounded-2xl rounded-tl-sm flex gap-1.5 items-center">
                {[0,1,2].map(i => (
                  <span key={i} className="w-1.5 h-1.5 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: `${i*0.15}s` }} />
                ))}
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        {/* Quick prompts */}
        {messages.length <= 1 && (
          <div className="px-3 pb-2 flex flex-wrap gap-1.5 flex-shrink-0">
            {QUICK_PROMPTS.map(p => (
              <button key={p} onClick={() => send(p)}
                className="text-xs text-primary-600 bg-primary-50 border border-primary-200 px-2.5 py-1.5 rounded-full hover:bg-primary-100 transition-colors font-medium"
              >
                {p}
              </button>
            ))}
          </div>
        )}

        {/* Input */}
        <div className="flex gap-2 p-3 border-t border-surface-200 flex-shrink-0">
          <input
            className="flex-1 bg-surface-50 border border-surface-200 rounded-xl px-3.5 py-2.5 text-sm text-surface-800 placeholder-surface-400 outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-400/10 transition-all"
            placeholder="Ask about cars, trips, pricing..."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && !e.shiftKey && send()}
          />
          <button onClick={() => send()}
            disabled={!input.trim() || loading}
            className="w-10 h-10 bg-primary-500 disabled:opacity-40 hover:bg-primary-600 text-white rounded-xl flex items-center justify-center transition-colors flex-shrink-0 shadow-sm"
          >
            <Send size={15} />
          </button>
        </div>
      </div>
    </>
  )
}