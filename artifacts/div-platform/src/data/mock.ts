export const developers = [
  { name: "Ahmed Karim", specialty: "E-Commerce", rating: 4.9, price: 35, avatar: "AK" },
  { name: "Sara Nour", specialty: "Dashboards", rating: 4.8, price: 45, avatar: "SN" },
  { name: "Youssef Ali", specialty: "Portfolios", rating: 5.0, price: 30, avatar: "YA" },
  { name: "Lina Hassan", specialty: "Restaurants", rating: 4.7, price: 28, avatar: "LH" },
  { name: "Omar Fathy", specialty: "Hotels", rating: 4.9, price: 50, avatar: "OF" },
  { name: "Nadia Sherif", specialty: "E-Commerce", rating: 4.6, price: 40, avatar: "NS" },
  { name: "Khaled Mostafa", specialty: "Dashboards", rating: 4.8, price: 42, avatar: "KM" },
  { name: "Rana Ibrahim", specialty: "Portfolios", rating: 5.0, price: 25, avatar: "RI" },
];

export const templates = [
  { 
    name: "Admin Pro", 
    category: "Dashboards", 
    desc: "A clean admin panel template with sidebar navigation, charts, and data tables.", 
    features: ["Sidebar navigation", "Recharts integration", "User management table", "Dark/light mode toggle"],
    codeSnippet: `// Dashboard Layout
import { Sidebar } from "@/components/Sidebar"
import { StatGrid } from "@/components/StatGrid"

export default function Dashboard() {
  return (
    <div className="flex h-screen bg-black text-white">
      <Sidebar />
      <main className="flex-1 overflow-auto p-8">
        <h1 className="text-3xl font-bold mb-6">Overview</h1>
        <StatGrid data={metrics} />
        <div className="mt-8 grid grid-cols-2 gap-4">
          <RevenueChart />
          <RecentUsersTable />
        </div>
      </main>
    </div>
  )
}`
  },
  { 
    name: "Portfolio X", 
    category: "Portfolios", 
    desc: "A minimal, scroll-driven portfolio template for developers and designers.", 
    features: ["Smooth scroll animations", "Project gallery", "Skills section", "Contact form"],
    codeSnippet: `// Hero Section
import { motion } from "framer-motion"

export const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center">
      <div className="max-w-4xl mx-auto px-4">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-6xl font-bold"
        >
          Building digital products with intent.
        </motion.h1>
      </div>
    </section>
  )
}`
  },
  { 
    name: "ShopBase", 
    category: "E-Commerce", 
    desc: "A full product listing template with cart sidebar and checkout flow.", 
    features: ["Product grid", "Cart drawer", "Filter by category", "Checkout summary"],
    codeSnippet: `// Product Card
export function ProductCard({ product }) {
  const { addToCart } = useCart()
  
  return (
    <div className="group relative border border-white/10 rounded-lg p-4">
      <div className="aspect-square bg-white/5 rounded-md mb-4 overflow-hidden">
        <img src={product.image} className="object-cover w-full h-full group-hover:scale-105 transition-transform" />
      </div>
      <h3 className="font-medium">{product.name}</h3>
      <p className="text-muted-foreground">\${product.price}</p>
      <button 
        onClick={() => addToCart(product)}
        className="w-full mt-4 bg-primary text-black py-2 rounded font-medium opacity-0 group-hover:opacity-100 transition-opacity"
      >
        Add to Cart
      </button>
    </div>
  )
}`
  },
  { 
    name: "RestaurantUI", 
    category: "Restaurants", 
    desc: "A warm, menu-focused website template with online reservation form.", 
    features: ["Menu by category", "Reservation form", "Gallery lightbox", "Opening hours"],
    codeSnippet: `// Menu Item
export const MenuItem = ({ title, price, description }) => (
  <div className="flex flex-col gap-2 border-b border-white/10 pb-4">
    <div className="flex justify-between items-baseline">
      <h4 className="text-lg font-serif">{title}</h4>
      <span className="text-primary font-mono">\${price}</span>
    </div>
    <p className="text-sm text-gray-400 max-w-[80%]">{description}</p>
  </div>
)`
  },
  { 
    name: "HotelVista", 
    category: "Hotels", 
    desc: "A luxurious hotel landing with room showcase, amenities, and booking form.", 
    features: ["Room cards with pricing", "Amenities grid", "Booking date picker", "Testimonials slider"],
    codeSnippet: `// Booking Bar
import { DatePicker } from "@/components/DatePicker"

export function BookingBar() {
  return (
    <form className="flex bg-white/5 backdrop-blur-md border border-white/10 rounded-full p-2 max-w-3xl mx-auto">
      <div className="flex-1 px-4 border-r border-white/10">
        <label className="text-xs text-gray-400">Check In</label>
        <DatePicker />
      </div>
      <div className="flex-1 px-4">
        <label className="text-xs text-gray-400">Guests</label>
        <select className="w-full bg-transparent outline-none">
          <option>2 Adults, 1 Room</option>
        </select>
      </div>
      <button className="bg-primary text-black px-8 rounded-full font-medium">
        Book Now
      </button>
    </form>
  )
}`
  },
  { 
    name: "DevFolio", 
    category: "Portfolios", 
    desc: "A developer-focused portfolio with GitHub-style project cards and a terminal bio section.", 
    features: ["GitHub-style contribution graph", "Terminal-style intro", "Tech stack icons", "Blog section"],
    codeSnippet: `// Terminal Bio
export const Terminal = () => (
  <div className="rounded-lg bg-[#0d1117] border border-[#30363d] overflow-hidden font-mono text-sm">
    <div className="bg-[#161b22] px-4 py-2 border-b border-[#30363d] flex gap-2">
      <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
      <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
      <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
    </div>
    <div className="p-4 text-[#e6edf3]">
      <span className="text-[#7ee787]">~/portfolio</span> $ cat bio.txt<br/>
      <span className="text-[#a5d6ff]">Full-stack engineer building fast, scalable web experiences.</span>
      <br/><br/>
      <span className="text-[#7ee787]">~/portfolio</span> <span className="animate-pulse">_</span>
    </div>
  </div>
)`
  },
];