# Cooking Masterclass - Checkout Prototype

A Vue.js shopping cart prototype that allows users to browse cooking classes, add items to a cart, adjust quantities, and view a live price summary with tax calculations.

## Features

- 🛒 **Browse Courses** - View all available cooking classes with detailed information
- ➕ **Add to Cart** - Add courses to your shopping cart with a single click
- 📝 **Adjust Quantities** - Modify item quantities directly in the cart
- 💰 **Live Price Updates** - Automatic recalculation of totals as you shop
- 🏷️ **Tax Calculation** - Includes 8% sales tax in the final total
- 🚫 **Sold Out Status** - Clearly indicates unavailable courses and prevents adding them
- 💾 **Cart Persistence** - Your cart is saved to browser storage and restored on page refresh
- 📱 **Responsive Design** - Clean, organized layout that works on all devices
- 🎨 **Modern UI** - Professional e-commerce interface inspired by industry standards

## Project Structure

```
week9_ex05_vuejs_cooking_checkout/
├── src/
│   ├── components/
│   │   ├── CourseCard.vue      # Individual course display with add to cart
│   │   ├── CartPanel.vue       # Cart items container
│   │   ├── CartItem.vue        # Individual cart item with quantity controls
│   │   └── PriceSummary.vue    # Order summary with totals and tax
│   ├── App.vue                  # Main application component
│   └── main.js                  # Vue app entry point
├── index.html                   # HTML template
├── vite.config.js               # Vite configuration
├── package.json                 # Project dependencies
└── README.md                    # This file
```

## Technology Stack

- **Vue.js 3** - Progressive JavaScript framework
- **Vite** - Next-generation frontend build tool
- **JavaScript** - Core application logic
- **CSS** - Modern styling with flexbox and grid

## Installation

### Prerequisites

- Node.js (version 14 or higher)
- npm (comes with Node.js)

### Setup Steps

1. **Navigate to the project folder:**
   ```bash
   cd week9_ex05_vuejs_cooking_checkout
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   The app will be available at `http://localhost:5173` (or another port shown in the terminal)

## Available Scripts

```bash
# Start development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview
```

## How to Use

1. **Browse Courses** - View available cooking classes on the left side of the page
2. **Add to Cart** - Click "Add to Cart" button on any available course
3. **Adjust Quantities** - Use the +/− buttons in the cart to change quantities
4. **Remove Items** - Click the trash icon to remove an item from the cart
5. **View Totals** - See the subtotal, tax, and grand total in the right panel
6. **Clear Cart** - Click the × button in the cart header to clear all items at once

## Key Components

### CourseCard.vue
Displays individual courses with:
- Course title and chef name
- Skill level badge
- Course description
- Price
- Add to cart button (disabled for sold-out courses)
- Visual indicator when course is in cart

### CartPanel.vue
Shows shopping cart with:
- List of selected items
- Empty state message when cart is empty
- Clear cart button
- Scrollable item list

### CartItem.vue
Individual cart item with:
- Course information
- Line total price
- Quantity control buttons (+/−)
- Remove button
- Direct quantity input

### PriceSummary.vue
Order summary showing:
- Subtotal
- Tax calculation (8%)
- Grand total
- Checkout button

## State Management

The app uses Vue 3 Composition API with:
- **Reactive state** for courses and cart items
- **Computed properties** for formatting prices and calculating totals
- **localStorage** for cart persistence across sessions
- **Event emitters** for parent-child component communication

## Features in Detail

### Cart Persistence
Your cart is automatically saved to the browser's localStorage and restored when you revisit the page.

### Responsive Design
- **Desktop (1024px+):** Two-column layout with sticky cart panel
- **Tablet (768px-1023px):** Stacked layout with grid-based cart summary
- **Mobile (480px-767px):** Single column with optimized spacing
- **Small Mobile (<480px):** Fully responsive single-column layout

### Price Calculations
- **Subtotal:** Sum of all line totals (price × quantity)
- **Tax:** Subtotal × 8% tax rate
- **Total:** Subtotal + Tax

## Course Catalog

The app includes 5 sample courses:

1. **Plant-Based Comfort Food** - Beginner, $59
2. **Sushi Rolling Techniques** - Intermediate, $79 (Sold Out)
3. **Italian Pasta Essentials** - Beginner, $49
4. **Artisan Baking Basics** - Intermediate, $69
5. **Modern Plating Workshop** - Advanced, $99

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Stretch Goals Implemented

- ✅ Clear Cart button with confirmation
- ✅ Empty cart state with helpful message
- ✅ Smooth transitions and hover effects

## Future Enhancements

- Discount/coupon code input
- More detailed course information modal
- Favorite/wishlist functionality
- Multiple payment options
- Order review screen
- User authentication
- Backend integration

## Notes for Developers

- The app uses only Vue 3 core features and CSS
- No external UI libraries or styling frameworks
- LocalStorage keys: `cookingCartItems` stores cart state
- All prices use USD currency formatting
- Tax rate is configurable via the `TAX_RATE` constant in `App.vue`

## License

This project is part of the Learning Careers Academy JavaScript exercises.

---

**Created for:** Cooking Masterclass
**Exercise:** Week 9, Exercise 05
**Date:** 2025
