import { useState, useEffect } from 'react'
import { ChevronUp } from 'lucide-react'

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const handler = () => setVisible(window.scrollY > 400)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])
  return visible ? (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-24 right-6 z-40 w-10 h-10 rounded-full bg-white border border-surface-200 text-surface-600 shadow-md flex items-center justify-center hover:bg-primary-500 hover:text-white hover:border-primary-500 transition-all duration-200 hover:-translate-y-0.5"
      aria-label="Scroll to top"
    >
      <ChevronUp size={18} />
    </button>
  ) : null
}