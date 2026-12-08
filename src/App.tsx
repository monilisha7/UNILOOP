import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { MarketplacePage } from './pages/MarketplacePage';
import { ProductPage } from './pages/ProductPage';
import { CreateListingPage } from './pages/CreateListingPage';
import { ProfilePage } from './pages/ProfilePage';
import { ChatPage } from './pages/ChatPage';
import { WantedPage } from './pages/WantedPage';
import { ExchangePage } from './pages/ExchangePage';
import { SignUpPage } from './pages/SignUpPage';
import { LoginPage } from './pages/LoginPage';
import {
  INITIAL_PRODUCTS,
  INITIAL_WANTED,
  INITIAL_EXCHANGES,
  INITIAL_CHATS,
} from './data/mockData';
import { ProductItem, WantedPost, ExchangeListing, ChatConversation, UserProfile } from './types';

export function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedProductId, setSelectedProductId] = useState<string>('prod-1');

  // Authentication State: Check if user has entered their own ID/credentials previously
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => {
    try {
      const raw = localStorage.getItem('uniloop_auth_session');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.user) return parsed.user;
      }
    } catch (e) {
      console.warn('Session read error:', e);
    }
    // Starts with null so user can add their OWN ID and login credentials
    return null;
  });

useEffect(() => {
  const restoreSession = async () => {
    try {
      const session = JSON.parse(
        localStorage.getItem('uniloop_auth_session') || '{}'
      );

      if (!session.token) return;

      const response = await fetch('http://localhost:4000/api/auth/me', {
        headers: {
          Authorization: `Bearer ${session.token}`,
        },
      });

      if (response.status === 401) {
        localStorage.removeItem('uniloop_auth_session');
        setCurrentUser(null);
        return;
      }

      if (!response.ok) {
        throw new Error('Unable to verify login session.');
      }

      const data = await response.json();

      setCurrentUser(data.user);

      localStorage.setItem(
        'uniloop_auth_session',
        JSON.stringify({
          token: session.token,
          user: data.user,
        })
      );
    } catch (error) {
      console.error('Session restore error:', error);
    }
  };

  restoreSession();
}, []);


  // Shared dynamic state
  const [products, setProducts] = useState<ProductItem[]>(INITIAL_PRODUCTS);useEffect(() => {
  const fetchProducts = async () => {
    try {
      const response = await fetch('http://localhost:4000/api/products');

      if (!response.ok) {
        throw new Error('Failed to fetch products');
      }

      const data = await response.json();

      setProducts(data.items);
    } catch (error) {
      console.error('Error loading marketplace products:', error);
    }
  };

  fetchProducts();
}, []);

useEffect(() => {
  const fetchWantedPosts = async () => {
    try {
      const response = await fetch('http://localhost:4000/api/wanted');

      if (!response.ok) {
        throw new Error('Failed to load wanted posts');
      }

      const data = await response.json();

      setWantedPosts(data.items);
    } catch (error) {
      console.error('Error loading wanted posts:', error);
    }
  };

  fetchWantedPosts();
}, []);

  const [wishlistIds, setWishlistIds] = useState<string[]>(['prod-1', 'prod-2']);
  const [wantedPosts, setWantedPosts] = useState<WantedPost[]>(INITIAL_WANTED);
  const [exchanges, setExchanges] = useState<ExchangeListing[]>(INITIAL_EXCHANGES);

useEffect(() => {
  const fetchExchanges = async () => {
    try {
      const response = await fetch('http://localhost:4000/api/exchanges');

      if (!response.ok) {
        throw new Error('Failed to load exchanges');
      }

      const data = await response.json();
      setExchanges(data.items);
    } catch (error) {
      console.error('Error loading exchanges:', error);
    }
  };

  fetchExchanges();
}, []);

 const [conversations, setConversations] = useState<ChatConversation[]>([]);
const [activeConversationId, setActiveConversationId] = useState<string>('');

  // Modals & Feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3200);
  };

  // Real Photo Replacement Action
    
const handleUpdateProductPhoto = async (productId: string, newUrl: string) => {
  try {
    const session = JSON.parse(
      localStorage.getItem('uniloop_auth_session') || '{}'
    );

    if (!session.token) {
      throw new Error('Please log in first.');
    }

    let imageUrl = newUrl;

    if (newUrl.startsWith('data:image/')) {
      const response = await fetch('http://localhost:4000/api/uploads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session.token}`,
        },
        body: JSON.stringify({ dataUrl: newUrl }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Image upload failed.');
      }

      imageUrl = `http://localhost:4000${data.url}`;
    }

    setProducts((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, image: imageUrl } : item
      )
    );

    showToast('Real item photo updated successfully! 📸');

  } catch (error: any) {
    alert(error.message || 'Unable to upload image.');
    console.error('Photo upload error:', error);
  }
};


  // Auth Handlers
  

const handleAuthSuccess = (user: UserProfile, isNewRegistration = false) => {
  setCurrentUser(user);

  try {
    const existingSession = JSON.parse(
      localStorage.getItem('uniloop_auth_session') || '{}'
    );

    localStorage.setItem(
      'uniloop_auth_session',
      JSON.stringify({
        token: existingSession.token,
        user
      })
    );
  } catch (e) {
    console.error('Session saving error:', e);
  }

  setActiveTab('profile');
  window.scrollTo({ top: 0, behavior: 'smooth' });

  showToast(
    isNewRegistration
      ? `Student ID ${user.studentId || user.regNumber} registered! Welcome, ${user.name.split(' ')[0]} 🎉`
      : `Signed in as ${user.name.split(' ')[0]} (${user.studentId || user.regNumber})`
  );
};


  const handleLogout = () => {
    try {
      localStorage.removeItem('uniloop_auth_session');
    } catch (e) {}
    setCurrentUser(null);
    showToast('Logged out. You can now add your own Student ID or register.');
    setActiveTab('profile');
  };

 
const handleUpdateProfile = async (updated: Partial<UserProfile>) => {
  if (!currentUser) return;

  try {
    const session = JSON.parse(
      localStorage.getItem('uniloop_auth_session') || '{}'
    );

    if (!session.token) {
      throw new Error('Please log in again.');
    }

    const response = await fetch('http://localhost:4000/api/auth/me', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.token}`,
      },
      body: JSON.stringify({
        name: updated.name,
        studentId: updated.studentId || updated.regNumber,
        campus: updated.campus,
        branch: updated.branch,
        year: updated.year,
        phone: updated.phone,
        bio: updated.bio,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Profile update failed.');
    }

    setCurrentUser(data.user);

    localStorage.setItem(
      'uniloop_auth_session',
      JSON.stringify({
        token: session.token,
        user: data.user,
      })
    );

    showToast('Profile updated successfully! ✓');

  } catch (error: any) {
    alert(error.message || 'Unable to update profile.');
    console.error('Profile update error:', error);
  }
};


  // Wishlist toggle
  
const handleToggleWishlist = async (id: string) => {
  try {
    const session = JSON.parse(
      localStorage.getItem('uniloop_auth_session') || '{}'
    );

    if (!session.token) {
      showToast('Please log in to save products.');
      return;
    }

    const exists = wishlistIds.includes(id);

    const response = await fetch(
      `http://localhost:4000/api/wishlist/${id}`,
      {
        method: exists ? 'DELETE' : 'PUT',
        headers: {
          Authorization: `Bearer ${session.token}`,
          'Content-Type': 'application/json',
        },
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Wishlist update failed.');
    }

    setWishlistIds((prev) =>
      exists
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );

    showToast(
      exists
        ? 'Removed from saved wishlist'
        : 'Added to your campus wishlist! ❤️'
    );

  } catch (error: any) {
    console.error('Wishlist error:', error);
    showToast(error.message || 'Unable to update wishlist.');
  }
};

  // Add Product from CreateListingPage
  const handleAddProduct = (item: ProductItem) => {
    setProducts((prev) => [item, ...prev]);
    if (currentUser) {
      setCurrentUser((prev) => {
        if (!prev) return prev;
        const updated = {
          ...prev,
          stats: {
            ...prev.stats,
            activeListings: (prev.stats?.activeListings || 0) + 1
          }
        };
        try {
          
        } catch (e) {}
        return updated;
      });
    }
    showToast('Listing published to campus marketplace with real photo! 🎉');
  };

  // Add Wanted Post
  
const handleAddWantedPost = async (post: WantedPost) => {
  try {
    const session = JSON.parse(
      localStorage.getItem('uniloop_auth_session') || '{}'
    );

    if (!session.token) {
      throw new Error('Please log in first.');
    }

    const response = await fetch('http://localhost:4000/api/wanted', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.token}`,
      },
      body: JSON.stringify({
        title: post.title,
        category: post.category,
        description: post.description,
        budgetMin: post.budgetMin,
        budgetMax: post.budgetMax,
        preferredCondition: post.preferredCondition,
        urgency: post.urgency,
        requiredBy: post.requiredBy,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Failed to post wanted request.');
    }

    setWantedPosts((prev) => [data.wanted, ...prev]);
    showToast('Wanted request posted successfully!');

  } catch (error: any) {
    alert(error.message || 'Unable to post wanted request.');
    console.error('Wanted post error:', error);
  }
};


  // Make offer on Wanted item
  const handleMakeOffer = (post: WantedPost) => {
    showToast(`Notification sent to ${post.postedBy.name}! Open LoopChat to finalize pickup.`);
    setActiveTab('chat');
  };

  // Propose Swap
  
const handleProposeSwap = async (exchangeId: string, offerDetails: string) => {
  try {
    const session = JSON.parse(
      localStorage.getItem('uniloop_auth_session') || '{}'
    );

    if (!session.token) {
      throw new Error('Please log in first.');
    }

    const response = await fetch(
      `http://localhost:4000/api/exchanges/${exchangeId}/propose`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${session.token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ offerDetails }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Swap proposal failed.');
    }

    showToast('Swap proposal sent successfully!');
    setActiveTab('chat');

  } catch (error: any) {
    alert(error.message || 'Unable to send swap proposal.');
    console.error('Swap proposal error:', error);
  }
};

const handleCreateExchange = async (
  exchange: Omit<ExchangeListing, 'id' | 'postedBy' | 'status' | 'postedDate'>
) => {
  try {
    const session = JSON.parse(
      localStorage.getItem('uniloop_auth_session') || '{}'
    );

    if (!session.token) {
      throw new Error('Please log in first.');
    }

    const response = await fetch('http://localhost:4000/api/exchanges', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.token}`,
      },
      body: JSON.stringify({
        offeredItem: exchange.offeredItem,
        seekingItem: exchange.seekingItem,
        pickupSpot: exchange.pickupSpot,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Failed to create exchange.');
    }

    setExchanges((prev) => [data.exchange, ...prev]);
    showToast('Exchange listing created successfully!');

  } catch (error: any) {
    alert(error.message || 'Unable to create exchange.');
    console.error('Exchange creation error:', error);
  }
};




  // Start Chat with seller
  
const handleStartChat = async (prodId: string, sellerId: string) => {
  try {
    const session = JSON.parse(
      localStorage.getItem('uniloop_auth_session') || '{}'
    );

    if (!session.token) {
      throw new Error('Please log in first.');
    }

    const item = products.find((p) => p.id === prodId);

    if (!item) {
      throw new Error('Product not found.');
    }

    const existing = conversations.find(
      (c) => c.productId === prodId
    );

    if (existing) {
      setActiveConversationId(existing.id);
      setActiveTab('chat');
      return;
    }

    const response = await fetch('http://localhost:4000/api/chats', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.token}`,
      },
      body: JSON.stringify({
        productId: prodId,
        message: `Hi ${item.seller.name}! Is the "${item.title}" still available for campus pickup?`,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Could not start conversation.');
    }

    const conversation = data.conversation;

    setConversations((prev) => [conversation, ...prev]);
    setActiveConversationId(conversation.id);
    setActiveTab('chat');

  } catch (error: any) {
    alert(error.message || 'Unable to start chat.');
    console.error('Start chat error:', error);
  }
};

  // Send message in Chat
 useEffect(() => {
  const fetchChats = async () => {
    try {
      const session = JSON.parse(
        localStorage.getItem('uniloop_auth_session') || '{}'
      );

      if (!session.token) return;

      const response = await fetch('http://localhost:4000/api/chats', {
        headers: {
          Authorization: `Bearer ${session.token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to load chats.');
      }

      setConversations(data.items);

      if (data.items.length > 0) {
        setActiveConversationId(data.items[0].id);
      }
    } catch (error) {
      console.error('Chat loading error:', error);
    }
  };

  fetchChats();
}, []); 
const handleSendMessage = async (conversationId: string, text: string) => {
  try {
    const session = JSON.parse(
      localStorage.getItem('uniloop_auth_session') || '{}'
    );

    if (!session.token) {
      throw new Error('Please log in first.');
    }

    const response = await fetch(
      `http://localhost:4000/api/chats/${conversationId}/messages`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session.token}`,
        },
        body: JSON.stringify({ text }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Message could not be sent.');
    }

    const message = data.message;

    setConversations((prev) =>
      prev.map((c) => {
        if (c.id === conversationId) {
          return {
            ...c,
            lastMessage: message.text,
            lastTimestamp: message.timestamp,
            messages: [...(Array.isArray(c.messages) ? c.messages : []), message],
          };
        }
        return c;
      })
    );

  } catch (error: any) {
    alert(error.message || 'Unable to send message.');
    console.error('Chat message error:', error);
  }
};
const handleSelectProduct = (prodId: string) => {
  setSelectedProductId(prodId);
  setActiveTab('product');
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

  return (
    <div className="min-h-screen bg-[#0B1633] text-slate-100 flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      
      {/* Top Banner Notice */}
      <div className="bg-gradient-to-r from-blue-900/60 via-purple-900/60 to-cyan-900/50 border-b border-white/10 px-4 py-2 text-center text-xs text-cyan-200 flex items-center justify-center gap-2 flex-wrap">
        <span>💡 <strong>UNILOOP Prototype:</strong> AI-powered student circular reuse platform.</span>
</div>

      {/* Global Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        currentUser={currentUser}
        onLogout={handleLogout}
      />

      {/* Main Content Router */}
      <div className="flex-1">
        {activeTab === 'home' && (
          <HomePage
            onNavigate={(tab, category, productId) => {
              if (category) setSelectedCategory(category);
              if (productId) setSelectedProductId(productId);
              setActiveTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            featuredProducts={products}
          />
        )}

        {activeTab === 'marketplace' && (
          <MarketplacePage
            products={products}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onSelectProduct={handleSelectProduct}
          />
        )}

        {activeTab === 'product' && (
          <ProductPage
            productId={selectedProductId}
            products={products}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onNavigateBack={() => setActiveTab('marketplace')}
            onStartChat={handleStartChat}
            onSelectProduct={handleSelectProduct}
            onProposeExchange={(prodId) => {
              setSelectedProductId(prodId);
              setActiveTab('exchange');
            }}
            onUpdateProductPhoto={handleUpdateProductPhoto}
          />
        )}

        {activeTab === 'sell' && (
          <CreateListingPage
            onAddProduct={handleAddProduct}
            onNavigateToMarketplace={() => setActiveTab('marketplace')}
            onNavigateToProfile={() => setActiveTab('profile')}
            currentUser={currentUser}
          />
        )}

        {activeTab === 'profile' && (
          <ProfilePage
            userProfile={currentUser}
            products={products}
            wishlistIds={wishlistIds}
            onSelectProduct={handleSelectProduct}
            onNavigateToSell={() => setActiveTab('sell')}
            onNavigateToSignUp={() => setActiveTab('signup')}
            onNavigateToLogin={() => setActiveTab('login')}
            onUpdateProfile={handleUpdateProfile}
            onUpdateProductPhoto={handleUpdateProductPhoto}
            onLogout={handleLogout}
          />
        )}

        {activeTab === 'signup' && (
          <SignUpPage
            onRegisterSuccess={(user) => handleAuthSuccess(user, true)}
            onNavigateToLogin={() => setActiveTab('login')}
            onNavigateToMarketplace={() => setActiveTab('marketplace')}
          />
        )}

        {activeTab === 'login' && (
          <LoginPage
            onLoginSuccess={(user) => handleAuthSuccess(user, false)}
            onNavigateToSignUp={() => setActiveTab('signup')}
            onNavigateToMarketplace={() => setActiveTab('marketplace')}
          />
        )}

        {activeTab === 'chat' && (
          <ChatPage
            conversations={conversations}
            activeConversationId={activeConversationId}
            onSelectConversation={setActiveConversationId}
            onSendMessage={handleSendMessage}
            onViewProduct={handleSelectProduct}
          />
        )}

        {activeTab === 'wanted' && (
          <WantedPage
            wantedPosts={wantedPosts}
            onAddWantedPost={handleAddWantedPost}
            onMakeOffer={handleMakeOffer}
          />
        )}

        {activeTab === 'exchange' && (
          <ExchangePage
  exchanges={exchanges}
  onProposeSwap={handleProposeSwap}
  onCreateExchange={handleCreateExchange}
/>
        )}
      </div>

      {/* Footer */}
      <Footer
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          setActiveTab('marketplace');
        }}
        setActiveTab={setActiveTab}
      />
{/* Global Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-3 rounded-2xl bg-[#070D20] border border-lime-400/40 text-lime-400 text-xs font-bold shadow-2xl flex items-center gap-2 animate-in slide-in-from-bottom-4 duration-200">
          <span>{toastMessage}</span>
        </div>
      )}

    </div>
  );
}

export default App;
