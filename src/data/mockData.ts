import { ProductItem, WantedPost, ExchangeListing, ChatConversation, UserProfile } from '../types';

export const INITIAL_PRODUCTS: ProductItem[] = [
  {
    id: 'prod-1',
    title: 'Casio FX-991CW ClassWiz Scientific Calculator',
    category: 'Stationery & Academic',
    subcategory: 'Calculators',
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
      year: '3rd Year',
      rating: 4.9,
      completedLoops: 7,
      verified: true
    },
    pickupLocation: 'Central Library Foyer (Ground Floor)',
    status: 'Available',
    createdAt: '2 hours ago',
    tags: ['calculator', 'casio', 'fx991cw', 'math', 'bca', 'engineering', 'stationery'],
    specs: {
      'Model': 'FX-991CW ClassWiz',
      'Functions': '540+ Scientific & Matrix calculations',
      'Power': 'Dual Solar & Battery',
      'Usage Duration': '4 Months'
    }
  },
  {
    id: 'prod-2',
    title: 'Database System Concepts (Silberschatz, Korth & Sudarshan, 7th Ed)',
    category: 'Books',
    subcategory: 'Computer Science',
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
      branch: 'B.Tech Computer Science',
      year: '4th Year',
      rating: 5.0,
      completedLoops: 12,
      verified: true
    },
    pickupLocation: 'Student Activity Center (SAC) Coffee Hub',
    status: 'Available',
    createdAt: '5 hours ago',
    tags: ['dbms', 'textbook', 'sql', 'korth', 'bca', 'computer science', 'database'],
    specs: {
      'Edition': '7th Global Edition',
      'Publisher': 'McGraw Hill',
      'Format': 'Paperback',
      'Semester': '3rd / 4th Sem Prescribed'
    }
  },
  {
    id: 'prod-3',
    title: 'Foldable Aluminum Ergonomic Laptop Stand (Ventilated)',
    category: 'Electronics',
    subcategory: 'Accessories',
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
      year: '2nd Year',
      rating: 4.8,
      completedLoops: 4,
      verified: true
    },
    pickupLocation: 'Cafeteria Outdoor Lawn Steps',
    status: 'Available',
    createdAt: '1 day ago',
    tags: ['laptop stand', 'desk setup', 'aluminum', 'hostel', 'coding'],
    specs: {
      'Material': 'Aviation-grade Aluminum Alloy',
      'Compatibility': '10" to 15.6" Laptops & iPads',
      'Weight': '260g'
    }
  },
  {
    id: 'prod-4',
    title: 'Sony WH-CH520 Wireless Bluetooth Headphones (50hr Battery)',
    category: 'Electronics',
    subcategory: 'Audio',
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
      year: '3rd Year',
      rating: 4.9,
      completedLoops: 9,
      verified: true
    },
    pickupLocation: 'Library Discussion Room Wing',
    status: 'Available',
    createdAt: '1 day ago',
    tags: ['headphones', 'sony', 'wireless', 'bluetooth', 'study', 'audio'],
    specs: {
      'Battery Life': 'Up to 50 hours',
      'Connection': 'Bluetooth 5.2 / Multipoint',
      'Microphone': 'Built-in handsfree voice mic'
    }
  },
  {
    id: 'prod-5',
    title: 'College Lab Apron & White Cotton Lab Coat (Size L)',
    category: 'Uniform',
    subcategory: 'Lab Wear',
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
      year: '4th Year',
      rating: 4.7,
      completedLoops: 5,
      verified: true
    },
    pickupLocation: 'Old Science Block Gate 1',
    status: 'Available',
    createdAt: '2 days ago',
    tags: ['apron', 'lab coat', 'uniform', 'chemistry', 'college'],
    specs: {
      'Size': 'Large (38-40)',
      'Material': '100% Preshrunk Drill Cotton',
      'Pockets': '2 deep front waist pockets, 1 pen pocket'
    }
  },
  {
    id: 'prod-6',
    title: 'Prestige 1.5L Stainless Steel Auto-Cut Electric Kettle',
    category: 'Hostel Essentials',
    subcategory: 'Appliances',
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
      year: '2nd Year',
      rating: 4.9,
      completedLoops: 6,
      verified: true
    },
    pickupLocation: 'Hostel Complex Common Gate',
    status: 'Available',
    createdAt: '2 days ago',
    tags: ['kettle', 'hostel', 'appliance', 'maggie', 'tea', 'study night'],
    specs: {
      'Capacity': '1.5 Litres',
      'Power': '1500 Watts fast boiling',
      'Safety': 'Automatic cut-off on boil'
    }
  },
  {
    id: 'prod-7',
    title: 'Omega Engineering Mini Drafter with Sheet Tube & Set Squares',
    category: 'Stationery & Academic',
    subcategory: 'Drafting Tools',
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
      year: '2nd Year',
      rating: 4.8,
      completedLoops: 3,
      verified: true
    },
    pickupLocation: 'Drawing Hall Lobby 2nd Floor',
    status: 'Available',
    createdAt: '3 days ago',
    tags: ['drafter', 'mini drafter', 'engineering graphics', 'stationery', 'drawing'],
    specs: {
      'Condition': 'Zero play in arms, clear degree markings',
      'Accessories Included': 'Mounting clamp, hex key, sheet tube'
    }
  },
  {
    id: 'prod-8',
    title: 'Rechargeable Eye-Care LED Study Desk Lamp (3 Color Temps)',
    category: 'Hostel Essentials',
    subcategory: 'Lighting',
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
      year: '3rd Year',
      rating: 4.9,
      completedLoops: 7,
      verified: true
    },
    pickupLocation: 'Central Library Foyer',
    status: 'Available',
    createdAt: '4 days ago',
    tags: ['lamp', 'study', 'hostel', 'led', 'rechargeable'],
    specs: {
      'Battery': '2000mAh Lithium Ion (8 hrs on medium)',
      'Brightness': 'Continuous Stepless Dimming',
      'Port': 'Type-C Fast Charging'
    }
  }
];

export const INITIAL_WANTED: WantedPost[] = [
  {
    id: 'want-1',
    title: 'Looking for Casio FX-991ES Plus or FX-991CW Calculator',
    category: 'Stationery & Academic',
    description: 'Urgent! Need a scientific calculator for upcoming BCA Semester 1 Discrete Math exam. Prefer working condition with intact keys.',
    budgetMin: 500,
    budgetMax: 900,
    preferredCondition: 'Like New or Good',
    urgency: 'Urgent (Needed this week)',
    postedBy: {
      name: 'Aditi Joshi',
      campus: 'East Campus',
      branch: 'BCA 1st Year',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80'
    },
    requiredBy: 'This Friday',
    postedDate: '3 hours ago'
  },
  {
    id: 'want-2',
    title: 'Need Operating System Concepts (Silberschatz Dinosaur Book)',
    category: 'Books',
    description: 'Looking for 9th or 10th edition. Any condition is fine as long as pages are readable and intact for Sem 4 OS course.',
    budgetMin: 300,
    budgetMax: 500,
    preferredCondition: 'Good or Fair',
    urgency: 'Standard (Within 2 weeks)',
    postedBy: {
      name: 'Siddharth Rao',
      campus: 'Main Academic Quad',
      branch: 'B.Tech CSE 2nd Year',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80'
    },
    requiredBy: 'Next Monday',
    postedDate: '1 day ago'
  },
  {
    id: 'want-3',
    title: 'Looking for Hostel Room Table Fan or USB Clip Fan',
    category: 'Hostel Essentials',
    description: 'Need a small low-noise desk or clip fan for hostel study table corner. AC doesn’t reach my side of the room.',
    budgetMin: 350,
    budgetMax: 600,
    preferredCondition: 'Good',
    urgency: 'Urgent (Needed this week)',
    postedBy: {
      name: 'Manish Kumar',
      campus: 'Hostel Block D',
      branch: 'Mechanical 3rd Year',
      avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=200&q=80'
    },
    requiredBy: 'ASAP',
    postedDate: '2 days ago'
  }
];

export const INITIAL_EXCHANGES: ExchangeListing[] = [
  {
    id: 'ex-1',
    offeredItem: {
      title: 'Casio Scientific Calculator FX-82ES Plus',
      category: 'Stationery & Academic',
      condition: 'Like New',
      estimatedValue: 650,
      image: 'https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?auto=format&fit=crop&w=600&q=80'
    },
    seekingItem: {
      title: 'Engineering Mini Drafter + Drawing Board Sheet Clip',
      category: 'Stationery & Academic',
      preferredCondition: 'Good or Like New',
      details: 'Finished my math requirement, now starting Engineering Graphics next semester. Direct swap preferred!'
    },
    postedBy: {
      name: 'Vikram Choudhury',
      campus: 'Tech Wing',
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80',
      rating: 4.9
    },
    status: 'Open for Swap',
    postedDate: 'Yesterday',
    pickupSpot: 'Central Library Foyer'
  },
  {
    id: 'ex-2',
    offeredItem: {
      title: 'Data Structures and Algorithms in C++ (Mark Allen Weiss)',
      category: 'Books',
      condition: 'Good',
      estimatedValue: 480,
      image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80'
    },
    seekingItem: {
      title: 'Artificial Intelligence: A Modern Approach (Russell & Norvig)',
      category: 'Books',
      preferredCondition: 'Any readable condition',
      details: 'Cleared DSA exam with an A grade, taking elective in AI & Neural Networks this term.'
    },
    postedBy: {
      name: 'Sneha Patel',
      campus: 'Main Academic Quad',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
      rating: 5.0
    },
    status: 'Open for Swap',
    postedDate: '2 days ago',
    pickupSpot: 'SAC Coffee Hub'
  }
];

export const INITIAL_CHATS: ChatConversation[] = [
  {
    id: 'chat-rohit-calc',
    sellerId: 'seller-rohit',
    sellerName: 'Rohit Verma',
    sellerAvatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&q=80',
    sellerCampus: 'North Campus · Tech Wing',
    productId: 'prod-1',
    productTitle: 'Casio FX-991CW Scientific Calculator',
    productPrice: 950,
    productImage: 'https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?auto=format&fit=crop&w=400&q=80',
    lastMessage: 'Hey! Yes, it is still available. I can meet you at the Central Library foyer.',
    lastTimestamp: '10:42 AM',
    unreadCount: 1,
    messages: [
      {
        id: 'm1',
        senderId: 'me',
        senderName: 'You',
        text: 'Hi Rohit! Is the Casio FX-991CW calculator still available?',
        timestamp: '10:38 AM'
      },
      {
        id: 'm2',
        senderId: 'seller',
        senderName: 'Rohit Verma',
        text: 'Hey! Yes, it is still available. Complete with the original hard slide cover.',
        timestamp: '10:40 AM'
      },
      {
        id: 'm3',
        senderId: 'seller',
        senderName: 'Rohit Verma',
        text: 'I can meet you at the Central Library foyer tomorrow around 1:30 PM after my lab.',
        timestamp: '10:42 AM'
      }
    ]
  },
  {
    id: 'chat-ananya-dbms',
    sellerId: 'seller-ananya',
    sellerName: 'Ananya Sharma',
    sellerAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    sellerCampus: 'Main Academic Quad',
    productId: 'prod-2',
    productTitle: 'Database System Concepts (Silberschatz, 7th Ed)',
    productPrice: 420,
    productImage: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=400&q=80',
    lastMessage: 'Sure, ₹400 works for me if we can meet at the SAC Coffee Hub today!',
    lastTimestamp: 'Yesterday',
    unreadCount: 0,
    messages: [
      {
        id: 'm4',
        senderId: 'me',
        senderName: 'You',
        text: 'Hey Ananya, would you consider ₹400 for the DBMS book?',
        timestamp: 'Yesterday 4:15 PM'
      },
      {
        id: 'm5',
        senderId: 'seller',
        senderName: 'Ananya Sharma',
        text: 'Sure, ₹400 works for me if we can meet at the SAC Coffee Hub today!',
        timestamp: 'Yesterday 4:22 PM'
      }
    ]
  }
];

export const INITIAL_USER_PROFILE: UserProfile = {
  name: 'Vaibhav Dutta',
  campus: 'Apex Institute of Technology — University Campus',
  email: 'vaibhav.bca24@campus.edu',
  branch: 'BCA (AI & Machine Learning)',
  year: '3rd Year · Semester 5',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80',
  bio: 'AI & ML undergrad, tech setup enthusiast. Big fan of circular campus reuse—let’s not let great books and gear collect dust in hostel drawers!',
  reputationScore: 98,
  verifiedStudent: true,
  stats: {
    activeListings: 2,
    itemsLooped: 5,
    itemsBought: 4,
    moneySaved: 4850
  }
};
