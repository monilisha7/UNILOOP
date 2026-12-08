// UNILOOP — Centralized Mock Data, Service Layer & Interactive Features
// Cleanly isolated for future backend API integration

const UNILOOP_STORAGE_KEY = 'uniloop_listings_v2';
const UNILOOP_WISHLIST_KEY = 'uniloop_wishlist_v2';
const UNILOOP_WANTED_KEY = 'uniloop_wanted_v2';

// Seed demonstration products with Feature 7 Loop Status and Feature 8 Campus Pickup points
const DEFAULT_PRODUCTS = [
  {
    id: 'prod-1',
    title: 'Casio FX-991CW ClassWiz Scientific Calculator',
    category: 'Stationery & Academic',
    condition: 'Like New',
    price: 950,
    originalPrice: 1695,
    image: 'https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?auto=format&fit=crop&w=800&q=80',
    badge: 'AI Price Check',
    description: 'Used for only 1 semester in BCA Mathematics and Statistics. Screen is scratch-free, all solar and battery functions work 100%. Comes with original slide-on hard case and quick reference sheet.',
    seller: {
      id: 'seller-rohit',
      name: 'Rohit Verma',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&q=80',
      campus: 'North Campus · Tech Wing',
      branch: 'BCA (AI & ML)',
      rating: 4.9,
      completedLoops: 7,
      verified: true
    },
    pickupLocation: 'Central Library Entrance (Ground Floor)',
    status: 'Available', // Available | Reserved | Sold | Looped
    createdAt: '2 hours ago',
    tags: ['calculator', 'casio', 'fx991cw', 'math', 'bca', 'engineering', 'stationery'],
    specs: {
      'Model': 'FX-991CW ClassWiz',
      'Functions': '540+ Calculations & Spreadsheet',
      'Usage': '1 Semester (Maths Practical)',
      'Condition': 'Zero scratch, pristine casing'
    }
  },
  {
    id: 'prod-2',
    title: 'Database System Concepts (Silberschatz, Korth & Sudarshan, 7th Ed)',
    category: 'Books',
    condition: 'Good',
    price: 420,
    originalPrice: 1150,
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80',
    badge: 'Good Deal',
    description: 'Prescribed DBMS syllabus textbook. Clean pages with minimal pencil highlights in SQL chapters. Binding is solid. Passing it on after acing Sem 4 database lab!',
    seller: {
      id: 'seller-ananya',
      name: 'Ananya Sharma',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
      campus: 'Main Academic Quad',
      branch: 'B.Tech CSE',
      rating: 5.0,
      completedLoops: 12,
      verified: true
    },
    pickupLocation: 'Student Centre (SAC) Coffee Hub',
    status: 'Available',
    createdAt: '5 hours ago',
    tags: ['dbms', 'textbook', 'sql', 'korth', 'bca', 'computer science', 'database'],
    specs: {
      'Edition': '7th Global Edition',
      'Subject': 'Database Management Systems',
      'Binding': 'Paperback, solid spine'
    }
  },
  {
    id: 'prod-3',
    title: 'Foldable Aluminum Ergonomic Laptop Stand (Ventilated)',
    category: 'Electronics',
    condition: 'Like New',
    price: 499,
    originalPrice: 1299,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=80',
    badge: 'Fresh Drop',
    description: 'Ultra-sturdy 6-level adjustable laptop stand made of matte space-grey aluminum. Folds down flat to fit in college backpack. Great for long coding sprints in hostel or library.',
    seller: {
      id: 'seller-dev',
      name: 'Devansh Gupta',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      campus: 'Hostel Block C',
      branch: 'Data Science',
      rating: 4.8,
      completedLoops: 4,
      verified: true
    },
    pickupLocation: 'Cafeteria Outdoor Steps',
    status: 'Available',
    createdAt: '1 day ago',
    tags: ['laptop stand', 'desk setup', 'aluminum', 'hostel', 'coding']
  },
  {
    id: 'prod-4',
    title: 'Sony WH-CH520 Wireless Bluetooth Headphones (50hr Battery)',
    category: 'Electronics',
    condition: 'Like New',
    price: 1850,
    originalPrice: 3990,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
    badge: 'Smart Find',
    description: 'Barely used headphones in matte black finish. Incredible 50-hour battery life and multipoint Bluetooth pairing between phone and laptop. Cushions look and smell clean. Includes USB-C charging cable.',
    seller: {
      id: 'seller-priya',
      name: 'Priya Nair',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      campus: 'South Campus',
      branch: 'Information Technology',
      rating: 4.9,
      completedLoops: 9,
      verified: true
    },
    pickupLocation: 'Central Library Entrance (Ground Floor)',
    status: 'Reserved',
    createdAt: '1 day ago',
    tags: ['headphones', 'sony', 'wireless', 'bluetooth', 'study', 'audio']
  },
  {
    id: 'prod-5',
    title: 'College Lab Apron & White Cotton Lab Coat (Size L)',
    category: 'Uniform',
    condition: 'Good',
    price: 220,
    originalPrice: 650,
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80',
    badge: 'Pre-loved',
    description: 'Freshly laundered heavy-duty cotton lab apron. Mandatory for chemistry, electronics, and hardware lab sessions. Clean stitch, no chemical stains or tears.',
    seller: {
      id: 'seller-rahul',
      name: 'Rahul Sen',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
      campus: 'East Campus',
      branch: 'Electrical Engineering',
      rating: 4.7,
      completedLoops: 5,
      verified: true
    },
    pickupLocation: 'Tech Block Science Foyer',
    status: 'Available',
    createdAt: '2 days ago',
    tags: ['apron', 'lab coat', 'uniform', 'chemistry', 'college']
  },
  {
    id: 'prod-6',
    title: 'Prestige 1.5L Stainless Steel Auto-Cut Electric Kettle',
    category: 'Hostel Essentials',
    condition: 'Good',
    price: 520,
    originalPrice: 1295,
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80',
    badge: 'Worth a Look',
    description: 'Life-saver for late night study sessions, tea, instant coffee, and noodles. Heating element is descaled and clean. 360-degree swivel base with indicator light.',
    seller: {
      id: 'seller-tanya',
      name: 'Tanya Mehra',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
      campus: 'Girls Hostel 3',
      branch: 'BCA',
      rating: 4.9,
      completedLoops: 6,
      verified: true
    },
    pickupLocation: 'Main Campus Gate 1',
    status: 'Available',
    createdAt: '2 days ago',
    tags: ['kettle', 'hostel', 'appliance', 'maggie', 'tea', 'study night']
  },
  {
    id: 'prod-7',
    title: 'Omega Engineering Mini Drafter with Sheet Tube & Set Squares',
    category: 'Stationery & Academic',
    condition: 'Like New',
    price: 480,
    originalPrice: 1150,
    image: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=800&q=80',
    badge: 'Good Deal',
    description: 'Complete 1st year Engineering Graphics kit: stainless steel arm mini drafter with clamp, water-resistant telescopic sheet cylinder tube, and 45/60 degree acrylic set squares.',
    seller: {
      id: 'seller-karan',
      name: 'Karan Malhotra',
      avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=200&q=80',
      campus: 'Mechanical Block',
      branch: 'Mechanical Eng.',
      rating: 4.8,
      completedLoops: 3,
      verified: true
    },
    pickupLocation: 'Tech Block Science Foyer',
    status: 'Available',
    createdAt: '3 days ago',
    tags: ['drafter', 'mini drafter', 'engineering graphics', 'stationery', 'drawing']
  },
  {
    id: 'prod-8',
    title: 'Rechargeable Eye-Care LED Study Desk Lamp (3 Color Temps)',
    category: 'Hostel Essentials',
    condition: 'Like New',
    price: 360,
    originalPrice: 899,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',
    badge: 'Keep It Looping',
    description: 'Flexible goose-neck rechargeable desk lamp with touch dimming. Has warm, neutral, and cool white modes so you don’t disturb your roommate while studying at 2 AM.',
    seller: {
      id: 'seller-rohit',
      name: 'Rohit Verma',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&q=80',
      campus: 'North Campus',
      branch: 'BCA (AI & ML)',
      rating: 4.9,
      completedLoops: 7,
      verified: true
    },
    pickupLocation: 'Central Library Entrance (Ground Floor)',
    status: 'Looped',
    createdAt: '4 days ago',
    tags: ['lamp', 'study', 'hostel', 'led', 'rechargeable']
  }
];

// Configurable Campus Pickup Locations (Feature 8)
const CAMPUS_PICKUP_LOCATIONS = [
  'Central Library Entrance (Ground Floor)',
  'Student Centre (SAC) Coffee Hub',
  'Main Campus Gate 1',
  'Tech Block Science Foyer',
  'Cafeteria Outdoor Steps'
];

// Data service helpers
window.UniloopService = {
  getProducts: function() {
    try {
      const stored = localStorage.getItem(UNILOOP_STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.warn('Storage read failed', e);
    }
    return DEFAULT_PRODUCTS;
  },

  updateProductPhoto: function(id, newImageUrl) {
    const all = this.getProducts();
    const idx = all.findIndex(p => p.id === id);
    if (idx !== -1) {
      all[idx].image = newImageUrl;
      try {
        localStorage.setItem(UNILOOP_STORAGE_KEY, JSON.stringify(all));
      } catch (e) {
        console.warn('Storage write failed', e);
      }
      return all[idx];
    }
    return null;
  },

  getProductById: function(id) {
    const all = this.getProducts();
    return all.find(p => p.id === id) || all[0];
  },

  addProduct: function(product) {
    const all = this.getProducts();
    all.unshift(product);
    try {
      localStorage.setItem(UNILOOP_STORAGE_KEY, JSON.stringify(all));
    } catch (e) {
      console.warn('Storage write failed', e);
    }
    return product;
  },

  getRealPhotoSuggestions: function() {
    return [
      {
        id: 'photo-calc-casio-cw',
        category: 'Stationery & Academic',
        title: 'Casio FX-991CW ClassWiz (Real Photo)',
        description: 'Black dual-power scientific calculator with slide cover',
        url: 'https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?auto=format&fit=crop&w=800&q=80',
        tag: 'Calculators'
      },
      {
        id: 'photo-calc-ti-graphing',
        category: 'Stationery & Academic',
        title: 'Graphing & Advanced Calculator',
        description: 'Multi-line display scientific calculator for advanced engineering maths',
        url: 'https://images.unsplash.com/photo-1611125832047-1d7ad1e8e485?auto=format&fit=crop&w=800&q=80',
        tag: 'Calculators'
      },
      {
        id: 'photo-calc-compact',
        category: 'Stationery & Academic',
        title: 'Casio Standard Exam Calculator',
        description: 'Clean practical exam-hall approved scientific calculator',
        url: 'https://images.unsplash.com/photo-1587145820266-a5951ee6f620?auto=format&fit=crop&w=800&q=80',
        tag: 'Calculators'
      },
      {
        id: 'photo-book-dbms',
        category: 'Books',
        title: 'Database System Concepts (Silberschatz)',
        description: 'Hardcover Silberschatz / Korth DBMS textbook',
        url: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80',
        tag: 'Books'
      },
      {
        id: 'photo-book-notes',
        category: 'Books',
        title: 'Annotated Course Notes & Reference Book',
        description: 'Neatly organized syllabus textbook with study sticky notes',
        url: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80',
        tag: 'Books'
      },
      {
        id: 'photo-book-stack',
        category: 'Books',
        title: 'Semester Subject Book Stack',
        description: 'Complete 1st/2nd year core engineering & BCA book bundle',
        url: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=800&q=80',
        tag: 'Books'
      },
      {
        id: 'photo-elec-laptop-stand',
        category: 'Electronics',
        title: 'Aluminum Ergonomic Laptop Stand',
        description: 'Matte space-grey foldable ventilated laptop riser for hostel desk',
        url: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=80',
        tag: 'Electronics'
      },
      {
        id: 'photo-elec-headphones',
        category: 'Electronics',
        title: 'Sony Wireless Over-Ear Headphones',
        description: 'Noise-isolating study headphones with 50hr battery',
        url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
        tag: 'Electronics'
      },
      {
        id: 'photo-elec-mouse',
        category: 'Electronics',
        title: 'Wireless Silent Coding Mouse',
        description: 'Ergonomic dual-mode Bluetooth mouse for library sessions',
        url: 'https://images.unsplash.com/photo-1588702547919-26089e690ecc?auto=format&fit=crop&w=800&q=80',
        tag: 'Electronics'
      },
      {
        id: 'photo-hostel-kettle',
        category: 'Hostel Essentials',
        title: 'Stainless Steel Electric Kettle',
        description: '1.5L fast-boiling electric kettle for hostel noodles, tea & coffee',
        url: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80',
        tag: 'Hostel Gear'
      },
      {
        id: 'photo-hostel-lamp',
        category: 'Hostel Essentials',
        title: 'Rechargeable Touch Study Desk Lamp',
        description: 'Eye-friendly flexible neck LED lamp with 3 color temperatures',
        url: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',
        tag: 'Hostel Gear'
      },
      {
        id: 'photo-drafter-kit',
        category: 'Stationery & Academic',
        title: 'Mini Drafter & Engineering Drawing Set',
        description: 'College-approved mini drafter with clamp, scale, and compass set',
        url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
        tag: 'Stationery & Lab'
      },
      {
        id: 'photo-uniform-apron',
        category: 'Uniform',
        title: 'Clean White Chemistry / Science Lab Apron',
        description: '100% cotton unisex lab coat with deep side pockets',
        url: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
        tag: 'Stationery & Lab'
      }
    ];
  },

  // Feature 7: Loop Status Updater
  updateProductStatus: function(id, newStatus) {
    const all = this.getProducts();
    const item = all.find(p => p.id === id);
    if (item) {
      item.status = newStatus;
      try {
        localStorage.setItem(UNILOOP_STORAGE_KEY, JSON.stringify(all));
      } catch (e) {}
      window.showUniloopToast(`Status updated to: ${newStatus}`);
    }
    return item;
  },

  getPickupLocations: function() {
    return CAMPUS_PICKUP_LOCATIONS;
  },

  getWishlist: function() {
    try {
      const stored = localStorage.getItem(UNILOOP_WISHLIST_KEY);
      if (stored) return JSON.parse(stored);
    } catch (e) {}
    return ['prod-1', 'prod-2'];
  },

  toggleWishlist: function(id) {
    const list = this.getWishlist();
    const index = list.indexOf(id);
    let added = false;
    if (index > -1) {
      list.splice(index, 1);
    } else {
      list.push(id);
      added = true;
    }
    try {
      localStorage.setItem(UNILOOP_WISHLIST_KEY, JSON.stringify(list));
    } catch (e) {}
    this.updateNavbarWishlistCount();
    window.showUniloopToast(added ? 'Saved to your campus wishlist! ❤️' : 'Removed from wishlist');
    return added;
  },

  isWishlisted: function(id) {
    return this.getWishlist().includes(id);
  },

  updateNavbarWishlistCount: function() {
    const count = this.getWishlist().length;
    document.querySelectorAll('.wishlist-counter-badge').forEach(el => {
      el.textContent = count;
      el.style.display = count > 0 ? 'inline-flex' : 'none';
    });
  },

  // Feature 1: Simulated AI Vision Classifier for photo upload
  simulateImageVision: function(filenameOrKeyword) {
    const lower = (filenameOrKeyword || '').toLowerCase();
    if (lower.includes('calc') || lower.includes('casio') || lower.includes('fx')) {
      return {
        detectedItem: 'Casio ClassWiz Scientific Calculator',
        suggestedCategory: 'Stationery & Academic',
        confidence: '95%',
        condition: 'Like New',
        originalPrice: 1695,
        suggestedPriceMin: 850,
        suggestedPriceMax: 1050,
        suggestedStartingPrice: 950,
        detectedKeywords: ['solar panel', 'dot-matrix LCD', '540+ functions', 'academic calculator']
      };
    } else if (lower.includes('book') || lower.includes('dbms') || lower.includes('textbook') || lower.includes('korth')) {
      return {
        detectedItem: 'Database System Concepts (Silberschatz/Korth)',
        suggestedCategory: 'Books',
        confidence: '93%',
        condition: 'Good',
        originalPrice: 1150,
        suggestedPriceMin: 380,
        suggestedPriceMax: 480,
        suggestedStartingPrice: 420,
        detectedKeywords: ['McGraw Hill spine', 'computer science syllabus', 'paperback']
      };
    } else if (lower.includes('headphone') || lower.includes('audio') || lower.includes('sony')) {
      return {
        detectedItem: 'Sony Wireless On-Ear Bluetooth Headphones',
        suggestedCategory: 'Electronics',
        confidence: '96%',
        condition: 'Like New',
        originalPrice: 3990,
        suggestedPriceMin: 1700,
        suggestedPriceMax: 1950,
        suggestedStartingPrice: 1850,
        detectedKeywords: ['foam ear cushions', 'Type-C charging port', 'headband']
      };
    } else if (lower.includes('stand') || lower.includes('laptop') || lower.includes('aluminum')) {
      return {
        detectedItem: 'Foldable Aluminum Ventilated Laptop Stand',
        suggestedCategory: 'Electronics',
        confidence: '91%',
        condition: 'Like New',
        originalPrice: 1299,
        suggestedPriceMin: 450,
        suggestedPriceMax: 550,
        suggestedStartingPrice: 499,
        detectedKeywords: ['matte alloy hinge', 'rubber anti-slip pads']
      };
    } else if (lower.includes('kettle') || lower.includes('prestige') || lower.includes('hostel')) {
      return {
        detectedItem: 'Prestige 1.5L Stainless Steel Electric Kettle',
        suggestedCategory: 'Hostel Essentials',
        confidence: '90%',
        condition: 'Good',
        originalPrice: 1295,
        suggestedPriceMin: 450,
        suggestedPriceMax: 550,
        suggestedStartingPrice: 520,
        detectedKeywords: ['360 swivel base', 'stainless steel spout']
      };
    }
    // Default Fallback
    return {
      detectedItem: 'Campus Academic Course Essential',
      suggestedCategory: 'Stationery & Academic',
      confidence: '86%',
      condition: 'Good',
      originalPrice: 999,
      suggestedPriceMin: 400,
      suggestedPriceMax: 550,
      suggestedStartingPrice: 450,
      detectedKeywords: ['campus equipment', 'standard reusable item']
    };
  }
};

// Global Toast System
window.showUniloopToast = function(msg) {
  let toast = document.getElementById('uniloopToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'uniloopToast';
    toast.style.position = 'fixed';
    toast.style.bottom = '24px';
    toast.style.left = '50%';
    toast.style.transform = 'translateX(-50%) translateY(16px)';
    toast.style.background = '#0F1E42';
    toast.style.border = '1px solid rgba(163, 230, 53, 0.45)';
    toast.style.color = '#A3E635';
    toast.style.padding = '12px 26px';
    toast.style.borderRadius = '999px';
    toast.style.fontSize = '13px';
    toast.style.fontWeight = '700';
    toast.style.boxShadow = '0 16px 40px rgba(0,0,0,0.6)';
    toast.style.zIndex = '9999';
    toast.style.opacity = '0';
    toast.style.pointerEvents = 'none';
    toast.style.transition = 'opacity 0.25s cubic-bezier(0.16, 1, 0.3, 1), transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.opacity = '1';
  toast.style.transform = 'translateX(-50%) translateY(0)';

  clearTimeout(window._toastTimeout);
  window._toastTimeout = setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-50%) translateY(16px)';
  }, 2800);
};

// Feature 12: Transparent Transaction Summary Modal
window.openTransactionSummaryModal = function(productId) {
  const item = window.UniloopService.getProductById(productId);
  if (!item) return;

  let modal = document.getElementById('transactionSummaryModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'transactionSummaryModal';
    modal.className = 'modal-overlay';
    document.body.appendChild(modal);
  }

  modal.innerHTML = `
    <div class="modal-card" style="max-width: 500px;">
      <button class="modal-close-btn" onclick="document.getElementById('transactionSummaryModal').style.display='none'">✕</button>
      
      <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 14px;">
        <div style="width: 32px; height: 32px; border-radius: 8px; background: rgba(34, 211, 238, 0.15); color: #22D3EE; display: flex; align-items: center; justify-content: center; font-weight: 800;">
          🧾
        </div>
        <div>
          <h3 style="font-size: 16px; font-weight: 800; color: #fff;">Transaction Summary</h3>
          <span style="font-size: 11px; color: #94A3B8;">Peer-to-Peer Campus Handover</span>
        </div>
      </div>

      <!-- Item Preview Row -->
      <div style="display: flex; gap: 14px; padding: 12px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 12px; margin-bottom: 16px;">
        <img src="${item.image}" alt="${item.title}" style="width: 56px; height: 56px; border-radius: 8px; object-fit: cover;">
        <div style="flex: 1; min-width: 0;">
          <span style="font-size: 10px; color: #22D3EE; font-weight: 700; text-transform: uppercase;">${item.category}</span>
          <h4 style="font-size: 13px; font-weight: 700; color: #fff; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${item.title}</h4>
          <span style="font-size: 11px; color: #94A3B8;">Seller: ${item.seller.name}</span>
        </div>
      </div>

      <!-- Transparent Breakdown -->
      <div style="background: #0B1633; border: 1px solid rgba(255,255,255,0.08); border-radius: 12px; padding: 14px; margin-bottom: 16px; font-size: 13px;">
        <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
          <span style="color: #94A3B8;">Item Agreed Price:</span>
          <strong style="color: #fff; font-family: monospace;">₹${item.price}</strong>
        </div>
        <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
          <span style="color: #94A3B8;">Campus Handover Platform Fee:</span>
          <span style="color: #A3E635; font-weight: 700;">₹0 (Free Campus Peer Trade)</span>
        </div>
        <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
          <span style="color: #94A3B8;">Payment Processing:</span>
          <span style="color: #22D3EE; font-weight: 600;">Direct to Seller (Zero Commission)</span>
        </div>
        <div style="height: 1px; background: rgba(255,255,255,0.1); margin: 10px 0;"></div>
        <div style="display: flex; justify-content: space-between; align-items: baseline;">
          <span style="font-size: 14px; font-weight: 700; color: #fff;">Total Payable to Seller:</span>
          <span style="font-size: 20px; font-weight: 800; color: #A3E635; font-family: monospace;">₹${item.price}</span>
        </div>
      </div>

      <!-- Payment Method Selector -->
      <div style="margin-bottom: 18px;">
        <label style="display: block; font-size: 12px; font-weight: 700; color: #CBD5E1; margin-bottom: 6px;">Select Meetup Payment Mode:</label>
        <select id="checkoutPaymentMode" style="width: 100%; padding: 10px 12px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.15); border-radius: 8px; color: #fff; font-size: 12px;">
          <option value="cash">💵 Cash on Campus Handover (Inspect First)</option>
          <option value="upi">📱 Direct UPI Transfer at Library Entrance</option>
          <option value="escrow">🛡️ Prototype Online Escrow (Demonstration)</option>
        </select>
      </div>

      <!-- Safe Campus Pickup Location -->
      <div style="display: flex; align-items: center; gap: 8px; font-size: 11px; color: #94A3B8; margin-bottom: 20px; padding: 8px 12px; background: rgba(37,99,235,0.08); border-radius: 8px;">
        <span>📍 Meetup Spot:</span>
        <strong style="color: #93C5FD;">${item.pickupLocation}</strong>
      </div>

      <div style="display: flex; gap: 10px;">
        <button onclick="window.confirmDemoPurchase('${item.id}', '${item.title}')" class="btn btn-primary btn-block">
          Confirm Meetup & Message Seller
        </button>
      </div>

      <p style="text-align: center; font-size: 10px; color: #64748B; margin-top: 12px;">
        🛡️ UNILOOP does not charge hidden fees on peer handovers. Real payment gateway integration will be handled by backend.
      </p>
    </div>
  `;

  modal.style.display = 'flex';
};

window.confirmDemoPurchase = function(id, title) {
  const modal = document.getElementById('transactionSummaryModal');
  if (modal) modal.style.display = 'none';

  // Mark status as reserved for this demo
  window.UniloopService.updateProductStatus(id, 'Reserved');
  window.showUniloopToast(`Reserved "${title}"! Opening LoopChat to coordinate meetup...`);
  setTimeout(() => {
    window.location.href = `chat.html?prod=${id}`;
  }, 1000);
};

// ==========================================
// FEATURE: Change Item Photo to Real One
// ==========================================
window.openChangePhotoModal = function(productId, onApplied) {
  const product = productId ? window.UniloopService.getProductById(productId) : null;
  const presets = window.UniloopService.getRealPhotoSuggestions();
  let selectedUrl = product ? product.image : (presets[0] ? presets[0].url : '');
  let activeTag = 'All';

  let modal = document.getElementById('changePhotoModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'changePhotoModal';
    modal.className = 'modal-overlay';
    document.body.appendChild(modal);
  }

  function renderModalContent() {
    const tags = ['All', 'Calculators', 'Books', 'Electronics', 'Hostel Gear', 'Stationery & Lab'];
    const filtered = activeTag === 'All' 
      ? presets 
      : presets.filter(p => p.tag === activeTag || p.category.toLowerCase().includes(activeTag.toLowerCase()));

    modal.innerHTML = `
      <div class="modal-card" style="max-width: 680px; width: 95%; max-height: 90vh; display: flex; flex-direction: column; overflow: hidden; padding: 0;">
        <!-- Header -->
        <div style="padding: 20px 24px; border-bottom: 1px solid rgba(255,255,255,0.08); display: flex; justify-content: space-between; align-items: center; background: rgba(15, 23, 42, 0.8);">
          <div>
            <h3 style="font-size: 18px; font-weight: 800; color: #F8FAFC; margin: 0 0 4px; display: flex; align-items: center; gap: 8px;">
              <span>📷</span> Change Photo to Real One
            </h3>
            <p style="font-size: 12px; color: #94A3B8; margin: 0;">
              ${product ? `Updating: <strong>${product.title}</strong>` : 'Select or upload an authentic photo of your campus item'}
            </p>
          </div>
          <button id="closePhotoModalBtn" style="background: none; border: none; color: #94A3B8; font-size: 20px; cursor: pointer; padding: 4px 8px;">✕</button>
        </div>

        <!-- Scrollable Body -->
        <div style="padding: 20px 24px; overflow-y: auto; flex: 1;">
          
          <!-- Live Preview Banner -->
          <div style="display: flex; gap: 16px; align-items: center; background: rgba(37,99,235,0.08); border: 1px solid rgba(37,99,235,0.25); border-radius: 12px; padding: 12px 16px; margin-bottom: 20px;">
            <div style="width: 72px; height: 72px; border-radius: 8px; overflow: hidden; background: #0B1633; border: 1px solid rgba(255,255,255,0.1); flex-shrink: 0;">
              <img id="modalPreviewImg" src="${selectedUrl}" alt="Selected Real Photo" style="width: 100%; height: 100%; object-fit: cover;">
            </div>
            <div style="flex: 1; min-width: 0;">
              <span style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.05em; color: #A3E635; font-weight: 700;">Active Selected Real Photo</span>
              <p id="modalPreviewTitle" style="font-size: 13px; font-weight: 700; color: #F1F5F9; margin: 2px 0 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                Authentic campus gear photo
              </p>
              <span style="font-size: 11px; color: #64748B;">Ready to apply to your listing</span>
            </div>
          </div>

          <!-- Option 1: Upload from local device -->
          <div style="margin-bottom: 24px;">
            <label style="display: block; font-size: 13px; font-weight: 700; color: #E2E8F0; margin-bottom: 8px;">
              📁 Upload Real Photo From Your Device
            </label>
            <div id="modalDropZone" style="border: 2px dashed rgba(34, 211, 238, 0.4); border-radius: 10px; padding: 16px; text-align: center; cursor: pointer; background: rgba(34, 211, 238, 0.04); transition: border-color 0.2s;">
              <input type="file" id="modalFileInput" accept="image/*" style="display: none;">
              <p style="margin: 0 0 4px; font-size: 13px; font-weight: 600; color: #22D3EE;">Click or drag & drop photo of your actual item</p>
              <span style="font-size: 11px; color: #64748B;">Supports JPG, PNG, WEBP from your phone or laptop</span>
            </div>
          </div>

          <!-- Option 2: Choose from Real Photo Suggestions Gallery -->
          <div>
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; flex-wrap: wrap; gap: 8px;">
              <label style="font-size: 13px; font-weight: 700; color: #E2E8F0; margin: 0;">
                ✨ Real Campus Photo Suggestions (${filtered.length})
              </label>
              
              <!-- Filter pills -->
              <div style="display: flex; gap: 6px; flex-wrap: wrap;">
                ${tags.map(t => `
                  <button type="button" class="filter-pill-btn" data-tag="${t}" style="font-size: 11px; padding: 3px 10px; border-radius: 999px; border: 1px solid ${t === activeTag ? 'var(--color-cyan)' : 'rgba(255,255,255,0.1)'}; background: ${t === activeTag ? 'rgba(34, 211, 238, 0.15)' : 'rgba(255,255,255,0.04)'}; color: ${t === activeTag ? 'var(--color-cyan)' : '#94A3B8'}; cursor: pointer;">
                    ${t}
                  </button>
                `).join('')}
              </div>
            </div>

            <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); gap: 12px; max-height: 250px; overflow-y: auto; padding-right: 4px;">
              ${filtered.map(p => `
                <div class="preset-suggestion-card" data-url="${p.url}" data-title="${p.title}" style="background: rgba(15, 23, 42, 0.6); border: 2px solid ${selectedUrl === p.url ? '#A3E635' : 'rgba(255,255,255,0.08)'}; border-radius: 8px; overflow: hidden; cursor: pointer; transition: transform 0.15s, border-color 0.15s;">
                  <div style="height: 100px; position: relative; background: #0B1633;">
                    <img src="${p.url}" alt="${p.title}" style="width: 100%; height: 100%; object-fit: cover;">
                    <span style="position: absolute; top: 4px; left: 4px; font-size: 9px; padding: 2px 6px; border-radius: 4px; background: rgba(0,0,0,0.7); color: #E2E8F0; font-weight: 700;">${p.tag}</span>
                  </div>
                  <div style="padding: 8px 10px;">
                    <strong style="display: block; font-size: 11px; color: #F1F5F9; line-height: 1.3; margin-bottom: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${p.title}</strong>
                    <span style="display: block; font-size: 10px; color: #64748B; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${p.description}</span>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Option 3: Custom Web URL -->
          <div style="margin-top: 18px;">
            <label style="display: block; font-size: 12px; font-weight: 600; color: #94A3B8; margin-bottom: 6px;">Or Paste Image URL directly:</label>
            <input type="url" id="modalUrlInput" placeholder="https://..." value="${selectedUrl.startsWith('http') ? selectedUrl : ''}" style="width: 100%; padding: 8px 12px; background: #0B1633; border: 1px solid rgba(255,255,255,0.15); border-radius: 6px; color: #FFF; font-size: 12px;">
          </div>
        </div>

        <!-- Footer Actions -->
        <div style="padding: 16px 24px; border-top: 1px solid rgba(255,255,255,0.08); display: flex; justify-content: flex-end; gap: 12px; background: rgba(15, 23, 42, 0.9);">
          <button id="cancelPhotoModalBtn" class="btn btn-secondary" style="font-size: 13px; padding: 8px 16px;">Cancel</button>
          <button id="applyPhotoModalBtn" class="btn btn-primary" style="font-size: 13px; padding: 8px 20px;">
            Apply Real Photo
          </button>
        </div>
      </div>
    `;

    // Wire up events
    modal.querySelector('#closePhotoModalBtn').addEventListener('click', () => modal.style.display = 'none');
    modal.querySelector('#cancelPhotoModalBtn').addEventListener('click', () => modal.style.display = 'none');

    // Filter pills
    modal.querySelectorAll('.filter-pill-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        activeTag = btn.getAttribute('data-tag');
        renderModalContent();
      });
    });

    // Preset cards
    modal.querySelectorAll('.preset-suggestion-card').forEach(card => {
      card.addEventListener('click', () => {
        selectedUrl = card.getAttribute('data-url');
        const title = card.getAttribute('data-title');
        const preview = modal.querySelector('#modalPreviewImg');
        const titleEl = modal.querySelector('#modalPreviewTitle');
        const urlInput = modal.querySelector('#modalUrlInput');
        if (preview) preview.src = selectedUrl;
        if (titleEl) titleEl.textContent = title;
        if (urlInput) urlInput.value = selectedUrl;

        // Visual selection highlight
        modal.querySelectorAll('.preset-suggestion-card').forEach(c => c.style.borderColor = 'rgba(255,255,255,0.08)');
        card.style.borderColor = '#A3E635';
      });
    });

    // File input / dropzone
    const dropZone = modal.querySelector('#modalDropZone');
    const fileInput = modal.querySelector('#modalFileInput');
    if (dropZone && fileInput) {
      dropZone.addEventListener('click', () => fileInput.click());
      fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = (evt) => {
            selectedUrl = evt.target.result;
            const preview = modal.querySelector('#modalPreviewImg');
            const titleEl = modal.querySelector('#modalPreviewTitle');
            if (preview) preview.src = selectedUrl;
            if (titleEl) titleEl.textContent = `Local Photo: ${file.name}`;
            window.showUniloopToast(`Loaded photo: ${file.name}`);
          };
          reader.readAsDataURL(file);
        }
      });
    }

    // Direct URL input
    const urlInput = modal.querySelector('#modalUrlInput');
    if (urlInput) {
      urlInput.addEventListener('input', (e) => {
        const val = e.target.value.trim();
        if (val) {
          selectedUrl = val;
          const preview = modal.querySelector('#modalPreviewImg');
          if (preview) preview.src = selectedUrl;
        }
      });
    }

    // Apply button
    modal.querySelector('#applyPhotoModalBtn').addEventListener('click', () => {
      if (productId) {
        window.UniloopService.updateProductPhoto(productId, selectedUrl);
      }
      if (typeof onApplied === 'function') {
        onApplied(selectedUrl);
      }
      window.dispatchEvent(new CustomEvent('uniloop:photo-updated', { 
        detail: { productId, url: selectedUrl } 
      }));
      window.showUniloopToast('✨ Real photo applied successfully!');
      modal.style.display = 'none';
    });
  }

  renderModalContent();
  modal.style.display = 'flex';
};

// Global DOM handlers
document.addEventListener('DOMContentLoaded', function() {
  // Mobile Nav Drawer Toggle
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', function() {
      mobileDrawer.classList.toggle('open');
    });
  }

  // Synchronized search redirect from navbar if outside marketplace.html
  const navSearch = document.getElementById('navSearchInput');
  if (navSearch && !window.location.pathname.includes('marketplace.html')) {
    navSearch.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' && navSearch.value.trim()) {
        window.location.href = 'marketplace.html?q=' + encodeURIComponent(navSearch.value.trim());
      }
    });
  }

  const mobileSearch = document.getElementById('mobileSearchInput');
  if (mobileSearch && !window.location.pathname.includes('marketplace.html')) {
    mobileSearch.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' && mobileSearch.value.trim()) {
        window.location.href = 'marketplace.html?q=' + encodeURIComponent(mobileSearch.value.trim());
      }
    });
  }

  // Update navbar wishlist badges
  window.UniloopService.updateNavbarWishlistCount();
});
