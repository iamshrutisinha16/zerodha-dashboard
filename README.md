# 🪙 Zerodha-Style Trading Dashboard (React)

A modern, responsive trading dashboard built with **React**, inspired by **Zerodha Kite**.  
This project represents the **post-login interface** of a trading app — where users can view their market dashboard, orders, portfolio, bids, funds, and account settings — in a clean, professional UI.

---

## 🚀 Features

- 🔐 **Post-login Dashboard** — simulates a trading app after login  
- 📊 **Market Overview** — live-style NIFTY & BANK NIFTY display  
- 📈 **Portfolio Summary** — shows total value, invested amount, and P&L  
- 💼 **Orders & Bids Pages** — list and manage IPO/PO applications  
- 💸 **Funds Page** — details of equity and commodity margins, available balance, and collateral  
- 👁️ **Sidebar Watchlist** — real-time stock watch with prices & change  
- ⚙️ **Settings Page** — update name, email, and account preferences  
- 🧭 **Topbar Navigation** — Dashboard, Orders, Portfolio, Bids, Funds, and Settings tabs with active orange hover  
- 🪪 **User Dropdown Menu** — Privacy mode, Console, Coin, Support, Invite Friends, Logout options  
- ✨ **Animations** — smooth transitions using Framer Motion  
- 💻 **Fully Responsive UI** — clean, light design using React-Bootstrap  

---

## 🛠️ Tech Stack

- **React 18+**
- **React Bootstrap**
- **Framer Motion**
- **React Icons**
- **React Router DOM**
- **ESLint**

---

## 📂 Folder Structure
src/
│
├── 📁 components/           # Reusable UI building blocks
│   ├── Sidebar.jsx          # Watchlist & stock navigation
│   ├── Topbar.jsx           # Main navigation bar + user menu
│   ├── PortfolioSummary.jsx # Portfolio value, invested, P&L
│   ├── ChartSection.jsx     # Market chart area
│   └── Watchlist.jsx        # List of stocks with price & change
│
├── 📁 pages/                # All major app pages
│   ├── Dashboard.jsx        # Overview of charts and positions
│   ├── Orders.jsx           # User’s executed & pending orders
│   ├── Portfolio.jsx        # Holdings and P&L overview
│   ├── Bids.jsx             # IPO/PO listings and apply buttons
│   ├── Funds.jsx            # Equity & Commodity funds section
│   └── Settings.jsx         # User profile and preferences
│
├── 📁 data/                 # Local mock data sources
│   ├── watchlistData.js     # Watchlist stock data
│   ├── portfolioData.js     # Portfolio holdings
│   ├── bidsData.js          # IPO/PO information
│   └── ordersData.js        # Orders and trades
│
├── App.jsx                  # Main app layout with routing
└── index.js                 # Entry point

## ⚙️ Installation & Setup

1. **Clone this repository**
   ```bash
   git clone https://github.com/your-username/zerodha-dashboard.git

## Install all dependencies
npm install

## Start the development server
npm start

## Open your browser and visit
http://localhost:3000

