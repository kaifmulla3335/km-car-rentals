import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, Sparkles, Shield, Headphones, Zap, MapPin, Car, Ban } from 'lucide-react';
import { useCars } from '../../hooks/useCars';
import CarCard from '../../components/cards/CarCard';
import SkeletonCard from '../../components/common/SkeletonCard';
import { useState } from 'react';
import FeatureDetailsModal from '../../components/modals/FeatureDetailsModal';

const AnimatedCounter = ({ target, suffix = '' }) => {
  const [count, setCount] = useState(0);
  useState(() => {
    let start = 0;
    const duration = 2000;
    const stepTime = Math.abs(Math.floor(duration / target));
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start === target) clearInterval(timer);
    }, stepTime);
    return () => clearInterval(timer);
  }, [target]);
  return <span>{count}{suffix}</span>;
};

const FEATURES = [
  { title: 'Fully Insured',     desc: 'All vehicles come with comprehensive insurance coverage for your peace of mind.',   Icon: Shield,     bg: 'bg-emerald-50', text: 'text-emerald-600' },
  { title: '24/7 Support',      desc: 'Round-the-clock customer support and roadside assistance whenever you need it.',    Icon: Headphones, bg: 'bg-primary-50', text: 'text-primary-600' },
  { title: 'Instant Booking',   desc: 'Book in under 2 minutes. Real-time availability and instant confirmation.',         Icon: Zap,        bg: 'bg-amber-50',   text: 'text-amber-600' },
  { title: '5 Pickup Points',   desc: 'Kolhapur Airport, Koregaon Park, Shivajinagar, Hinjewadi & Wakad.',                 Icon: MapPin,     bg: 'bg-rose-50',    text: 'text-rose-600' },
  { title: 'Premium Fleet',     desc: 'Every car serviced weekly. Clean, safe, and ready for your journey.',               Icon: Car,        bg: 'bg-purple-50',  text: 'text-purple-600' },
  { title: 'Free Cancellation', desc: 'Cancel up to 24 hours before pickup with no charges. No hidden fees.',              Icon: Ban,        bg: 'bg-cyan-50',    text: 'text-cyan-600' },
];

const STATS = [
  { num: 500, label: 'Premium Cars', suffix: '+' },
  { num: 50,  label: 'Locations',    suffix: '+' },
  { num: 247, label: 'Support',      suffix: '', isSpecial: true },
  { num: 99,  label: 'Satisfaction', suffix: '%' },
];

export default function Home() {
  const { cars, loading } = useCars();
  const featuredCars = cars.filter(c => c.badge === 'popular').slice(0, 3);
  const [selectedFeature, setSelectedFeature] = useState(null);
  const [isModalOpen, setIsModalOpen]         = useState(false);
  const handleFeatureClick = (f) => { setSelectedFeature(f); setIsModalOpen(true); };
  const handleCloseModal   = ()  => { setIsModalOpen(false); setSelectedFeature(null); };

  return (
    <>
      <Helmet>
        <title>KM Car Rentals — Premium Drive in Kolhapur</title>
        <meta name="description" content="Rent premium cars in Kolhapur. SUVs, sedans, hatchbacks and luxury cars." />
      </Helmet>

      {/* ── HERO ── */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white pt-28 pb-20 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{backgroundImage:"url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")"}} />
        <div className="container-app relative z-10 max-w-6xl mx-auto px-4">
          <div className="inline-flex items-center gap-1.5 sm:gap-2 bg-white/10 backdrop-blur-sm rounded-full px-3 sm:px-4 py-1.5 mb-6 max-w-[92vw]">
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-green-400 animate-pulse flex-shrink-0"></span>
            <span className="text-[11px] sm:text-sm font-medium whitespace-nowrap">
              Kolhapur's #1 <span className="hidden xs:inline">Premium </span>Car Rental · Since 2018
            </span>
          </div>
          <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-bold mb-5 leading-tight">
            <span className="block sm:inline">Find Your Perfect</span>{' '}
            <span className="block sm:inline text-yellow-400">Rental Car</span>
          </h1>
          <p className="text-lg sm:text-xl mb-10 text-blue-100 max-w-2xl mx-auto">
            Discover amazing deals on quality vehicles. Book now and drive away with confidence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link to="/cars" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-white text-primary-600 font-semibold rounded-xl hover:bg-blue-50 transition-all text-base shadow-lg">
              Browse Fleet <ArrowRight size={18} />
            </Link>
            <Link to="/ai-recommendation" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-white/10 border border-white/30 text-white font-semibold rounded-xl hover:bg-white/20 transition-all text-base">
              <Sparkles size={18} className="text-yellow-400" /> AI Car Picks
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 max-w-3xl mx-auto bg-white/10 backdrop-blur-sm rounded-2xl px-6 sm:px-10 py-5 sm:py-6">
            {STATS.map(({ num, label, suffix, isSpecial }) => (
              <div key={label} className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-white">
                  {isSpecial ? <span>24<span className="text-xl align-super">/</span>7</span> : <AnimatedCounter target={num} suffix={suffix} />}
                </div>
                <div className="text-xs sm:text-sm text-blue-200 mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="py-16 sm:py-20 bg-gradient-to-b from-surface-50 to-white">
        <div className="container-app max-w-6xl mx-auto px-4">
          <div className="text-center mb-10 sm:mb-12">
            <p className="text-primary-600 font-semibold tracking-wide uppercase text-sm mb-2">Why Choose Us</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-surface-900">
              Why Choose <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-primary-800">KM AutoRent?</span>
            </h2>
          </div>

          {/* Grid — 1 col mobile, 2 col tablet, 3 col desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {FEATURES.map(({ title, desc, Icon, bg, text }) => (
              <div
                key={title}
                className="group bg-white rounded-2xl p-5 sm:p-6 cursor-pointer
                  border border-surface-200
                  shadow-[0_2px_12px_rgba(0,0,0,0.06)]
                  hover:shadow-[0_8px_28px_rgba(59,130,246,0.13)]
                  hover:border-primary-200
                  hover:-translate-y-1.5
                  transition-all duration-300"
                onClick={() => handleFeatureClick({ title, desc, Icon, bg, text })}
              >
                {/* Icon badge */}
                <div className={`w-12 h-12 ${bg} ${text} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon size={22} />
                </div>
                {/* Title */}
                <h3 className="font-display text-base sm:text-lg text-surface-900 mb-2">{title}</h3>
                {/* Full desc — no clamp */}
                <p className="text-surface-500 text-sm leading-relaxed mb-4">{desc}</p>
                {/* CTA */}
                <button
                  className="flex items-center gap-1.5 text-xs font-semibold text-primary-600 hover:gap-2.5 transition-all duration-200"
                  onClick={e => { e.stopPropagation(); handleFeatureClick({ title, desc, Icon, bg, text }); }}
                >
                  More Details <ArrowRight size={12} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED CARS ── */}
      <section className="py-16 sm:py-20 bg-surface-50">
        <div className="container-app max-w-6xl mx-auto px-4">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-10 sm:mb-12">
            <div>
              <p className="text-primary-600 font-semibold tracking-wide uppercase text-sm mb-2">Featured Cars</p>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-surface-900">
                Our most <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-primary-800">popular</span> rides
              </h2>
            </div>
            <Link to="/cars" className="hidden sm:inline-flex items-center gap-2 text-primary-600 font-semibold hover:gap-3 transition-all mt-2 sm:mt-0">
              View all <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {loading
              ? [1,2,3].map(i => <SkeletonCard key={i} />)
              : featuredCars.map(car => <CarCard key={car.id} car={car} />)
            }
          </div>
          <div className="text-center mt-8 sm:hidden">
            <Link to="/cars" className="inline-flex items-center gap-2 px-6 py-3 border-2 border-primary-200 text-primary-600 font-semibold rounded-xl hover:bg-primary-50 transition-all">
              View Full Fleet <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── AI CTA ── */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="container-app max-w-6xl mx-auto px-4">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary-600 to-primary-800 p-6 md:p-12 text-white shadow-2xl">
            <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/4 blur-3xl" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/4 blur-3xl" />
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
              <div className="flex-1">
                <div className="text-4xl md:text-5xl mb-3">🤖</div>
                <h2 className="font-bold text-xl md:text-3xl text-white mb-2">Not sure which car? Let AI decide.</h2>
                <p className="text-blue-100 text-sm md:text-base max-w-md mx-auto md:mx-0">
                  Tell us your trip type, budget, and group size. Our AI will recommend the perfect car in seconds.
                </p>
              </div>
              <div className="flex-shrink-0">
                <Link to="/ai-recommendation"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-primary-600 font-semibold rounded-xl hover:bg-blue-50 transition-all text-sm md:text-base shadow-lg whitespace-nowrap">
                  <Sparkles size={18} /> Try AI Recommendation
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FeatureDetailsModal feature={selectedFeature} isOpen={isModalOpen} onClose={handleCloseModal} />
    </>
  );
}