
import { Product, Review } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Aurelia Solitaire Ring',
    price: 4500,
    category: 'Rings',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800',
    description: 'A timeless symbol of elegance featuring a brilliant-cut 1.5-carat diamond set in 18k yellow gold.',
    materials: ['18k Yellow Gold', 'White Diamond'],
    isFeatured: true
  },
  {
    id: '2',
    name: 'Celestial Dewdrop Necklace',
    price: 8200,
    category: 'Necklaces',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800',
    description: 'Intricately designed necklace inspired by morning dew, adorned with ethically sourced sapphires.',
    materials: ['Platinum', 'Blue Sapphires', 'Micro Diamonds'],
    isFeatured: true
  },
  {
    id: '3',
    name: 'Royal Ivy Earrings',
    price: 3800,
    category: 'Earrings',
    image: 'https://images.unsplash.com/photo-1630019051930-47382deeeef7?auto=format&fit=crop&q=80&w=800',
    description: 'Graceful ivy-inspired drop earrings with emerald accents, perfect for gala evenings.',
    materials: ['14k White Gold', 'Emeralds'],
    isFeatured: true
  },
  {
    id: '4',
    name: 'Majestic Cuff Bracelet',
    price: 5900,
    category: 'Bracelets',
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1520e?auto=format&fit=crop&q=80&w=800',
    description: 'A bold statement piece with hand-engraved patterns and centered ruby.',
    materials: ['22k Gold', 'Natural Ruby'],
    isFeatured: false
  },
  {
    id: '5',
    name: 'Eternal Band',
    price: 2100,
    category: 'Rings',
    image: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&q=80&w=800',
    description: 'Simple yet profound, an eternity band set with small round brilliant diamonds.',
    materials: ['Rose Gold', 'Diamonds'],
    isFeatured: false
  },
  {
    id: '6',
    name: 'Starlight Pendant',
    price: 1500,
    category: 'Necklaces',
    image: 'https://images.unsplash.com/photo-1515562141207-7a18b5ce3377?auto=format&fit=crop&q=80&w=800',
    description: 'A delicate necklace featuring a single pear-shaped diamond that catches every light.',
    materials: ['Yellow Gold', 'Diamond'],
    isFeatured: false
  },
  {
    id: '7',
    name: 'Midnight Moon Earrings',
    price: 2400,
    category: 'Earrings',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=800',
    description: 'Modern hoop earrings with black onyx inlays, bringing a contemporary royal touch.',
    materials: ['Gold Vermeil', 'Onyx'],
    isFeatured: false
  },
  {
    id: '8',
    name: 'Gilded Leaf Bracelet',
    price: 3200,
    category: 'Bracelets',
    image: 'https://images.unsplash.com/photo-1589128777073-263566ae5e4d?auto=format&fit=crop&q=80&w=800',
    description: 'Articulated leaf design that wraps elegantly around the wrist.',
    materials: ['18k Gold', 'Citrine'],
    isFeatured: false
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    author: 'Eleanor Vance',
    rating: 5,
    content: "The craftsmanship is unparalleled. My Aurelia ring is a masterpiece that I'll cherish forever.",
    date: 'Jan 2024'
  },
  {
    id: 'r2',
    author: 'James Sterling',
    rating: 5,
    content: "Exquisite service and even better jewellery. The delivery was safe, fast, and beautifully packaged.",
    date: 'Dec 2023'
  },
  {
    id: 'r3',
    author: 'Sophia Rossi',
    rating: 4,
    content: "Beautiful designs. I purchased the earrings for my wedding and they were the highlight of my attire.",
    date: 'Nov 2023'
  }
];
