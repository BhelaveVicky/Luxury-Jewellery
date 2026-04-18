
import React, { useState, useEffect, useMemo } from 'react';
import { 
  ShoppingBag, 
  Heart, 
  Search, 
  Menu, 
  X, 
  Star, 
  ArrowUp, 
  Mail, 
  Phone, 
  MapPin, 
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { PRODUCTS, REVIEWS } from './constants';
import { Product, Category, CartItem } from './types';
import { getJewelleryAdvice } from './geminiService';

// --- Components ---

const Navbar: React.FC<{ 
  onCartToggle: () => void; 
  onWishlistToggle: () => void;
  cartCount: number;
  wishlistCount: number;
}> = ({ onCartToggle, onWishlistToggle, cartCount, wishlistCount }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass-nav py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <button className="lg:hidden text-[#D4AF37]" onClick={() => setIsMobileMenuOpen(true)}>
          <Menu size={24} />
        </button>

        <div className="hidden lg:flex space-x-8">
          <a href="#home" className="text-sm tracking-widest text-[#D4AF37] hover:opacity-70 uppercase">Home</a>
          <a href="#collections" className="text-sm tracking-widest text-[#D4AF37] hover:opacity-70 uppercase">Collections</a>
          <a href="#about" className="text-sm tracking-widest text-[#D4AF37] hover:opacity-70 uppercase">Our Story</a>
        </div>

        <div className="text-center">
          <h1 className="text-2xl lg:text-3xl font-bold tracking-[0.2em] text-[#D4AF37] uppercase">L'Éclat Royal</h1>
          <p className="text-[10px] tracking-[0.4em] text-[#D4AF37]/60 hidden lg:block uppercase mt-1">Maison De Luxe</p>
        </div>

        <div className="flex items-center space-x-6">
          <div className="hidden lg:flex space-x-8 mr-8">
             <a href="#contact" className="text-sm tracking-widest text-[#D4AF37] hover:opacity-70 uppercase">Concierge</a>
          </div>
          <button onClick={onWishlistToggle} className="relative text-[#D4AF37] hover:opacity-70 transition">
            <Heart size={20} />
            {wishlistCount > 0 && <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] px-1.5 py-0.5 rounded-full border border-[#D4AF37]">{wishlistCount}</span>}
          </button>
          <button onClick={onCartToggle} className="relative text-[#D4AF37] hover:opacity-70 transition">
            <ShoppingBag size={20} />
            {cartCount > 0 && <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] px-1.5 py-0.5 rounded-full border border-[#D4AF37]">{cartCount}</span>}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-[#0A0A0A] z-[60] p-8 flex flex-col">
          <div className="flex justify-end">
            <button onClick={() => setIsMobileMenuOpen(false)} className="text-[#D4AF37]"><X size={32} /></button>
          </div>
          <div className="flex flex-col items-center justify-center flex-grow space-y-12 text-2xl tracking-[0.2em] font-serif uppercase text-[#D4AF37]">
            <a href="#home" onClick={() => setIsMobileMenuOpen(false)}>Home</a>
            <a href="#collections" onClick={() => setIsMobileMenuOpen(false)}>Collections</a>
            <a href="#about" onClick={() => setIsMobileMenuOpen(false)}>Our Story</a>
            <a href="#contact" onClick={() => setIsMobileMenuOpen(false)}>Concierge</a>
          </div>
        </div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&q=80&w=2000" 
          alt="Luxury Jewelry Background" 
          className="w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>
      
      <div className="relative z-10 text-center px-6 max-w-4xl animate-in fade-in duration-1000">
        <p className="text-[#D4AF37] tracking-[0.5em] uppercase text-sm mb-6">Established 1924</p>
        <h2 className="text-5xl md:text-8xl text-white font-bold mb-8 tracking-tight">Timeless Brilliance, <br/> Royally Crafted.</h2>
        <p className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light italic">
          Indulge in the finest collection of handcrafted masterpieces that capture the essence of pure luxury.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <a href="#collections" className="px-10 py-4 bg-[#D4AF37] text-white tracking-widest uppercase text-sm hover:bg-white hover:text-[#0A0A0A] transition-all duration-300 gold-glow">
            View Collection
          </a>
          <a href="#about" className="px-10 py-4 border border-white/50 text-white tracking-widest uppercase text-sm hover:bg-white hover:text-[#0A0A0A] transition-all duration-300">
            Our Heritage
          </a>
        </div>
      </div>
      
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-white/50">
        <ArrowUp className="rotate-180" size={24} />
      </div>
    </section>
  );
};

const ProductCard: React.FC<{ 
  product: Product; 
  onAddToCart: (p: Product) => void;
  onAddToWishlist: (p: Product) => void;
  isWishlisted: boolean;
  onOpenDetail: (p: Product) => void;
}> = ({ product, onAddToCart, onAddToWishlist, isWishlisted, onOpenDetail }) => {
  return (
    <div className="group relative bg-white border border-[#D4AF37]/10 p-4 transition-all duration-500 hover:shadow-2xl hover:border-[#D4AF37]/30">
      <div className="relative overflow-hidden aspect-square mb-6">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
          <button 
            onClick={() => onAddToCart(product)}
            className="p-3 bg-white text-[#0A0A0A] rounded-full hover:bg-[#D4AF37] hover:text-white transition-colors"
          >
            <ShoppingBag size={20} />
          </button>
          <button 
             onClick={() => onOpenDetail(product)}
             className="p-3 bg-white text-[#0A0A0A] rounded-full hover:bg-[#D4AF37] hover:text-white transition-colors"
          >
            <Search size={20} />
          </button>
        </div>
        <button 
          onClick={() => onAddToWishlist(product)}
          className={`absolute top-4 right-4 p-2 rounded-full backdrop-blur-md transition-colors ${isWishlisted ? 'bg-[#D4AF37] text-white' : 'bg-white/70 text-[#D4AF37]'}`}
        >
          <Heart size={18} fill={isWishlisted ? "white" : "none"} />
        </button>
      </div>
      
      <div className="text-center">
        <p className="text-[10px] text-[#D4AF37] tracking-[0.2em] uppercase mb-1">{product.category}</p>
        <h3 className="text-lg font-serif mb-2">{product.name}</h3>
        <p className="text-[#D4AF37] font-medium tracking-wide">${product.price.toLocaleString()}</p>
      </div>
    </div>
  );
};

const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'bot', text: string }[]>([
    { role: 'bot', text: 'Welcome to the L’Éclat Royal Private Concierge. How may I assist you in finding your perfect masterpiece today?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);
    
    const botResponse = await getJewelleryAdvice(userMsg);
    setMessages(prev => [...prev, { role: 'bot', text: botResponse || 'I apologize, something went wrong.' }]);
    setLoading(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      {isOpen ? (
        <div className="w-[350px] h-[500px] bg-black border border-[#D4AF37] rounded-2xl flex flex-col shadow-2xl overflow-hidden animate-in zoom-in duration-300">
          <div className="bg-[#D4AF37] p-4 flex justify-between items-center">
            <div className="flex items-center gap-2 text-white">
              <Sparkles size={20} />
              <span className="font-serif tracking-widest text-sm uppercase">Luxury Concierge</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white"><X size={20} /></button>
          </div>
          
          <div className="flex-grow overflow-y-auto p-4 space-y-4 custom-scrollbar">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 text-sm rounded-2xl ${m.role === 'user' ? 'bg-[#D4AF37] text-white rounded-br-none' : 'bg-white/10 text-white/90 rounded-bl-none'}`}>
                  {m.text}
                </div>
              </div>
            ))}
            {loading && <div className="text-white/50 text-xs italic">Typing...</div>}
          </div>
          
          <div className="p-4 border-t border-white/10 flex gap-2">
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask about diamonds, gifts, styles..."
              className="flex-grow bg-white/5 text-white p-2 rounded-lg text-sm border border-white/20 focus:outline-none focus:border-[#D4AF37]"
            />
            <button onClick={handleSend} className="bg-[#D4AF37] text-white p-2 rounded-lg"><ChevronRight size={20} /></button>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="w-16 h-16 bg-[#0A0A0A] border-2 border-[#D4AF37] rounded-full flex items-center justify-center text-[#D4AF37] shadow-xl hover:scale-110 transition-transform gold-glow"
        >
          <Sparkles size={32} />
        </button>
      )}
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => {
      const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
      const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchTerm]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const toggleWishlist = (product: Product) => {
    setWishlist(prev => prev.includes(product.id) ? prev.filter(id => id !== product.id) : [...prev, product.id]);
  };

  const cartTotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <div className="relative">
      <Navbar 
        onCartToggle={() => setIsCartOpen(true)} 
        onWishlistToggle={() => setIsWishlistOpen(true)}
        cartCount={cart.reduce((a, b) => a + b.quantity, 0)}
        wishlistCount={wishlist.length}
      />
      
      <Hero />

      {/* Collections Section */}
      <section id="collections" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-[#D4AF37] tracking-[0.3em] uppercase text-xs mb-4">Curated Selections</p>
          <h2 className="text-4xl md:text-5xl font-serif mb-6">Our Exquisite Collections</h2>
          <div className="w-24 h-px bg-[#D4AF37] mx-auto mb-10"></div>
          
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-6 mb-12">
            {(['All', 'Rings', 'Necklaces', 'Earrings', 'Bracelets'] as Category[]).map(cat => (
              <button 
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-6 py-2 text-xs tracking-[0.2em] uppercase transition-all duration-300 border ${selectedCategory === cat ? 'bg-[#D4AF37] text-white border-[#D4AF37]' : 'border-black/10 text-black/60 hover:border-[#D4AF37]'}`}
              >
                {cat}
              </button>
            ))}
          </div>
          
          {/* Search Bar */}
          <div className="max-w-md mx-auto relative mb-16">
            <input 
              type="text" 
              placeholder="Search masterpieces..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-transparent border-b border-black/20 py-3 pl-4 pr-10 focus:outline-none focus:border-[#D4AF37] italic font-light"
            />
            <Search className="absolute right-2 top-1/2 -translate-y-1/2 text-black/30" size={18} />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onAddToCart={addToCart}
              onAddToWishlist={toggleWishlist}
              isWishlisted={wishlist.includes(product.id)}
              onOpenDetail={setSelectedProduct}
            />
          ))}
        </div>
        
        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-black/40 italic">No pieces found matching your criteria.</p>
          </div>
        )}
      </section>

      {/* About Section */}
      <section id="about" className="py-24 luxury-gradient text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-20">
          <div className="lg:w-1/2 relative">
            <div className="border border-[#D4AF37]/40 p-4 relative z-10">
              <img 
                src="https://images.unsplash.com/photo-1531995811006-35cb42e1a022?auto=format&fit=crop&q=80&w=1000" 
                alt="Craftsmanship" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 bg-[#D4AF37] p-8 hidden md:block">
              <p className="text-4xl font-serif">100+</p>
              <p className="text-[10px] tracking-widest uppercase opacity-80">Years of Heritage</p>
            </div>
          </div>
          <div className="lg:w-1/2">
            <p className="text-[#D4AF37] tracking-[0.3em] uppercase text-xs mb-6">Our Heritage</p>
            <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">Crafting Legacies Since 1924</h2>
            <p className="text-white/70 leading-relaxed mb-8 text-lg font-light">
              At L'Éclat Royal, we believe jewellery is more than just adornment; it's a narrative of history, passion, and meticulous precision. Each piece is born in our ateliers, where master artisans dedicate hundreds of hours to perfection.
            </p>
            <p className="text-white/70 leading-relaxed mb-10 text-lg font-light">
              Our commitment to ethical sourcing ensures that every gemstone tells a story of responsibility and untainted beauty. From the selection of the raw diamond to the final polishing, we uphold the highest standards of the craft.
            </p>
            <button className="px-12 py-4 border border-[#D4AF37] text-[#D4AF37] tracking-[0.2em] uppercase text-xs hover:bg-[#D4AF37] hover:text-white transition-all">
              Discover Our Atelier
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-[#F3F0E6]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif mb-4">Voice of Elegance</h2>
            <div className="flex justify-center gap-1 text-[#D4AF37]">
              <Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {REVIEWS.map(review => (
              <div key={review.id} className="bg-white p-10 border border-[#D4AF37]/10 relative group">
                <div className="absolute top-0 left-0 w-1 h-full bg-[#D4AF37] opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <p className="text-black/60 italic mb-8">"{review.content}"</p>
                <div>
                  <h4 className="font-serif text-lg">{review.author}</h4>
                  <p className="text-[10px] tracking-widest text-black/40 uppercase">{review.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-20">
          <div className="lg:w-1/3">
             <h2 className="text-4xl font-serif mb-8">Visit Our <br/> Boutique</h2>
             <p className="text-black/60 mb-10 leading-relaxed">Schedule a private viewing at one of our global flagship boutiques for a personalized concierge experience.</p>
             <div className="space-y-6">
               <div className="flex items-center gap-4">
                 <div className="w-10 h-10 border border-[#D4AF37] flex items-center justify-center text-[#D4AF37] rounded-full"><MapPin size={18} /></div>
                 <div>
                   <p className="text-xs uppercase tracking-widest text-[#D4AF37]">Location</p>
                   <p className="text-sm">742 Fifth Avenue, New York, NY</p>
                 </div>
               </div>
               <div className="flex items-center gap-4">
                 <div className="w-10 h-10 border border-[#D4AF37] flex items-center justify-center text-[#D4AF37] rounded-full"><Phone size={18} /></div>
                 <div>
                   <p className="text-xs uppercase tracking-widest text-[#D4AF37]">Concierge</p>
                   <p className="text-sm">+1 (800) ECLAT-ROYAL</p>
                 </div>
               </div>
               <div className="flex items-center gap-4">
                 <div className="w-10 h-10 border border-[#D4AF37] flex items-center justify-center text-[#D4AF37] rounded-full"><Mail size={18} /></div>
                 <div>
                   <p className="text-xs uppercase tracking-widest text-[#D4AF37]">Inquiries</p>
                   <p className="text-sm">concierge@leclatroyal.com</p>
                 </div>
               </div>
             </div>
          </div>
          <div className="lg:w-2/3 bg-white border border-black/5 p-10 shadow-xl">
            <h3 className="text-2xl font-serif mb-8">Direct Inquiry</h3>
            <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={e => e.preventDefault()}>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest opacity-60">Full Name</label>
                <input type="text" className="w-full bg-[#FCFBF7] border-b border-black/10 py-3 focus:outline-none focus:border-[#D4AF37]" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest opacity-60">Email Address</label>
                <input type="email" className="w-full bg-[#FCFBF7] border-b border-black/10 py-3 focus:outline-none focus:border-[#D4AF37]" placeholder="john@example.com" />
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-[10px] uppercase tracking-widest opacity-60">Subject of Inquiry</label>
                <select className="w-full bg-[#FCFBF7] border-b border-black/10 py-3 focus:outline-none focus:border-[#D4AF37]">
                   <option>General Inquiry</option>
                   <option>Bespoke Consultation</option>
                   <option>Bridal Collection</option>
                   <option>Investment Pieces</option>
                </select>
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-[10px] uppercase tracking-widest opacity-60">Message</label>
                <textarea rows={4} className="w-full bg-[#FCFBF7] border-b border-black/10 py-3 focus:outline-none focus:border-[#D4AF37]" placeholder="How may we assist you?"></textarea>
              </div>
              <div className="md:col-span-2 mt-4">
                 <button className="w-full py-4 bg-[#0A0A0A] text-white uppercase tracking-widest text-xs hover:bg-[#D4AF37] transition-all">Send Inquiry</button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0A0A0A] text-white pt-20 pb-10 px-6 border-t border-[#D4AF37]/20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
            <div>
              <h2 className="text-2xl font-serif text-[#D4AF37] tracking-widest uppercase mb-6">L'Éclat Royal</h2>
              <p className="text-white/40 text-sm leading-relaxed">Defining luxury through the lens of history. Hand-crafting masterpieces for the modern royalty.</p>
            </div>
            <div>
              <h4 className="text-[#D4AF37] uppercase tracking-widest text-xs mb-8">Boutiques</h4>
              <ul className="space-y-4 text-sm text-white/50">
                <li className="hover:text-white cursor-pointer transition">New York</li>
                <li className="hover:text-white cursor-pointer transition">Paris</li>
                <li className="hover:text-white cursor-pointer transition">Milan</li>
                <li className="hover:text-white cursor-pointer transition">Dubai</li>
              </ul>
            </div>
            <div>
              <h4 className="text-[#D4AF37] uppercase tracking-widest text-xs mb-8">Client Care</h4>
              <ul className="space-y-4 text-sm text-white/50">
                <li className="hover:text-white cursor-pointer transition">Bespoke Design</li>
                <li className="hover:text-white cursor-pointer transition">Gifting Service</li>
                <li className="hover:text-white cursor-pointer transition">Returns & Care</li>
                <li className="hover:text-white cursor-pointer transition">Warranty</li>
              </ul>
            </div>
            <div>
              <h4 className="text-[#D4AF37] uppercase tracking-widest text-xs mb-8">Newsletter</h4>
              <p className="text-white/40 text-sm mb-6">Receive private collection launches and event invitations.</p>
              <div className="flex border-b border-white/20">
                <input type="email" placeholder="Email Address" className="bg-transparent py-3 flex-grow focus:outline-none text-sm" />
                <button className="text-[#D4AF37] px-4"><ChevronRight size={20}/></button>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-white/5 text-[10px] tracking-widest text-white/30 uppercase">
             <p>© 2024 L'Éclat Royal. All rights reserved.</p>
             <div className="flex gap-8 mt-6 md:mt-0">
               <span className="hover:text-white cursor-pointer transition">Instagram</span>
               <span className="hover:text-white cursor-pointer transition">Facebook</span>
               <span className="hover:text-white cursor-pointer transition">Pinterest</span>
             </div>
          </div>
        </div>
      </footer>

      {/* Cart Sidebar */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          <div className="absolute inset-0 bg-black/60" onClick={() => setIsCartOpen(false)}></div>
          <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col p-8 animate-in slide-in-from-right duration-300">
            <div className="flex justify-between items-center mb-10 pb-6 border-b border-black/5">
              <h3 className="text-2xl font-serif">Your Bag</h3>
              <button onClick={() => setIsCartOpen(false)}><X size={24} /></button>
            </div>
            <div className="flex-grow overflow-y-auto space-y-8 custom-scrollbar">
              {cart.length === 0 ? (
                <div className="text-center py-20 opacity-30 italic">Bag is empty.</div>
              ) : (
                cart.map(item => (
                  <div key={item.id} className="flex gap-6 items-center">
                    <img src={item.image} alt={item.name} className="w-20 h-20 object-cover border border-[#D4AF37]/10" />
                    <div className="flex-grow">
                      <h4 className="font-serif text-lg">{item.name}</h4>
                      <p className="text-[#D4AF37] text-sm">${item.price.toLocaleString()}</p>
                      <div className="flex items-center gap-4 mt-2">
                        <button className="text-xs text-black/40 hover:text-black">Qty: {item.quantity}</button>
                        <button onClick={() => removeFromCart(item.id)} className="text-xs text-red-800 underline">Remove</button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
            <div className="pt-8 border-t border-black/5 mt-8">
              <div className="flex justify-between items-center mb-6">
                <span className="text-sm tracking-widest uppercase opacity-60">Estimated Total</span>
                <span className="text-xl font-serif">${cartTotal.toLocaleString()}</span>
              </div>
              <button className="w-full py-4 bg-[#D4AF37] text-white uppercase tracking-widest text-xs hover:bg-[#0A0A0A] transition-all">Checkout Now</button>
            </div>
          </div>
        </div>
      )}

      {/* Wishlist Sidebar */}
      {isWishlistOpen && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          <div className="absolute inset-0 bg-black/60" onClick={() => setIsWishlistOpen(false)}></div>
          <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col p-8 animate-in slide-in-from-right duration-300">
            <div className="flex justify-between items-center mb-10 pb-6 border-b border-black/5">
              <h3 className="text-2xl font-serif">Wishlist</h3>
              <button onClick={() => setIsWishlistOpen(false)}><X size={24} /></button>
            </div>
            <div className="flex-grow overflow-y-auto space-y-8 custom-scrollbar">
              {wishlist.length === 0 ? (
                <div className="text-center py-20 opacity-30 italic">No pieces in wishlist.</div>
              ) : (
                wishlist.map(id => {
                  const product = PRODUCTS.find(p => p.id === id);
                  if (!product) return null;
                  return (
                    <div key={id} className="flex gap-6 items-center">
                      <img src={product.image} alt={product.name} className="w-20 h-20 object-cover border border-[#D4AF37]/10" />
                      <div className="flex-grow">
                        <h4 className="font-serif text-lg">{product.name}</h4>
                        <p className="text-[#D4AF37] text-sm">${product.price.toLocaleString()}</p>
                        <button 
                          onClick={() => addToCart(product)}
                          className="mt-2 text-[10px] uppercase tracking-widest text-[#D4AF37] underline"
                        >
                          Move to Bag
                        </button>
                      </div>
                      <button onClick={() => toggleWishlist(product)}><X size={16} className="text-black/30"/></button>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-6">
           <div className="absolute inset-0 bg-black/90 backdrop-blur-sm" onClick={() => setSelectedProduct(null)}></div>
           <div className="relative w-full max-w-5xl bg-white flex flex-col md:flex-row overflow-hidden animate-in zoom-in duration-300">
              <button className="absolute top-4 right-4 z-10 p-2 bg-black/5 rounded-full" onClick={() => setSelectedProduct(null)}><X size={24} /></button>
              <div className="md:w-1/2">
                 <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-cover" />
              </div>
              <div className="md:w-1/2 p-10 md:p-16 flex flex-col justify-center">
                 <p className="text-[#D4AF37] tracking-[0.3em] uppercase text-xs mb-4">{selectedProduct.category}</p>
                 <h2 className="text-4xl font-serif mb-6">{selectedProduct.name}</h2>
                 <p className="text-[#D4AF37] text-2xl font-serif mb-8">${selectedProduct.price.toLocaleString()}</p>
                 <p className="text-black/60 leading-relaxed mb-10">{selectedProduct.description}</p>
                 
                 <div className="mb-10">
                    <h4 className="text-[10px] tracking-widest uppercase opacity-40 mb-3">Composition</h4>
                    <div className="flex flex-wrap gap-2">
                       {selectedProduct.materials.map(m => (
                         <span key={m} className="px-3 py-1 border border-black/10 text-[10px] uppercase tracking-widest">{m}</span>
                       ))}
                    </div>
                 </div>
                 
                 <div className="flex gap-4">
                    <button 
                      onClick={() => { addToCart(selectedProduct); setSelectedProduct(null); }}
                      className="flex-grow py-4 bg-[#0A0A0A] text-white uppercase tracking-widest text-xs hover:bg-[#D4AF37] transition-all"
                    >
                      Add to Bag
                    </button>
                    <button 
                      onClick={() => toggleWishlist(selectedProduct)}
                      className={`p-4 border transition-all ${wishlist.includes(selectedProduct.id) ? 'bg-[#D4AF37] border-[#D4AF37] text-white' : 'border-black/10 text-black'}`}
                    >
                      <Heart size={20} fill={wishlist.includes(selectedProduct.id) ? "white" : "none"} />
                    </button>
                 </div>
              </div>
           </div>
        </div>
      )}

      <AIAssistant />
    </div>
  );
}
