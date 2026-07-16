/**
 * src/data/cars.js — Local images from src/assets/
 */

import MarutiSuzukiSwiftImg  from '../assets/MarutiSuzukiSwift.jpg'
import HyundaiI20Img         from '../assets/Hyundaii20.jpg'
import TataPunchImg          from '../assets/TataPunch.avif'
import HondaCityImg          from '../assets/HondaCity.jpg'
import HyundaiVernaImg       from '../assets/HyundaiVerna.jpg'
import SkodaSlaviaImg        from '../assets/SkodaSlavia.jpeg'
import HyundaiCretaImg       from '../assets/HyundaiCreta.webp'
import KiaSeltosImg          from '../assets/KiaSeltos.webp'
import MahindraScorpioNImg   from '../assets/MahindraScorpio-N.webp'
import TataHarrierImg        from '../assets/TataHarrier.png'
import ToyotaInnCrystaImg    from '../assets/ToyotaInnovaCrysta.avif'
import KiaCarensImg          from '../assets/KiaCarens.avif'
import MarutiSuzukiErtiga    from '../assets/MarutiSuzukiErtiga.avif'
import ToyotaFortunerImg     from '../assets/ToyotaFortuner.avif'
import JeepCompassImg        from '../assets/JeepCompass.jpeg'
import BMW3SeriesImg         from '../assets/BMW3Series.jpeg'
import MercedesBenzGLAImg    from '../assets/Mercedes-BenzGLA.avif'
import AudiQ3Img             from '../assets/AudiQ3.webp'
import TataNexonEVImg        from '../assets/TataNexonEV.avif'
import MGZSEVImg             from '../assets/MGZSEV.avif'

export const cars = [
  {
    id: 1, name: 'Maruti Suzuki Swift', brand: 'Maruti Suzuki', model: 'Swift ZXi+',
    category: 'Hatchback', fuelType: 'Petrol', transmission: 'Manual', seats: 5,
    pricePerDay: 1200, rating: 4.7, reviews: 284, available: true, badge: 'popular',
    deposit: 5000, mileage: 23.2, yearOfManuf: 2023, color: 'Pearl Arctic White',
    image: MarutiSuzukiSwiftImg, galleryImages: [MarutiSuzukiSwiftImg],
    features: ['AC', 'Bluetooth Audio', 'Reverse Camera', 'ABS', 'Airbags x4', 'Keyless Entry', 'USB Charging'],
    description: "India's best-selling hatchback. Nimble, fuel-efficient, and perfect for city commutes or weekend getaways around Kolhapur.",
  },
  {
    id: 2, name: 'Hyundai i20', brand: 'Hyundai', model: 'i20 Asta',
    category: 'Hatchback', fuelType: 'Petrol', transmission: 'Automatic', seats: 5,
    pricePerDay: 1600, rating: 4.8, reviews: 196, available: true, badge: 'new',
    deposit: 5000, mileage: 20.0, yearOfManuf: 2024, color: 'Titan Grey',
    image: HyundaiI20Img, galleryImages: [HyundaiI20Img],
    features: ['Sunroof', 'Wireless Charger', 'AC', 'Apple CarPlay', 'Android Auto', '8" Touchscreen', 'Rear Parking Sensors'],
    description: 'Premium hatchback with a plush interior and the convenience of an automatic — great for both city driving and highway stretches.',
  },
  {
    id: 3, name: 'Tata Punch', brand: 'Tata', model: 'Punch Creative',
    category: 'Hatchback', fuelType: 'Petrol', transmission: 'Automatic', seats: 5,
    pricePerDay: 1400, rating: 4.6, reviews: 142, available: true, badge: null,
    deposit: 5000, mileage: 18.8, yearOfManuf: 2023, color: 'Orcus White',
    image: TataPunchImg, galleryImages: [TataPunchImg],
    features: ['AC', 'Harman Audio', 'Reverse Camera', 'ABS+EBD', 'Connected Car Tech', 'iRA App'],
    description: "Tata's micro-SUV with a muscular stance and smart tech. Ideal for Kolhapur-Mahabaleshwar or weekend hill drives.",
  },
  {
    id: 4, name: 'Honda City', brand: 'Honda', model: 'City ZX CVT',
    category: 'Sedan', fuelType: 'Petrol', transmission: 'Automatic', seats: 5,
    pricePerDay: 2000, rating: 4.9, reviews: 412, available: true, badge: 'popular',
    deposit: 7000, mileage: 17.8, yearOfManuf: 2023, color: 'Lunar Silver',
    image: HondaCityImg, galleryImages: [HondaCityImg],
    features: ['Sunroof', 'Honda Sensing Safety Suite', 'AC', 'Apple CarPlay', 'Android Auto', 'Ventilated Front Seats', 'Lane Watch'],
    description: 'The gold standard of Indian sedans. Honda City offers refined comfort, outstanding build quality, and a silky CVT gearbox.',
  },
  {
    id: 5, name: 'Hyundai Verna', brand: 'Hyundai', model: 'Verna SX(O)',
    category: 'Sedan', fuelType: 'Petrol', transmission: 'Automatic', seats: 5,
    pricePerDay: 2200, rating: 4.8, reviews: 278, available: true, badge: 'new',
    deposit: 7000, mileage: 17.0, yearOfManuf: 2024, color: 'Tellurian Brown',
    image: HyundaiVernaImg, galleryImages: [HyundaiVernaImg],
    features: ['Panoramic Sunroof', 'Bose Sound System', 'ADAS', '10.25" Display', 'Wireless Charging', 'Ventilated Seats', '360° Camera'],
    description: "Hyundai's stunning new-gen Verna — the most feature-rich sedan in its class. Turn heads at every signal.",
  },
  {
    id: 6, name: 'Skoda Slavia', brand: 'Skoda', model: 'Slavia Style',
    category: 'Sedan', fuelType: 'Petrol', transmission: 'Automatic', seats: 5,
    pricePerDay: 2500, rating: 4.7, reviews: 98, available: false, badge: null,
    deposit: 8000, mileage: 16.3, yearOfManuf: 2023, color: 'Carbon Steel',
    image: SkodaSlaviaImg, galleryImages: [SkodaSlaviaImg],
    features: ['AC', 'Virtual Cockpit', 'Canton Sound System', 'Adaptive Cruise Control', 'LED Matrix Headlamps'],
    description: 'Czech engineering meets Indian roads. The Slavia delivers a European driving experience with a sporty 1.5L TSI engine.',
  },
  {
    id: 7, name: 'Hyundai Creta', brand: 'Hyundai', model: 'Creta SX(O)',
    category: 'SUV', fuelType: 'Petrol', transmission: 'Automatic', seats: 5,
    pricePerDay: 2800, rating: 4.9, reviews: 534, available: true, badge: 'popular',
    deposit: 8000, mileage: 16.8, yearOfManuf: 2024, color: 'Abyss Black Pearl',
    image: HyundaiCretaImg, galleryImages: [HyundaiCretaImg],
    features: ['Panoramic Sunroof', 'Bose 8-Speaker', 'ADAS Level 2', '10.25" Display', 'Wireless Charging', 'Ventilated Seats', '360° Camera', 'Blind Spot Monitor'],
    description: "India's no.1 SUV — completely redesigned for 2024. Loaded with tech, spacious cabin, and stylish new hues.",
  },
  {
    id: 8, name: 'Kia Seltos', brand: 'Kia', model: 'Seltos X-Line',
    category: 'SUV', fuelType: 'Petrol', transmission: 'Automatic', seats: 5,
    pricePerDay: 2700, rating: 4.8, reviews: 367, available: true, badge: null,
    deposit: 8000, mileage: 16.5, yearOfManuf: 2023, color: 'Matte Graphite',
    image: KiaSeltosImg, galleryImages: [KiaSeltosImg],
    features: ['Dual Pane Panoramic Sunroof', '360° Camera', 'Harman Kardon Audio', 'Drive Modes', 'Ambient Lighting', 'Wireless Charging'],
    description: "Kia Seltos X-Line — the matte finish edition that commands attention. Perfect for long highway drives.",
  },
  {
    id: 9, name: 'Mahindra Scorpio-N', brand: 'Mahindra', model: 'Scorpio-N Z8L',
    category: 'SUV', fuelType: 'Diesel', transmission: 'Automatic', seats: 7,
    pricePerDay: 3200, rating: 4.7, reviews: 203, available: true, badge: null,
    deposit: 10000, mileage: 14.5, yearOfManuf: 2023, color: 'Dazzling Silver',
    image: MahindraScorpioNImg, galleryImages: [MahindraScorpioNImg],
    features: ['4WD', 'Sony 3D Sound', 'Sunroof', 'ADAS', 'Air Suspension (Z8L)', 'Off-road Modes', 'Third Row Seats'],
    description: 'The new Scorpio-N redefines the true-blue SUV segment. Go anywhere — Ghat roads, Sahyadri hills, or Mumbai highways.',
  },
  {
    id: 10, name: 'Tata Harrier', brand: 'Tata', model: 'Harrier Adventure',
    category: 'SUV', fuelType: 'Diesel', transmission: 'Automatic', seats: 5,
    pricePerDay: 3000, rating: 4.6, reviews: 178, available: true, badge: null,
    deposit: 9000, mileage: 14.6, yearOfManuf: 2023, color: 'Supernova Copper',
    image: TataHarrierImg, galleryImages: [TataHarrierImg],
    features: ['Panoramic Sunroof', 'JBL 9-Speaker', 'ADAS', 'iRA Connected Tech', 'Terrain Modes', 'LED Signature DRL'],
    description: "Tata's flagship with bold Land Rover-derived design. Built for those who refuse to stay on the beaten path.",
  },
  {
    id: 11, name: 'Toyota Innova Crysta', brand: 'Toyota', model: 'Innova Crysta GX+',
    category: 'MPV', fuelType: 'Diesel', transmission: 'Manual', seats: 7,
    pricePerDay: 3500, rating: 4.9, reviews: 612, available: true, badge: 'popular',
    deposit: 10000, mileage: 13.7, yearOfManuf: 2023, color: 'Avant-Garde Bronze',
    image: ToyotaInnCrystaImg, galleryImages: [ToyotaInnCrystaImg],
    features: ['Captain Seats', 'AC (Front+Rear)', 'Toyota Safety Sense', 'Touchscreen', 'USB x6', 'Luggage Space 300L', 'Rear AC Vents'],
    description: "The undisputed king of Indian family and business travel. First choice for airport pickups, family trips, and everything in between.",
  },
  {
    id: 12, name: 'Kia Carens', brand: 'Kia', model: 'Carens Luxury Plus',
    category: 'MPV', fuelType: 'Petrol', transmission: 'Automatic', seats: 7,
    pricePerDay: 2900, rating: 4.7, reviews: 154, available: true, badge: null,
    deposit: 9000, mileage: 15.8, yearOfManuf: 2023, color: 'Glacier White Pearl',
    image: KiaCarensImg, galleryImages: [KiaCarensImg],
    features: ['Sliding 2nd Row', 'Panoramic Sunroof', 'Bose Sound', 'ADAS', 'Air Purifier', '6 Airbags', 'Wireless Charging'],
    description: 'Kia Carens — the modern MPV that does not compromise on style. A hit with families and corporate groups alike.',
  },
  {
    id: 13, name: 'Maruti Suzuki Ertiga', brand: 'Maruti Suzuki', model: 'Ertiga ZXi+',
    category: 'MPV', fuelType: 'CNG', transmission: 'Manual', seats: 7,
    pricePerDay: 2200, rating: 4.5, reviews: 321, available: true, badge: null,
    deposit: 7000, mileage: 26.1, yearOfManuf: 2022, color: 'Magma Grey',
    image: MarutiSuzukiErtiga, galleryImages: [MarutiSuzukiErtiga],
    features: ['Factory-fitted CNG', 'AC (Front+Rear)', 'Smartplay Studio', 'Rear Parking Sensor', '7 Seats', 'ABS+EBD'],
    description: 'The budget-friendly 7-seater with factory CNG — running cost barely ₹1.5/km. Ideal for long Kolhapur-Mumbai or Kolhapur-Goa runs.',
  },
  {
    id: 14, name: 'Toyota Fortuner', brand: 'Toyota', model: 'Fortuner Legender',
    category: 'SUV', fuelType: 'Diesel', transmission: 'Automatic', seats: 7,
    pricePerDay: 5500, rating: 4.9, reviews: 87, available: true, badge: 'luxury',
    deposit: 15000, mileage: 10.0, yearOfManuf: 2023, color: 'Super White',
    image: ToyotaFortunerImg, galleryImages: [ToyotaFortunerImg],
    features: ['4x4 with Diff Lock', 'JBL Premium Audio', 'Ventilated Seats', 'HUD', 'Toyota Safety Sense', '3rd Row', 'Terrain Select Modes'],
    description: 'The Fortuner Legender — a road presence that commands respect. Perfect for Kolhapur-Goa, hill stations, or making a statement.',
  },
  {
    id: 15, name: 'Jeep Compass', brand: 'Jeep', model: 'Compass Model S',
    category: 'SUV', fuelType: 'Petrol', transmission: 'Automatic', seats: 5,
    pricePerDay: 4500, rating: 4.7, reviews: 64, available: true, badge: 'luxury',
    deposit: 12000, mileage: 14.0, yearOfManuf: 2023, color: 'Techno',
    image: JeepCompassImg, galleryImages: [JeepCompassImg],
    features: ['10.1" UConnect 5', 'Meridian Sound', 'ADAS', 'Selec-Terrain', 'Panoramic Sunroof', 'Ventilated Seats', 'Wireless Charging'],
    description: "American muscle meets Italian design — the Jeep Compass Model S is a head-turner that's as capable off-road as on a highway.",
  },
  {
    id: 16, name: 'BMW 3 Series', brand: 'BMW', model: '320d M Sport',
    category: 'Luxury', fuelType: 'Diesel', transmission: 'Automatic', seats: 5,
    pricePerDay: 8000, rating: 5.0, reviews: 42, available: true, badge: 'luxury',
    deposit: 20000, mileage: 17.4, yearOfManuf: 2023, color: 'M Portimao Blue',
    image: BMW3SeriesImg, galleryImages: [BMW3SeriesImg],
    features: ['M Sport Package', 'Harman Kardon', 'Curved Display', 'Driving Assistant Pro', 'Ambient Lighting x6', 'Heated Seats', 'Sport Exhaust'],
    description: "The Ultimate Driving Machine. BMW's iconic 3 Series M Sport — rear-wheel drive heritage, silky diesel torque, and that unmistakable blue roundel.",
  },
  {
    id: 17, name: 'Mercedes-Benz GLA', brand: 'Mercedes-Benz', model: 'GLA 200 AMG Line',
    category: 'Luxury', fuelType: 'Petrol', transmission: 'Automatic', seats: 5,
    pricePerDay: 9500, rating: 5.0, reviews: 31, available: true, badge: 'luxury',
    deposit: 25000, mileage: 16.0, yearOfManuf: 2024, color: 'Polar White',
    image: MercedesBenzGLAImg, galleryImages: [MercedesBenzGLAImg],
    features: ['MBUX with AR Navigation', 'Burmester 3D Sound', 'AMG Aerodynamics', 'Ambient Lighting x64', 'MBUX Voice Assistant', 'Digital Cockpit'],
    description: 'The Mercedes-Benz GLA AMG Line — compact luxury SUV with star power. Arrive at every venue as the most stylish person in the room.',
  },
  {
    id: 18, name: 'Audi Q3', brand: 'Audi', model: 'Q3 Technology',
    category: 'Luxury', fuelType: 'Petrol', transmission: 'Automatic', seats: 5,
    pricePerDay: 8500, rating: 4.9, reviews: 28, available: false, badge: 'luxury',
    deposit: 22000, mileage: 15.5, yearOfManuf: 2023, color: 'District Green',
    image: AudiQ3Img, galleryImages: [AudiQ3Img],
    features: ['Audi Virtual Cockpit', 'Bang & Olufsen Sound', 'S Line Body Kit', 'Matrix LED', 'Quattro AWD', 'Ambient Lighting'],
    description: 'German precision in a sleek crossover package. The Audi Q3 Technology is tech-forward, beautifully sculpted, and deeply satisfying to drive.',
  },
  {
    id: 19, name: 'Tata Nexon EV', brand: 'Tata', model: 'Nexon EV Max',
    category: 'Electric', fuelType: 'Electric', transmission: 'Automatic', seats: 5,
    pricePerDay: 2400, rating: 4.8, reviews: 164, available: true, badge: 'new',
    deposit: 8000, mileage: 437, yearOfManuf: 2023, color: 'Intensi-Teal',
    image: TataNexonEVImg, galleryImages: [TataNexonEVImg],
    features: ['40.5 kWh Battery', 'Fast Charging (DC 50kW)', 'iRA Connected', 'One-Pedal Drive', 'Regen Braking Modes', 'JBL Audio', 'Air Purifier'],
    description: "India's best-selling EV — the Nexon EV Max offers 437 km on a single charge. Zero running cost, zero guilt.",
  },
  {
    id: 20, name: 'MG ZS EV', brand: 'MG', model: 'ZS EV Exclusive',
    category: 'Electric', fuelType: 'Electric', transmission: 'Automatic', seats: 5,
    pricePerDay: 2800, rating: 4.7, reviews: 88, available: true, badge: 'new',
    deposit: 9000, mileage: 461, yearOfManuf: 2023, color: 'Candy White',
    image: MGZSEVImg, galleryImages: [MGZSEVImg],
    features: ['50.3 kWh Battery', 'DC Fast Charging', 'MG Shield (5yr warranty)', '10.1" Touchscreen', 'Level 2 ADAS', 'PM 2.5 Air Filter', 'i-SMART Connected'],
    description: "MG ZS EV Exclusive — the longest-range EV under ₹30L. Spacious cabin, cutting-edge tech, and robust charging network.",
  },
]

export const BRANDS        = [...new Set(cars.map(c => c.brand))].sort()
export const CATEGORIES    = [...new Set(cars.map(c => c.category))].sort()
export const FUEL_TYPES    = [...new Set(cars.map(c => c.fuelType))].sort()
export const TRANSMISSIONS = ['Manual', 'Automatic']
export const SEAT_OPTIONS  = [...new Set(cars.map(c => c.seats))].sort((a,b) => a-b)

export const getCarById    = (id)  => cars.find(c => c.id === Number(id))
export const getAvailable  = ()    => cars.filter(c => c.available)
export const getByCategory = (cat) => cars.filter(c => c.category === cat)

export default cars