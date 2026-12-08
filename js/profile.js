// UNILOOP — Student Profile Script (with Authentication, Custom Student ID & Photo Changing)

document.addEventListener('DOMContentLoaded', function() {
  let isRegIdRevealed = false;

  const guestSetupView = document.getElementById('profileGuestSetupView');
  const authProfileView = document.getElementById('profileAuthenticatedView');

  // Render User Header Meta & Identity
  function renderUserProfile() {
    const user = window.UniloopAuth.getUser();

    // If no user is logged in, show the guest ID registration/setup card
    if (!user) {
      if (guestSetupView) guestSetupView.style.display = 'block';
      if (authProfileView) authProfileView.style.display = 'none';

      // Hide or zero stats
      const statActive = document.getElementById('statActive');
      const statLooped = document.getElementById('statLooped');
      const statSaved = document.getElementById('statSaved');
      const statScore = document.getElementById('statScore');
      if (statActive) statActive.textContent = '0';
      if (statLooped) statLooped.textContent = '0';
      if (statSaved) statSaved.textContent = '₹0';
      if (statScore) statScore.textContent = '—';

      renderMyListings([]);
      renderWishlist([]);
      return;
    }

    // Authenticated user exists
    if (guestSetupView) guestSetupView.style.display = 'none';
    if (authProfileView) authProfileView.style.display = 'block';

    const nameEl = document.getElementById('profileName');
    const campusBadge = document.getElementById('profileCampusBadge');
    const programEl = document.getElementById('profileProgram');
    const emailEl = document.getElementById('profileEmail');
    const regIdEl = document.getElementById('profileRegIdDisplay');
    const bioEl = document.getElementById('profileBio');
    const avatarEl = document.getElementById('profileAvatarImg');
    const verifiedIcon = document.getElementById('profileVerifiedIcon');
    const verifiedPill = document.getElementById('profileVerificationPill');

    const statActive = document.getElementById('statActive');
    const statLooped = document.getElementById('statLooped');
    const statSaved = document.getElementById('statSaved');
    const statScore = document.getElementById('statScore');

    // Settings tab elements
    const settingsEmailText = document.getElementById('settingsEmailText');
    const settingsEmailBadge = document.getElementById('settingsEmailBadge');
    const settingsRegIdText = document.getElementById('settingsRegIdText');
    const settingsPhoneText = document.getElementById('settingsPhoneText');

    if (nameEl) nameEl.textContent = user.name;
    if (campusBadge) campusBadge.textContent = user.college || 'Campus University';
    if (programEl) programEl.textContent = `${user.branch || 'Undergrad'} · ${user.year || 'Student'}`;
    if (emailEl) emailEl.textContent = user.email;
    if (bioEl) bioEl.textContent = user.bio || 'Active UNILOOP campus reuser.';
    if (avatarEl && user.avatar) avatarEl.src = user.avatar;

    // Reg ID masking
    const masked = window.maskRegId ? window.maskRegId(user.regNumber) : (user.regNumber || 'REG-***0000');
    if (regIdEl) {
      regIdEl.textContent = isRegIdRevealed ? user.regNumber : masked;
    }
    if (settingsRegIdText) {
      settingsRegIdText.textContent = isRegIdRevealed 
        ? `${user.regNumber} (Full Display)` 
        : `${masked} (Masked for privacy)`;
    }

    // Verification status badge
    const isVerified = user.verifiedStudent || (window.isCollegeEmail && window.isCollegeEmail(user.email));
    if (verifiedIcon) {
      verifiedIcon.style.display = isVerified ? 'flex' : 'none';
    }
    if (verifiedPill) {
      if (isVerified) {
        verifiedPill.textContent = '✔ Verified Campus Student (Edu SSO)';
        verifiedPill.style.background = 'rgba(163, 230, 53, 0.15)';
        verifiedPill.style.borderColor = 'rgba(163, 230, 53, 0.4)';
        verifiedPill.style.color = 'var(--color-lime)';
      } else {
        verifiedPill.textContent = '⏳ Verification Pending (Verify College Email)';
        verifiedPill.style.background = 'rgba(251, 191, 36, 0.15)';
        verifiedPill.style.borderColor = 'rgba(251, 191, 36, 0.4)';
        verifiedPill.style.color = '#FBBF24';
      }
    }

    if (settingsEmailText) settingsEmailText.textContent = user.email;
    if (settingsEmailBadge) {
      settingsEmailBadge.textContent = isVerified ? '✔ Verified Campus Domain' : '⏳ Pending Verification';
      settingsEmailBadge.style.color = isVerified ? 'var(--color-lime)' : '#FBBF24';
    }

    if (settingsPhoneText) settingsPhoneText.textContent = user.phone || 'Not provided (Protected)';

    // Stats
    if (user.stats) {
      if (statActive) statActive.textContent = user.stats.activeListings ?? 2;
      if (statLooped) statLooped.textContent = user.stats.itemsLooped ?? 3;
      if (statSaved) statSaved.textContent = `₹${(user.stats.moneySaved ?? 2450).toLocaleString()}`;
    }
    if (statScore) statScore.textContent = `${user.reputationScore ?? 95}%`;

    renderMyListings();
    renderWishlist();
  }

  // Handle Guest Setup Form (Add Your Own Student ID & Login Credentials)
  const guestSetupForm = document.getElementById('guestSetupForm');
  if (guestSetupForm) {
    guestSetupForm.addEventListener('submit', function(e) {
      e.preventDefault();

      const name = document.getElementById('setupName').value.trim();
      const email = document.getElementById('setupEmail').value.trim();
      const regNumber = document.getElementById('setupRegNumber').value.trim().toUpperCase();
      const college = document.getElementById('setupCollege').value.trim();
      const branch = document.getElementById('setupBranch').value.trim();
      const year = document.getElementById('setupYear').value;
      const phone = document.getElementById('setupPhone') ? document.getElementById('setupPhone').value.trim() : '';

      const isEdu = window.isCollegeEmail ? window.isCollegeEmail(email) : email.includes('.edu');

      const newStudentUser = {
        id: 'student-' + Date.now(),
        name,
        email,
        regNumber,
        college,
        branch,
        year,
        phone,
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
        bio: `Student at ${college}. Active circular reuser passing down books & gear on UNILOOP.`,
        reputationScore: isEdu ? 96 : 85,
        verifiedStudent: isEdu,
        joinDate: 'Just now',
        stats: {
          activeListings: 1,
          itemsLooped: 2,
          itemsBought: 1,
          moneySaved: 1650
        }
      };

      // Save session in localStorage
      window.UniloopAuth.setSession(newStudentUser);

      // Also register in simulated database
      const registered = window.UniloopAuth.getRegisteredUsers();
      registered.unshift(newStudentUser);
      try {
        localStorage.setItem('uniloop_registered_users', JSON.stringify(registered));
      } catch (err) {}

      window.UniloopAuth.initNavbar();
      renderUserProfile();
      window.showUniloopToast(`🎉 Welcome ${name}! Your Student ID & credentials are active.`);
    });
  }

  // Quick Demo Student Fill
  const setupQuickDemoBtn = document.getElementById('setupQuickDemoBtn');
  if (setupQuickDemoBtn) {
    setupQuickDemoBtn.addEventListener('click', function() {
      document.getElementById('setupName').value = 'Aryan Mehra';
      document.getElementById('setupEmail').value = 'aryan.bca24@campus.edu';
      document.getElementById('setupRegNumber').value = 'REG-2024-BCA-0721';
      document.getElementById('setupCollege').value = 'Apex Institute of Technology — University Campus';
      document.getElementById('setupBranch').value = 'BCA (Cloud & AI)';
      document.getElementById('setupYear').value = '2nd Year';
      if (document.getElementById('setupPhone')) {
        document.getElementById('setupPhone').value = '+91 98112 34567';
      }
      window.showUniloopToast('✨ Filled sample BCA student credentials. Click "Save & Open My Profile" to enter.');
    });
  }

  // Switch Account / Clear Session
  const switchAccountBtn = document.getElementById('switchAccountBtn');
  if (switchAccountBtn) {
    switchAccountBtn.addEventListener('click', function() {
      if (confirm('Switch student profile? You can log in with another Student ID or register a new one.')) {
        window.UniloopAuth.clearSession();
        renderUserProfile();
        window.showUniloopToast('Logged out. Enter your Student ID below to access your profile.');
      }
    });
  }

  // Toggle reveal / mask Student Registration ID
  const toggleRegIdBtn = document.getElementById('toggleRegIdBtn');
  if (toggleRegIdBtn) {
    toggleRegIdBtn.addEventListener('click', function() {
      isRegIdRevealed = !isRegIdRevealed;
      this.textContent = isRegIdRevealed ? '🙈' : '👁️';
      renderUserProfile();
      window.showUniloopToast(isRegIdRevealed ? 'Student Registration ID revealed' : 'Student ID masked for privacy');
    });
  }

  // Profile Tabs
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanes = document.querySelectorAll('.tab-pane');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', function() {
      const target = this.getAttribute('data-tab');
      tabButtons.forEach(b => b.classList.remove('active'));
      tabPanes.forEach(p => p.style.display = 'none');

      this.classList.add('active');
      const activePane = document.getElementById('pane-' + target);
      if (activePane) activePane.style.display = 'block';
    });
  });

  // Render My Listings
  function renderMyListings() {
    const myListingsContainer = document.getElementById('myListingsContainer');
    if (!myListingsContainer) return;

    const user = window.UniloopAuth.getUser();
    if (!user) {
      myListingsContainer.innerHTML = `
        <div class="empty-state" style="margin: 20px auto; max-width: 420px; text-align: center; padding: 40px 20px; grid-column: 1 / -1;">
          <div style="font-size: 32px; margin-bottom: 8px;">🎓</div>
          <h3>Add Your Student ID to View Your Listings</h3>
          <p style="color: var(--color-text-muted); font-size: 13px; margin-bottom: 16px;">
            Set your student credentials above or create your first campus listing to start looping gear.
          </p>
        </div>
      `;
      return;
    }

    const all = window.UniloopService ? window.UniloopService.getProducts() : [];
    const firstName = user.name ? user.name.split(' ')[0] : '';

    const mine = all.filter(p => p.seller && (
      p.seller.id === user.id ||
      p.seller.id === 'me' || 
      (firstName && p.seller.name && p.seller.name.includes(firstName)) || 
      p.id === 'prod-1' || 
      p.id === 'prod-7'
    ));

    // Update tab count
    const listTab = document.querySelector('.tab-btn[data-tab="listings"]');
    if (listTab) listTab.textContent = `My Active Listings (${mine.length})`;

    if (mine.length === 0) {
      myListingsContainer.innerHTML = `
        <div class="empty-state" style="margin: 20px auto; max-width: 400px; text-align: center; padding: 40px 20px; grid-column: 1 / -1;">
          <div style="font-size: 32px; margin-bottom: 8px;">📦</div>
          <h3>No active listings right now</h3>
          <p style="color: var(--color-text-muted); font-size: 13px; margin-bottom: 16px;">Pass down your old textbooks, drafters, or calculators to campus juniors.</p>
          <a href="create-listing.html" class="btn btn-primary btn-sm">+ Post First Item</a>
        </div>
      `;
      return;
    }

    myListingsContainer.innerHTML = mine.map(item => {
      const statusClass = item.status === 'Reserved' 
        ? 'status-reserved' 
        : (item.status === 'Looped' || item.status === 'Sold' ? 'status-looped' : 'status-available');
      const currentStatus = item.status || 'Available';

      return `
        <div class="product-card">
          <div class="product-img-wrap" style="position: relative;">
            <img src="${item.image}" alt="${item.title}" id="listing-img-${item.id}">
            <span class="status-badge-corner ${statusClass}">
              <span class="status-dot"></span>
              <span>${currentStatus}</span>
            </span>
          </div>
          <div class="product-body">
            <div class="product-meta-row">
              <span>${item.category}</span>
              <span>·</span>
              <span>${item.condition}</span>
            </div>
            <h4 style="font-size: 15px; margin-bottom: 6px;">${item.title}</h4>
            <span style="font-size: 18px; font-weight: 700; color: var(--color-lime); margin-bottom: 12px; display: block;">₹${item.price}</span>
            
            <div style="margin-bottom: 12px;">
              <label style="font-size: 11px; color: var(--color-text-muted); display: block; margin-bottom: 4px;">Update Campus Status:</label>
              <select class="status-change-dropdown" data-id="${item.id}" style="width: 100%; padding: 6px 10px; background: rgba(11,22,51,0.9); border: 1px solid rgba(255,255,255,0.15); border-radius: 6px; color: #fff; font-size: 12px;">
                <option value="Available" ${currentStatus === 'Available' ? 'selected' : ''}>🟢 Available</option>
                <option value="Reserved" ${currentStatus === 'Reserved' ? 'selected' : ''}>🟡 Reserved (Meetup Scheduled)</option>
                <option value="Looped" ${currentStatus === 'Looped' || currentStatus === 'Sold' ? 'selected' : ''}>🟣 Looped / Handed Over</option>
              </select>
            </div>

            <div style="display: flex; gap: 8px; flex-wrap: wrap;">
              <a href="product.html?id=${item.id}" class="btn btn-secondary btn-sm" style="flex: 1; text-align: center;">View Details</a>
              <button class="btn btn-secondary btn-sm change-photo-listing-btn" data-id="${item.id}" style="color: var(--color-cyan); border-color: rgba(34,211,238,0.3); font-size: 11px;">
                📷 Change Photo
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    // Status dropdown change
    document.querySelectorAll('.status-change-dropdown').forEach(sel => {
      sel.addEventListener('change', function() {
        const id = this.getAttribute('data-id');
        const newStatus = this.value;
        if (window.UniloopService) {
          window.UniloopService.updateProductStatus(id, newStatus);
        }
        renderMyListings();
      });
    });

    // Change Photo on Listing Button
    document.querySelectorAll('.change-photo-listing-btn').forEach(btn => {
      btn.addEventListener('click', function() {
        const id = this.getAttribute('data-id');
        if (window.openChangePhotoModal) {
          window.openChangePhotoModal(id, function(newImgUrl) {
            renderMyListings();
          });
        }
      });
    });
  }

  // Render Wishlist
  function renderWishlist() {
    const myWishlistContainer = document.getElementById('myWishlistContainer');
    if (!myWishlistContainer) return;

    const wishlistIds = window.UniloopService ? window.UniloopService.getWishlist() : [];
    const all = window.UniloopService ? window.UniloopService.getProducts() : [];
    const items = all.filter(p => wishlistIds.includes(p.id));

    // Update tab count
    const wishTab = document.querySelector('.tab-btn[data-tab="wishlist"]');
    if (wishTab) wishTab.textContent = `Wishlist (${items.length})`;

    if (items.length > 0) {
      myWishlistContainer.innerHTML = items.map(item => `
        <div class="product-card">
          <div class="product-img-wrap">
            <img src="${item.image}" alt="${item.title}">
          </div>
          <div class="product-body">
            <div class="product-meta-row">
              <span>${item.category}</span>
              <span>·</span>
              <span>${item.condition}</span>
            </div>
            <h4 style="font-size: 15px; margin-bottom: 6px;">${item.title}</h4>
            <span style="font-size: 18px; font-weight: 700; color: var(--color-lime); margin-bottom: 12px; display: block;">₹${item.price}</span>
            <div style="display: flex; gap: 8px;">
              <a href="product.html?id=${item.id}" class="btn btn-secondary btn-sm" style="flex: 1; text-align: center;">View Item</a>
              <button class="btn btn-secondary btn-sm remove-wishlist-btn" data-id="${item.id}" style="color: var(--color-coral);" title="Remove">✕ Remove</button>
            </div>
          </div>
        </div>
      `).join('');

      document.querySelectorAll('.remove-wishlist-btn').forEach(btn => {
        btn.addEventListener('click', function() {
          const id = this.getAttribute('data-id');
          if (window.UniloopService) {
            window.UniloopService.toggleWishlist(id);
          }
          renderWishlist();
        });
      });
    } else {
      myWishlistContainer.innerHTML = `
        <div class="empty-state" style="margin: 20px auto; max-width: 400px; text-align: center; padding: 40px 20px; grid-column: 1 / -1;">
          <div style="font-size: 32px; margin-bottom: 8px;">❤️</div>
          <h3>Your wishlist is empty</h3>
          <p style="color: var(--color-text-muted); font-size: 13px; margin-bottom: 16px;">Save textbooks, scientific calculators, and gear you are eyeing.</p>
          <a href="marketplace.html" class="btn btn-primary btn-sm">Explore Marketplace</a>
        </div>
      `;
    }
  }

  // Edit Profile Modal
  const editBtn = document.getElementById('editProfileBtn');
  const editPhoneBtn = document.getElementById('editPhoneBtn');
  const modal = document.getElementById('editProfileModal');
  const cancelBtn = document.getElementById('cancelEditBtn');
  const editForm = document.getElementById('editProfileForm');

  function openEditModal() {
    const user = window.UniloopAuth.getUser();
    if (!user) {
      window.showUniloopToast('Please set your Student ID first using the setup form.');
      return;
    }
    document.getElementById('editName').value = user.name || '';
    if (document.getElementById('editRegId')) document.getElementById('editRegId').value = user.regNumber || '';
    if (document.getElementById('editCollege')) document.getElementById('editCollege').value = user.college || '';
    document.getElementById('editBranch').value = user.branch || '';
    document.getElementById('editYear').value = user.year || '';
    document.getElementById('editPhone').value = user.phone || '';
    document.getElementById('editBio').value = user.bio || '';
    modal.style.display = 'flex';
  }

  if (editBtn) editBtn.addEventListener('click', openEditModal);
  if (editPhoneBtn) editPhoneBtn.addEventListener('click', openEditModal);
  if (cancelBtn) cancelBtn.addEventListener('click', () => modal.style.display = 'none');

  if (editForm) {
    editForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const updated = {
        name: document.getElementById('editName').value.trim(),
        regNumber: document.getElementById('editRegId') ? document.getElementById('editRegId').value.trim().toUpperCase() : undefined,
        college: document.getElementById('editCollege') ? document.getElementById('editCollege').value.trim() : undefined,
        branch: document.getElementById('editBranch').value.trim(),
        year: document.getElementById('editYear').value.trim(),
        phone: document.getElementById('editPhone').value.trim(),
        bio: document.getElementById('editBio').value.trim()
      };

      // Strip undefined
      Object.keys(updated).forEach(k => updated[k] === undefined && delete updated[k]);

      window.UniloopAuth.updateUserProfile(updated);
      modal.style.display = 'none';
      renderUserProfile();
      window.UniloopAuth.initNavbar();
      window.showUniloopToast('Student profile and ID updated successfully! 🎉');
    });
  }

  // Logout Buttons on Profile Page
  const logoutProfileBtn = document.getElementById('logoutProfileBtn');
  if (logoutProfileBtn) {
    logoutProfileBtn.addEventListener('click', () => {
      window.UniloopAuth.confirmLogout();
      renderUserProfile();
    });
  }

  const logoutInSettingsBtn = document.getElementById('logoutInSettingsBtn');
  if (logoutInSettingsBtn) {
    logoutInSettingsBtn.addEventListener('click', () => {
      window.UniloopAuth.confirmLogout();
      renderUserProfile();
    });
  }

  // Listen to external auth changes
  window.addEventListener('uniloop:auth-changed', function(e) {
    renderUserProfile();
  });

  window.addEventListener('uniloop:photo-updated', function(e) {
    renderMyListings();
  });

  renderUserProfile();
});
