# UNILOOP — Campus Reuse & Student Marketplace

> **"Your campus. Your people. Your loop."**
> AI-powered student marketplace and campus circular reuse platform for college students.

---

## 📁 1. Project Folder Structure

```text
UNILOOP/
├── .vscode/
│   └── settings.json           # Live Server automatic root & port config
├── README.md                   # Full presentation & setup guide
└── Frontend/
    ├── .vscode/
    │   └── settings.json       # Live Server configuration for Frontend root
    │
    ├── index.html              # Homepage with animated hero, category grid & loop flow
    ├── marketplace.html        # Discovery page with search, filters & cards
    ├── product.html            # Detailed specifications, seller profile & safe meetup
    ├── create-listing.html     # Sell item with AI Price Check simulator
    ├── profile.html            # Student profile, reputation, listings & wishlist
    ├── login.html              # Student login with Reg ID & email credentials
    ├── signup.html             # Student registration with course, year & domain check
    ├── chat.html               # LoopChat peer-to-peer campus messaging
    ├── wanted.html             # Campus demand & request board
    ├── exchange.html           # Item-for-item swaps & barter
    │
    ├── css/
    │   ├── global.css          # Design system, CSS variables & reset
    │   ├── animations.css      # Keyframes, glows & micro-interactions
    │   ├── auth.css            # Registration, login & modal styling
    │   ├── home.css            # Hero, categories & circular flow styles
    │   ├── marketplace.css     # Search, filter tabs & product cards
    │   ├── product.css         # Gallery, safe zone & specs
    │   ├── listing.css         # Form controls & AI simulator panel
    │   ├── profile.css         # Avatar, reputation & tabs
    │   ├── chat.css            # Messaging window & chat bubbles
    │   ├── wanted.css          # Request cards & urgency tags
    │   └── exchange.css        # Product-for-product swap cards
    │
    └── js/
        ├── global.js           # Shared data store & service layer
        ├── animations.js       # Scroll reveal observers
        ├── auth.js             # Student auth, session, verification & navbar sync
        ├── home.js             # Staggered headline animation
        ├── marketplace.js      # Search, filter & sorting logic
        ├── product.js          # Dynamic parameter handling & gallery
        ├── listing.js          # Image upload preview & price math
        ├── profile.js          # Tab switching & storage integration
        ├── chat.js             # Simulated local peer messaging
        ├── wanted.js           # Demand board modal & submission
        └── exchange.js         # Swap proposal flow
```

---

## 🚀 2. How to Run in Visual Studio Code

1. Download or extract the `UNILOOP-Frontend.zip` folder.
2. Open **Visual Studio Code**.
3. Go to **File -> Open Folder...** and select either the unzipped root or `UNILOOP/Frontend`.
4. If not already installed, install the **Live Server** extension (by Ritwick Dey) from the VS Code Extensions Marketplace (`Ctrl+Shift+X` or `Cmd+Shift+X`).
5. Right-click on `index.html` (or `login.html`) and choose **"Open with Live Server"**.
6. The website will launch automatically in your browser at `http://127.0.0.1:5500/index.html`.
7. Navigate through all pages using the top navbar. Everything runs out of the box with **zero npm install or build step required!**

---

## 🎓 3. Presentation Guide for College Faculty

- **Category Placement**: Notice that **Calculators** are correctly categorized under **"Stationery & Academic"**, demonstrating realistic academic taxonomy.
- **Dual Synchronized Search**: Try searching for `calculator` in either the navbar search or the hero search—both inputs stay synchronized in real time.
- **Student Authentication**: Show faculty `signup.html` and `login.html` with real-time field validation, password strength meter, student registration ID verification, and `.edu`/`.ac.*` college domain detection.
- **AI Price Check**: On `create-listing.html`, show faculty how altering the original price, product condition, and semester usage dynamically computes a fair resale band.
- **Circular Economy Loop**: Highlight the **Buy -> Use -> Sell -> Loop** philosophy that addresses college wastage between graduating seniors and incoming juniors.
- **Safety**: Emphasize designated campus safe trade zones (e.g., Central Library Foyer) to ensure student security.

---

## 🔌 4. Backend Integration Guide (For Teammate)

All frontend data operations are cleanly abstracted:
- In `js/auth.js`: `window.UniloopAPI.apiLogin`, `window.UniloopAPI.apiRegister`, and `window.UniloopAPI.apiForgotPassword` are ready to plug into your teammate's REST or Firebase endpoints.
- In `js/global.js`: `window.UniloopService` handles products, categories, safe zones, and wishlist storage.
- LoopChat in `js/chat.js` can be hooked to Socket.io or Firestore real-time listeners.
