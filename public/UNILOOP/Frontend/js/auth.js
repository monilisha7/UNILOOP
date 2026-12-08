// UNILOOP — Student Registration, Login & Authentication Service
// Clean architecture prepared for backend API integration

(function () {
  'use strict';

  // Storage Keys (Secure Client-Side Session Simulation)
  const SESSION_KEY = 'uniloop_auth_session';
  const REGISTERED_USERS_KEY = 'uniloop_registered_users';

  // Default Verified Campus Student Profile (Demo Benchmark)
  const DEFAULT_DEMO_USER = {
    id: 'student-vaibhav',
    name: 'Vaibhav Dutta',
    email: 'vaibhav.bca24@campus.edu',
    regNumber: 'REG-2023-BCA-0458',
    college: 'Apex Institute of Technology — University Campus',
    branch: 'BCA (AI & Machine Learning)',
    year: '3rd Year · Semester 5',
    phone: '+91 98765 43210',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80',
    bio: 'AI & ML undergrad, tech setup enthusiast. Big fan of circular campus reuse—let’s not let great books and gear collect dust in hostel drawers!',
    reputationScore: 98,
    verifiedStudent: true,
    joinDate: 'October 2024',
    stats: {
      activeListings: 2,
      itemsLooped: 5,
      itemsBought: 4,
      moneySaved: 4850
    }
  };

  // Helper to mask Student Registration ID for privacy (e.g. REG-***0458)
  function maskRegId(regId) {
    if (!regId) return 'REG-***0000';
    if (regId.length <= 6) return regId;
    const prefix = regId.slice(0, 4);
    const suffix = regId.slice(-4);
    return `${prefix}***${suffix}`;
  }

  // Helper to check if an email belongs to an accredited college domain (.edu or .ac.*)
  function isCollegeEmail(email) {
    if (!email) return false;
    const lower = email.toLowerCase().trim();
    return lower.endsWith('.edu') || lower.includes('.edu.') || lower.includes('.ac.') || lower.endsWith('.ac.in');
  }

  // ==========================================
  // BACKEND INTEGRATION HOOKS (For Teammate)
  // ==========================================
  const UniloopAPI = {
    /**
     * Authenticate student with backend
     * BACKEND INTEGRATION NOTE:
     * In production, replace simulation below with:
     * return fetch('/api/auth/login', {
     *   method: 'POST',
     *   headers: { 'Content-Type': 'application/json' },
     *   body: JSON.stringify(credentials)
     * }).then(res => res.json());
     */
    async apiLogin(credentials) {
      // Simulate network latency (250ms)
      await new Promise(resolve => setTimeout(resolve, 250));

      const { identifier, password } = credentials;
      const cleanIdent = identifier ? identifier.trim().toLowerCase() : '';

      // Check registered users in storage
      const registeredList = UniloopAuth.getRegisteredUsers();
      const matched = registeredList.find(u => 
        (u.email && u.email.toLowerCase() === cleanIdent) ||
        (u.regNumber && u.regNumber.toLowerCase() === cleanIdent)
      );

      // Benchmark default student check
      const isDefault = cleanIdent === 'vaibhav.bca24@campus.edu' || 
                        cleanIdent === 'reg-2023-bca-0458' ||
                        cleanIdent === 'vaibhav';

      if (isDefault) {
        return {
          success: true,
          token: 'demo-jwt-token-' + Date.now(),
          user: DEFAULT_DEMO_USER
        };
      }

      if (matched) {
        return {
          success: true,
          token: 'demo-jwt-token-' + Date.now(),
          user: matched
        };
      }

      // Allow any plausible student identifier during demo presentation
      if (cleanIdent.length >= 3 && password && password.length >= 4) {
        const generatedUser = {
          id: 'user-' + Date.now(),
          name: cleanIdent.split('@')[0].replace(/[._-]/g, ' ').toUpperCase(),
          email: cleanIdent.includes('@') ? cleanIdent : `${cleanIdent}@college.edu`,
          regNumber: cleanIdent.startsWith('reg') ? cleanIdent.toUpperCase() : 'REG-2024-' + Math.floor(1000 + Math.random() * 9000),
          college: 'University Campus',
          branch: 'Engineering & Computing',
          year: '2nd Year',
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
          bio: 'Campus student reusing textbooks, calculators, and essentials on UNILOOP.',
          reputationScore: 92,
          verifiedStudent: isCollegeEmail(cleanIdent),
          joinDate: 'Today',
          stats: { activeListings: 0, itemsLooped: 0, itemsBought: 0, moneySaved: 0 }
        };
        return {
          success: true,
          token: 'demo-jwt-token-' + Date.now(),
          user: generatedUser
        };
      }

      return {
        success: false,
        message: 'Invalid student credentials. Try the quick fill demo buttons or register a new account.'
      };
    },

    /**
     * Register student with backend
     * BACKEND INTEGRATION NOTE:
     * In production, replace with:
     * return fetch('/api/auth/register', {
     *   method: 'POST',
     *   headers: { 'Content-Type': 'application/json' },
     *   body: JSON.stringify(studentData)
     * }).then(res => res.json());
     */
    async apiRegister(studentData) {
      // Simulate network latency (300ms)
      await new Promise(resolve => setTimeout(resolve, 300));

      // Sanitize student data (NEVER keep raw password in persistent storage)
      const isEdu = isCollegeEmail(studentData.email);
      const newUser = {
        id: 'student-' + Date.now(),
        name: studentData.fullName.trim(),
        email: studentData.email.trim(),
        regNumber: studentData.regNumber.trim().toUpperCase(),
        college: studentData.college.trim(),
        branch: studentData.branch.trim(),
        year: studentData.year,
        phone: studentData.phone ? studentData.phone.trim() : '',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
        bio: `Student at ${studentData.college}. Part of the UNILOOP campus circular reuse community.`,
        reputationScore: isEdu ? 95 : 85,
        verifiedStudent: isEdu, // Automatic verified status if .edu or .ac.*
        joinDate: 'Just now',
        stats: {
          activeListings: 0,
          itemsLooped: 0,
          itemsBought: 0,
          moneySaved: 0
        }
      };

      // Store in demo registered list
      const registered = UniloopAuth.getRegisteredUsers();
      registered.push(newUser);
      try {
        localStorage.setItem(REGISTERED_USERS_KEY, JSON.stringify(registered));
      } catch (e) {
        console.warn('LocalStorage error:', e);
      }

      return {
        success: true,
        token: 'demo-jwt-token-' + Date.now(),
        user: newUser
      };
    },

    /**
     * Request Password Reset
     * BACKEND INTEGRATION NOTE:
     * In production: fetch('/api/auth/forgot-password', { method: 'POST', body: JSON.stringify({ email }) })
     */
    async apiForgotPassword(email) {
      await new Promise(resolve => setTimeout(resolve, 200));
      return {
        success: true,
        message: `In production, password reset instructions and a secure magic link will be dispatched to ${email}.`
      };
    }
  };

  // ==========================================
  // CLIENT-SIDE AUTH SERVICE (UniloopAuth)
  // ==========================================
  const UniloopAuth = {
    // Check if user is logged in
    isLoggedIn() {
      const session = this.getSession();
      return !!(session && session.user);
    },

    // Retrieve active user session
    getSession() {
      try {
        const raw = localStorage.getItem(SESSION_KEY);
        if (!raw) return null;
        return JSON.parse(raw);
      } catch (e) {
        return null;
      }
    },

    // Get active user or fallback demo user
    getUser() {
      const session = this.getSession();
      return session ? session.user : null;
    },

    // Get all simulated registered accounts
    getRegisteredUsers() {
      try {
        const raw = localStorage.getItem(REGISTERED_USERS_KEY);
        return raw ? JSON.parse(raw) : [];
      } catch (e) {
        return [];
      }
    },

    // Save session (without raw password)
    setSession(user, token = 'demo-token') {
      try {
        const sessionPayload = {
          token,
          user,
          loginTime: new Date().toISOString()
        };
        localStorage.setItem(SESSION_KEY, JSON.stringify(sessionPayload));
        window.dispatchEvent(new CustomEvent('uniloop:auth-changed', { detail: { user } }));
      } catch (e) {
        console.warn('Failed to set session in storage:', e);
      }
    },

    // Update active user profile
    updateUserProfile(partial) {
      const user = this.getUser();
      if (!user) return false;
      const updated = { ...user, ...partial };
      this.setSession(updated);
      return updated;
    },

    // Login workflow
    async login(identifier, password, remember = false) {
      const res = await UniloopAPI.apiLogin({ identifier, password, remember });
      if (res.success) {
        this.setSession(res.user, res.token);
      }
      return res;
    },

    // Sign-up workflow
    async signup(studentData) {
      const res = await UniloopAPI.apiRegister(studentData);
      if (res.success) {
        this.setSession(res.user, res.token);
      }
      return res;
    },

    // Logout workflow
    logout() {
      try {
        localStorage.removeItem(SESSION_KEY);
      } catch (e) {
        console.warn('Failed to clear session:', e);
      }
      window.dispatchEvent(new CustomEvent('uniloop:auth-changed', { detail: { user: null } }));
      this.initNavbar();
      this.showToast('You have been logged out of UNILOOP.');
      setTimeout(() => {
        // If on profile page, redirect to login
        if (window.location.pathname.endsWith('profile.html')) {
          window.location.href = 'login.html';
        }
      }, 700);
    },

    // Show toast message (replaces window.alert)
    showToast(msg) {
      let toast = document.getElementById('uniloopToastNotice');
      if (!toast) {
        toast = document.createElement('div');
        toast.id = 'uniloopToastNotice';
        toast.className = 'uniloop-toast';
        document.body.appendChild(toast);
      }
      toast.innerHTML = `<span>✓</span><span>${msg}</span>`;
      toast.classList.add('show');
      setTimeout(() => {
        toast.classList.remove('show');
      }, 3500);
    },

    // Password strength evaluator
    calculatePasswordStrength(password) {
      if (!password || password.length === 0) return { score: 0, text: '', class: '' };
      let score = 0;
      if (password.length >= 6) score += 1;
      if (password.length >= 8) score += 1;
      if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1;
      if (/[0-9]/.test(password)) score += 1;
      if (/[^A-Za-z0-9]/.test(password)) score += 1;

      if (score <= 2) {
        return { score: 1, text: 'Weak', class: 'strength-weak' };
      } else if (score <= 4) {
        return { score: 2, text: 'Medium', class: 'strength-medium' };
      } else {
        return { score: 3, text: 'Strong', class: 'strength-strong' };
      }
    },

    // Global Navbar Sync (Updates Logged In vs Logged Out state across all pages)
    initNavbar() {
      const user = this.getUser();
      const navActions = document.querySelector('.nav-actions');
      const mobileDrawer = document.getElementById('mobileDrawer');

      if (!navActions) return;

      if (user) {
        // LOGGED IN STATE
        const initials = user.name
          .split(' ')
          .map(n => n[0])
          .slice(0, 2)
          .join('')
          .toUpperCase() || 'ST';

        navActions.innerHTML = `
          <div class="nav-auth-group">
            <a href="profile.html" class="user-profile-btn" title="View Student Profile" style="display: flex; align-items: center; gap: 8px; text-decoration: none; padding: 4px 12px 4px 6px; background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.15); border-radius: 100px;">
              <div class="avatar-sm" style="width: 24px; height: 24px; border-radius: 50%; background: linear-gradient(135deg, #2563EB, #7C3AED); display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 700; color: #fff;">
                ${initials}
              </div>
              <span style="font-size: 13px; font-weight: 600; color: #fff;">${user.name.split(' ')[0]}</span>
            </a>
            <button id="navLogoutBtn" class="nav-logout-btn" title="Log Out">
              Log Out
            </button>
            <button class="mobile-menu-btn" id="mobileMenuBtn" aria-label="Toggle navigation">
              <span></span><span></span><span></span>
            </button>
          </div>
        `;

        // Update mobile drawer
        if (mobileDrawer) {
          const authRow = mobileDrawer.querySelector('.drawer-auth-row');
          if (authRow) authRow.remove();

          const newAuthRow = document.createElement('div');
          newAuthRow.className = 'drawer-auth-row';
          newAuthRow.style.padding = '12px 0 6px';
          newAuthRow.style.borderTop = '1px solid rgba(255,255,255,0.1)';
          newAuthRow.style.display = 'flex';
          newAuthRow.style.flexDirection = 'column';
          newAuthRow.style.gap = '8px';
          newAuthRow.innerHTML = `
            <a href="profile.html" class="mobile-link" style="color: var(--color-lime); font-weight: 700;">
              👤 My Profile (${user.name.split(' ')[0]})
            </a>
            <button id="mobileLogoutBtn" class="nav-logout-btn" style="text-align: center; width: 100%; padding: 8px;">
              Log Out
            </button>
          `;
          mobileDrawer.appendChild(newAuthRow);
        }

        // Attach logout event
        const navLogoutBtn = document.getElementById('navLogoutBtn');
        if (navLogoutBtn) {
          navLogoutBtn.addEventListener('click', () => this.confirmLogout());
        }
        const mobileLogoutBtn = document.getElementById('mobileLogoutBtn');
        if (mobileLogoutBtn) {
          mobileLogoutBtn.addEventListener('click', () => this.confirmLogout());
        }
      } else {
        // LOGGED OUT STATE
        navActions.innerHTML = `
          <div class="nav-auth-group">
            <a href="login.html" class="nav-login-btn">Log In</a>
            <a href="signup.html" class="nav-signup-btn">Sign Up</a>
            <button class="mobile-menu-btn" id="mobileMenuBtn" aria-label="Toggle navigation">
              <span></span><span></span><span></span>
            </button>
          </div>
        `;

        if (mobileDrawer) {
          const authRow = mobileDrawer.querySelector('.drawer-auth-row');
          if (authRow) authRow.remove();

          const newAuthRow = document.createElement('div');
          newAuthRow.className = 'drawer-auth-row';
          newAuthRow.style.padding = '14px 0 6px';
          newAuthRow.style.borderTop = '1px solid rgba(255,255,255,0.1)';
          newAuthRow.style.display = 'grid';
          newAuthRow.style.gridTemplateColumns = '1fr 1fr';
          newAuthRow.style.gap = '8px';
          newAuthRow.innerHTML = `
            <a href="login.html" class="nav-login-btn" style="text-align: center; padding: 10px;">Log In</a>
            <a href="signup.html" class="nav-signup-btn" style="text-align: center; padding: 10px;">Sign Up</a>
          `;
          mobileDrawer.appendChild(newAuthRow);
        }
      }

      // Re-bind mobile menu toggle
      const mobileBtn = document.getElementById('mobileMenuBtn');
      if (mobileBtn && mobileDrawer) {
        mobileBtn.addEventListener('click', () => {
          mobileDrawer.classList.toggle('open');
        });
      }
    },

    // Confirm logout dialog (No window.alert)
    confirmLogout() {
      let modal = document.getElementById('uniloopLogoutModal');
      if (!modal) {
        modal = document.createElement('div');
        modal.id = 'uniloopLogoutModal';
        modal.className = 'auth-modal-backdrop';
        modal.innerHTML = `
          <div class="auth-modal-card" style="text-align: center;">
            <div style="width: 48px; height: 48px; border-radius: 50%; background: rgba(251, 113, 133, 0.15); border: 1px solid rgba(251, 113, 133, 0.3); color: var(--color-coral); display: flex; align-items: center; justify-content: center; font-size: 20px; margin: 0 auto 16px;">
              🚪
            </div>
            <h3 style="font-size: 18px; font-weight: 700; color: #fff; margin-bottom: 8px;">Log Out of UNILOOP?</h3>
            <p style="font-size: 13px; color: var(--color-text-muted); line-height: 1.5; margin-bottom: 24px;">
              You will need to sign in again to post listings, propose exchanges, or chat with campus peers.
            </p>
            <div style="display: flex; gap: 10px; justify-content: center;">
              <button id="cancelLogoutBtn" style="padding: 10px 18px; border-radius: var(--radius-md); background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.15); color: #fff; font-size: 13px; font-weight: 600; cursor: pointer;">
                Cancel
              </button>
              <button id="confirmLogoutBtn" style="padding: 10px 20px; border-radius: var(--radius-md); background: var(--color-coral); border: none; color: #000; font-size: 13px; font-weight: 700; cursor: pointer;">
                Yes, Log Out
              </button>
            </div>
          </div>
        `;
        document.body.appendChild(modal);

        modal.querySelector('#cancelLogoutBtn').addEventListener('click', () => {
          modal.classList.remove('open');
        });
        modal.querySelector('#confirmLogoutBtn').addEventListener('click', () => {
          modal.classList.remove('open');
          this.logout();
        });
      }
      modal.classList.add('open');
    },

    // Gate check for actions requiring authentication
    requireAuth(actionCallback, actionName = 'continue') {
      if (this.isLoggedIn()) {
        actionCallback();
        return;
      }

      let modal = document.getElementById('uniloopAuthGateModal');
      if (!modal) {
        modal = document.createElement('div');
        modal.id = 'uniloopAuthGateModal';
        modal.className = 'auth-modal-backdrop';
        modal.innerHTML = `
          <div class="auth-modal-card">
            <button class="auth-modal-close" id="closeGateBtn">&times;</button>
            <div style="display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; background: rgba(37,99,235,0.2); border: 1px solid rgba(37,99,235,0.35); border-radius: 6px; color: #93C5FD; font-size: 11px; font-weight: 700; margin-bottom: 12px;">
              🔒 Student Authentication Required
            </div>
            <h3 style="font-size: 20px; font-weight: 800; color: #fff; margin-bottom: 8px;">
              Join your campus loop
            </h3>
            <p style="font-size: 13px; color: var(--color-text-muted); line-height: 1.5; margin-bottom: 20px;" id="gateModalDesc">
              Sign in with your student credentials or register to ${actionName}.
            </p>
            <div style="display: flex; flex-direction: column; gap: 10px;">
              <a href="login.html" class="auth-submit-btn" style="text-decoration: none; text-align: center; justify-content: center;">
                Log In to UNILOOP
              </a>
              <a href="signup.html" style="text-align: center; font-size: 13px; color: var(--color-cyan); font-weight: 600; text-decoration: underline; padding: 8px;">
                New student? Create an account
              </a>
              <button id="quickDemoGuestBtn" style="margin-top: 8px; padding: 10px; background: rgba(163,230,53,0.12); border: 1px dashed rgba(163,230,53,0.35); color: var(--color-lime); border-radius: var(--radius-md); font-size: 12px; font-weight: 700; cursor: pointer;">
                ⚡ One-Click Demo Login as Vaibhav Dutta
              </button>
            </div>
          </div>
        `;
        document.body.appendChild(modal);

        modal.querySelector('#closeGateBtn').addEventListener('click', () => {
          modal.classList.remove('open');
        });

        modal.querySelector('#quickDemoGuestBtn').addEventListener('click', () => {
          modal.classList.remove('open');
          this.setSession(DEFAULT_DEMO_USER);
          this.showToast('Logged in as Vaibhav Dutta (Demo Student)! 🎉');
          this.initNavbar();
          if (actionCallback) actionCallback();
        });
      }

      const desc = modal.querySelector('#gateModalDesc');
      if (desc) desc.textContent = `Sign in with your student credentials or register to ${actionName}.`;
      modal.classList.add('open');
    }
  };

  // Expose globally
  window.UniloopAuth = UniloopAuth;
  window.UniloopAPI = UniloopAPI;
  window.maskRegId = maskRegId;
  window.isCollegeEmail = isCollegeEmail;

  // Initialize navbar on page load
  document.addEventListener('DOMContentLoaded', function () {
    UniloopAuth.initNavbar();
  });
})();
