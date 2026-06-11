# Setup Instructions

## Quick Start

### 1. Install Dependencies
```bash
cd week9_ex05_vuejs_cooking_checkout
npm install
```

If you encounter issues with npm, you can also try:
```bash
npm install --no-audit --no-fund
```

### 2. Start Development Server
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### 3. Build for Production
```bash
npm run build
```

## Preparing for Submission

### Step 1: Add to Git
```bash
git add .
git commit -m "Add week9 ex05 cooking checkout"
```

### Step 2: Create Branch
```bash
git checkout -b week9-vuejs-ex-05
```

### Step 3: Push to GitHub
```bash
git push origin week9-vuejs-ex-05
```

### Step 4: Create ZIP for Google Classroom
1. Delete the `node_modules` folder:
   ```bash
   rm -r node_modules
   ```

2. Compress the folder as `week9_ex05_vuejs_cooking_checkout.zip`

3. Upload the ZIP to Google Classroom along with your GitHub branch link:
   ```
   https://github.com/your-username/LCA-VueJS-Exercises/tree/week9-vuejs-ex-05
   ```

## Features Implemented

✅ Browse cooking classes with details
✅ Add courses to shopping cart
✅ Adjust quantities and remove items
✅ Live price calculations with 8% tax
✅ Responsive design (desktop, tablet, mobile)
✅ Cart persistence with localStorage
✅ Sold-out course handling
✅ Clean, professional UI
✅ Comprehensive component structure

## Project Files

- `src/App.vue` - Main application with state management
- `src/components/CourseCard.vue` - Individual course display
- `src/components/CartPanel.vue` - Cart container
- `src/components/CartItem.vue` - Cart item with controls
- `src/components/PriceSummary.vue` - Order totals
- `README.md` - Full project documentation
