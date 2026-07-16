import { X, CheckCircle, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'

const FEATURE_DETAILS = {
  'Fully Insured': {
    shortDesc: 'Every rental comes with comprehensive insurance coverage for a safe and worry-free journey.',
    features: ['Comprehensive Vehicle Coverage', 'Passenger Protection', 'Third-Party Liability Coverage', 'Zero Hidden Insurance Charges', 'Roadside Assistance Support'],
    cta: 'Drive With Confidence', ctaLink: '/cars'
  },
  '24/7 Support': {
    shortDesc: 'Our support team is available around the clock to assist you whenever you need help.',
    features: ['24/7 Customer Assistance', 'Instant WhatsApp Support', 'Emergency Roadside Help', 'Booking Assistance', 'Quick Issue Resolution'],
    cta: "We're Always Here", ctaLink: '/cars'
  },
  'Instant Booking': {
    shortDesc: 'Book your preferred vehicle in minutes with real-time availability and instant confirmation.',
    features: ['Fast Online Booking', 'Real-Time Availability', 'Instant Confirmation', 'Secure Booking Process', 'Easy Reservation Management'],
    cta: 'Book In Minutes', ctaLink: '/cars'
  },
  '5 Pickup Points': {
    shortDesc: 'Convenient pickup locations across Kolhapur for a smooth and hassle-free rental experience.',
    locations: ['Kolhapur Airport', 'Railway Station', 'Koregaon Park', 'Hinjewadi', 'Wakad'],
    features: ['Easy Accessibility', 'Quick Vehicle Collection', 'Multiple City Locations', 'Time Saving Pickup'],
    cta: 'Choose Your Location', ctaLink: '/cars'
  },
  'Premium Fleet': {
    shortDesc: 'Choose from a wide range of clean, well-maintained, and premium quality vehicles.',
    features: ['Regularly Serviced Vehicles', 'Clean & Sanitized Cars', 'Latest Vehicle Models', 'Comfortable Interiors', 'Reliable Performance'],
    cta: 'Explore Premium Cars', ctaLink: '/cars'
  },
  'Free Cancellation': {
    shortDesc: 'Enjoy flexible booking with free cancellation before your scheduled pickup time.',
    features: ['No Cancellation Charges', 'Flexible Travel Plans', 'Easy Cancellation Process', 'Instant Cancellation Request', 'Transparent Policies'],
    cta: 'Book Risk-Free', ctaLink: '/cars'
  }
}

// All modals use the same brand blue accent — consistent theme
const MODAL_ACCENT = 'bg-primary-500'

export default function FeatureDetailsModal({ feature, isOpen, onClose }) {
  if (!isOpen || !feature) return null
  const { title, Icon, bg } = feature
  const details = FEATURE_DETAILS[title]
  if (!details || !Icon) return null

  const accent = MODAL_ACCENT

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm" onClick={onClose}>
      <div className="relative w-full max-w-sm bg-white rounded-2xl shadow-2xl overflow-hidden" onClick={e => e.stopPropagation()}>

        {/* Header — icon + desc only, no repeated title */}
        <div className={`${accent} px-5 pt-5 pb-6 relative`}>
          <button onClick={onClose}
            className="absolute top-3 right-3 w-7 h-7 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors">
            <X size={15} className="text-white" />
          </button>
          <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center mb-3">
            <Icon size={26} className="text-white" />
          </div>
          <p className="text-white/90 text-sm leading-relaxed pr-6">{details.shortDesc}</p>
        </div>

        {/* Content */}
        <div className="p-5">
          {details.locations && (
            <div className="mb-4">
              <p className="text-xs font-semibold text-surface-500 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                <MapPin size={12} className="text-primary-500" /> Pickup Locations
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                {details.locations.map((loc, i) => (
                  <div key={i} className="flex items-center gap-1.5 text-xs text-surface-600 bg-surface-50 rounded-lg px-2.5 py-2 border border-surface-100">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary-400 flex-shrink-0" />
                    {loc}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mb-5">
            <p className="text-xs font-semibold text-surface-500 uppercase tracking-wider mb-2.5">What's Included</p>
            <div className="space-y-2">
              {details.features.map((f, i) => (
                <div key={i} className="flex items-center gap-2.5">
                  <CheckCircle size={14} className="text-emerald-500 flex-shrink-0" />
                  <span className="text-sm text-surface-600">{f}</span>
                </div>
              ))}
            </div>
          </div>

          <Link to={details.ctaLink} onClick={onClose}
            className={`flex items-center justify-center gap-2 w-full py-3 rounded-xl ${accent} text-white font-semibold text-sm hover:opacity-90 transition-opacity`}>
            {details.cta} →
          </Link>
        </div>
      </div>
    </div>
  )
}