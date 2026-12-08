// UNILOOP — Real Item Photo Suggestions Gallery
// Curated high-resolution photos of genuine student campus essentials

export interface PhotoPreset {
  id: string;
  category: string;
  title: string;
  description: string;
  url: string;
  tag: string;
}

export const REAL_ITEM_PHOTO_SUGGESTIONS: PhotoPreset[] = [
  // 1. Calculators & Mathematics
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

  // 2. Textbooks & Syllabus Notes
  {
    id: 'photo-book-dbms',
    category: 'Books',
    title: 'Database & Computer Science Textbook',
    description: 'Hardcover Silberschatz / Korth DBMS global edition',
    url: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80',
    tag: 'Books'
  },
  {
    id: 'photo-book-open-notes',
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

  // 3. Electronics & Gadgets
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

  // 4. Hostel Essentials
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
    title: 'Rechargeable Eye-Care LED Desk Lamp',
    description: 'Goose-neck touch-dimming night study lamp with 3 color modes',
    url: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',
    tag: 'Hostel Gear'
  },
  {
    id: 'photo-hostel-storage',
    category: 'Hostel Essentials',
    title: 'Hostel Desk Organizer & Caddy',
    description: 'Multi-compartment dorm organizer for stationery & tech accessories',
    url: 'https://images.unsplash.com/photo-1584679109597-c656b19974c9?auto=format&fit=crop&w=800&q=80',
    tag: 'Hostel Gear'
  },

  // 5. Stationery, Lab & Uniform
  {
    id: 'photo-stationery-drafter',
    category: 'Stationery & Academic',
    title: 'Engineering Mini Drafter & Sheet Tube',
    description: 'Stainless steel mini drafter with clamp and telescopic drawing cylinder',
    url: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=800&q=80',
    tag: 'Engineering'
  },
  {
    id: 'photo-uniform-labcoat',
    category: 'Uniform',
    title: 'Cotton Campus Lab Apron / Coat',
    description: 'Clean unisex white cotton lab coat for chemistry & biology practicals',
    url: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80',
    tag: 'Uniform'
  },
  {
    id: 'photo-stationery-drawing-sheet',
    category: 'Stationery & Academic',
    title: 'Engineering Graphics Tube & Instruments',
    description: 'Heavy duty waterproof sheet tube with set squares and dividers',
    url: 'https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?auto=format&fit=crop&w=800&q=80',
    tag: 'Engineering'
  }
];
