# 🪙 Zerodha-Style Trading Dashboard (React)

A modern, responsive trading dashboard built with **React**, inspired by **Zerodha Kite**.  
This project represents the **post-login interface** of a trading app — where users can view their market dashboard, orders, portfolio, bids, funds, and account settings — in a clean, professional UI.

---

##  Features

- Dashboard with NIFTY & BANK NIFTY updates  
- Sidebar watchlist with stock prices and changes  
- Portfolio summary showing invested value and P&L  
- Orders and Bids pages with IPO/PO listings  
- Funds page showing equity and commodity balances  
- Settings page for user profile and preferences  
- Smooth page animations  
- Clean, responsive design using React Bootstrap 

---

##  Tech Stack

The project is built using the following technologies:

- React  
- React Bootstrap  
- Framer Motion  
- React Icons  
- React Router DOM  
- ESLint  

---

## Folder Structure
src/
│
├── components/             # Reusable UI building blocks
│   ├── Sidebar.jsx          # Watchlist & stock navigation
│   ├── Topbar.jsx           # Main navigation bar + user menu
│   ├── PortfolioSummary.jsx # Portfolio value, invested, P&L
│   ├── ChartSection.jsx     # Market chart area
│   ├── Watchlist.jsx        # List of stocks with price & change
│   ├── StockRow.jsx         # Individual stock row component (used in Watchlist)
│   ├── OrderModal.jsx       # Modal for creating / viewing orders
│   └── AccountOverview.jsx  # Dashboard overview for user account (funds, stats, etc.)

│
├──  pages/                  # All major app pages
│   ├── Dashboard.jsx        # Overview of charts and positions
│   ├── Orders.jsx           # User’s executed & pending orders
│   ├── Portfolio.jsx        # Holdings and P&L overview
│   ├── Bids.jsx             # IPO/PO listings and apply buttons
│   ├── Funds.jsx            # Equity & Commodity funds section
│   └── Settings.jsx         # User profile and preferences
│
├──  data/                   # Local mock data sources
│   ├── watchlistData.js     # Watchlist stock data
│   ├── portfolioData.js     # Portfolio holdings
│   ├── bidsData.js          # IPO/PO information
│   └── ordersData.js        # Orders and trades
│
├── App.jsx                  # Main app layout with routing
└── index.js                 # Entry point

##  Installation & Setup

1. **Clone this repository**
   ```bash
   git clone https://github.com/shrutisinha74168/zerodha-dashboard/

## Install all dependencies
npm install

## Start the development server
npm start

## Open your browser and visit
http://localhost:3000

