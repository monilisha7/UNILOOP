// UNILOOP — LoopChat Interaction Engine

document.addEventListener('DOMContentLoaded', function() {
  const chatList = document.getElementById('chatList');
  const messagesStream = document.getElementById('messagesStream');
  const chatForm = document.getElementById('chatInputForm');
  const messageInput = document.getElementById('chatMessageInput');
  const activeSellerName = document.getElementById('activeSellerName');
  const activeSellerCampus = document.getElementById('activeSellerCampus');
  const activeSellerAvatar = document.getElementById('activeSellerAvatar');
  const chatProductTitle = document.getElementById('chatProductTitle');
  const chatProductPrice = document.getElementById('chatProductPrice');
  const chatProductImg = document.getElementById('chatProductImg');
  const viewProductLink = document.getElementById('viewProductLink');
  const quickReplies = document.querySelectorAll('.quick-reply-btn');

  // Seed demo conversations
  const conversations = [
    {
      id: 'c1',
      sellerName: 'Rohit Verma',
      sellerAvatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&q=80',
      sellerCampus: 'North Campus · Tech Wing',
      productTitle: 'Casio FX-991CW Calculator',
      productPrice: 950,
      productId: 'prod-1',
      productImg: 'https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?auto=format&fit=crop&w=400&q=80',
      messages: [
        { sender: 'me', text: 'Hi Rohit! Is the Casio FX-991CW calculator still available?', time: '10:38 AM' },
        { sender: 'seller', text: 'Hey! Yes, it is. Clean screen and comes with the original slide case.', time: '10:40 AM' },
        { sender: 'seller', text: 'I can meet you at the Central Library foyer tomorrow around 1:30 PM after my lab.', time: '10:42 AM' }
      ]
    },
    {
      id: 'c2',
      sellerName: 'Ananya Sharma',
      sellerAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
      sellerCampus: 'Main Academic Quad',
      productTitle: 'Database System Concepts (7th Ed)',
      productPrice: 420,
      productId: 'prod-2',
      productImg: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=400&q=80',
      messages: [
        { sender: 'me', text: 'Hey Ananya, would you consider ₹400 for the DBMS book?', time: 'Yesterday' },
        { sender: 'seller', text: 'Sure, ₹400 works for me if we can meet at the SAC Coffee Hub today!', time: 'Yesterday' }
      ]
    }
  ];

  let activeChat = conversations[0];

  const params = new URLSearchParams(window.location.search);
  const prodParam = params.get('prod');
  if (prodParam) {
    const matched = conversations.find(c => c.productId === prodParam);
    if (matched) {
      activeChat = matched;
    } else {
      const item = window.UniloopService ? window.UniloopService.getProductById(prodParam) : null;
      if (item) {
        const customChat = {
          id: 'c-' + item.id,
          sellerName: item.seller.name,
          sellerAvatar: item.seller.avatar,
          sellerCampus: item.seller.campus,
          productTitle: item.title,
          productPrice: item.price,
          productId: item.id,
          productImg: item.image,
          messages: [
            { sender: 'me', text: 'Hi ' + item.seller.name + '! Is the "' + item.title + '" still available for campus pickup?', time: 'Just now' }
          ]
        };
        conversations.unshift(customChat);
        activeChat = customChat;
      }
    }
  }

  function renderSidebar() {
    chatList.innerHTML = conversations.map(c => `
      <div class="chat-list-item ${c.id === activeChat.id ? 'active' : ''}" data-id="${c.id}">
        <img src="${c.sellerAvatar}" alt="${c.sellerName}" class="chat-item-avatar">
        <div class="chat-item-content">
          <div class="chat-item-top">
            <span class="chat-item-name">${c.sellerName}</span>
            <span class="chat-item-time">${c.messages[c.messages.length - 1].time}</span>
          </div>
          <p class="chat-item-msg">${c.messages[c.messages.length - 1].text}</p>
        </div>
      </div>
    `).join('');

    document.querySelectorAll('.chat-list-item').forEach(el => {
      el.addEventListener('click', function() {
        const id = this.getAttribute('data-id');
        activeChat = conversations.find(c => c.id === id);
        renderActiveChat();
        renderSidebar();
      });
    });
  }

  function renderActiveChat() {
    activeSellerName.textContent = activeChat.sellerName;
    activeSellerCampus.textContent = activeChat.sellerCampus;
    activeSellerAvatar.src = activeChat.sellerAvatar;
    chatProductTitle.textContent = activeChat.productTitle;
    chatProductPrice.textContent = '₹' + activeChat.productPrice;
    chatProductImg.src = activeChat.productImg;
    viewProductLink.href = 'product.html?id=' + activeChat.productId;

    messagesStream.innerHTML = activeChat.messages.map(m => `
      <div class="message-bubble ${m.sender === 'me' ? 'sent' : 'received'}">
        ${m.text}
        <span class="message-time">${m.time}</span>
      </div>
    `).join('');

    messagesStream.scrollTop = messagesStream.scrollHeight;
  }

  // Quick reply buttons
  quickReplies.forEach(btn => {
    btn.addEventListener('click', function() {
      const text = this.getAttribute('data-text');
      messageInput.value = text;
      messageInput.focus();
    });
  });

  // Sending message
  chatForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const text = messageInput.value.trim();
    if (!text) return;

    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    activeChat.messages.push({
      sender: 'me',
      text: text,
      time: timeStr
    });

    messageInput.value = '';
    renderActiveChat();
    renderSidebar();

    // Simulated reply
    setTimeout(() => {
      activeChat.messages.push({
        sender: 'seller',
        text: 'Sounds great! I will bring it with me to the campus library foyer. See you then!',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
      renderActiveChat();
      renderSidebar();
    }, 1200);
  });

  renderSidebar();
  renderActiveChat();
});
