export type ProductCategory =
  | 'Books'
  | 'Stationery & Academic'
  | 'Electronics'
  | 'Hostel Essentials'
  | 'Uniform'
  | 'Other';

export type ProductCondition = 'Brand New' | 'Like New' | 'Good' | 'Fair';

export type ProductStatus = 'Available' | 'Reserved' | 'Looped';

export interface ProductItem {
  id: string;
  title: string;
  category: ProductCategory;
  subcategory?: string;
  condition: ProductCondition;
  price: number;
  originalPrice?: number;
  image: string;
  badge?: 'Fresh Drop' | 'Good Deal' | 'Pre-loved' | 'Smart Find' | 'Worth a Look' | 'AI Price Check' | 'Keep It Looping';
  description: string;
  seller: {
    id: string;
    name: string;
    avatar: string;
    campus: string;
    branch: string;
    year: string;
    rating: number;
    completedLoops: number;
    verified: boolean;
  };
  pickupLocation: string;
  status: ProductStatus;
  createdAt: string;
  tags: string[];
  specs?: Record<string, string>;
  isDemoSubmission?: boolean;
}

export interface WantedPost {
  id: string;
  title: string;
  category: ProductCategory;
  description: string;
  budgetMin: number;
  budgetMax: number;
  preferredCondition: string;
  urgency: 'Urgent (Needed this week)' | 'Standard (Within 2 weeks)' | 'Flexible';
  postedBy: {
    name: string;
    campus: string;
    branch: string;
    avatar: string;
  };
  requiredBy?: string;
  postedDate: string;
}

export interface ExchangeListing {
  id: string;
  offeredItem: {
    title: string;
    category: ProductCategory;
    condition: ProductCondition;
    estimatedValue: number;
    image: string;
  };
  seekingItem: {
    title: string;
    category: ProductCategory;
    preferredCondition: string;
    details: string;
  };
  postedBy: {
    name: string;
    campus: string;
    avatar: string;
    rating: number;
  };
  status: 'Open for Swap' | 'Exchange Pending' | 'Swapped';
  postedDate: string;
  pickupSpot: string;
}

export interface ChatMessage {
  id: string;
  senderId: 'me' | 'seller';
  senderName: string;
  text: string;
  timestamp: string;
}

export interface ChatConversation {
  id: string;
  sellerId: string;
  sellerName: string;
  sellerAvatar: string;
  sellerCampus: string;
  productId: string;
  productTitle: string;
  productPrice: number;
  productImage: string;
  lastMessage: string;
  lastTimestamp: string;
  unreadCount: number;
  messages: ChatMessage[];
}

export interface UserProfile {
  id?: string;
  name: string;
  campus: string;
  email: string;
  studentId?: string;
  regNumber?: string;
  phone?: string;
  branch: string;
  year: string;
  avatar: string;
  bio: string;
  reputationScore: number;
  verifiedStudent: boolean;
  joinDate?: string;
  stats: {
    activeListings: number;
    itemsLooped: number;
    itemsBought: number;
    moneySaved: number;
  };
}
