# 🛍️ ShopHub - E-Commerce Frontend

A professional, responsive e-commerce frontend built with vanilla HTML, CSS, and JavaScript. Features a modern Amazon-style interface with full shopping cart functionality, product filtering, search, and dark mode.

## ✨ Features

### Core Features
- **Product Listing**: Grid layout displaying 12 products with images, names, prices, ratings, and descriptions
- **Product Details Modal**: Click any product to view full details with larger image and complete description
- **Shopping Cart**: 
  - Add/remove items
  - Adjust quantities with +/- buttons
  - Real-time total price calculation
  - Persistent storage using localStorage
- **Search Functionality**: Search products by name or category
- **Advanced Filters**:
  - Filter by category (Electronics, Sports, Accessories)
  - Filter by price range (min/max)
  - Filter by rating (1-5 stars)
  - Clear all filters option

### Bonus Features Implemented
- ✅ **localStorage Persistence**: Cart data persists across page reloads
- ✅ **Product Sorting**: Sort by price (low→high, high→low), rating, and name
- ✅ **Dark/Light Mode Toggle**: Smooth theme switching with localStorage persistence
- ✅ **Product Ratings & Reviews**: Display star ratings and review counts
- ✅ **Responsive Hamburger Menu**: Mobile-friendly navigation
- ✅ **Checkout Page**: Summary of cart items with order placement
- ✅ **Toast Notifications**: User feedback for actions
- ✅ **Smooth Animations**: Hover effects, transitions, and modal animations

## 🎨 Design Highlights

- **Clean, Modern UI**: Professional Amazon-inspired design
- **Fully Responsive**: Optimized for desktop, tablet, and mobile devices
- **Smooth Transitions**: Hover effects on products and buttons
- **Accessible**: Clear visual hierarchy and intuitive navigation
- **Cross-browser Compatible**: Works on Chrome, Firefox, Edge, and Safari

## 📁 Project Structure

```
ecommerce-frontend/
│
├── index.html          # Main HTML structure
├── style.css           # Complete styling with responsive design
├── script.js           # All JavaScript functionality
├── README.md           # Project documentation
└── assets/
    └── images/         # Product images (using Unsplash CDN)
```

## 🚀 How to Run

### Method 1: Direct File Opening
1. Download or clone the project folder
2. Navigate to the `ecommerce-frontend` folder
3. Double-click `index.html` to open in your default browser

### Method 2: Using VS Code Live Server
1. Open the `ecommerce-frontend` folder in VS Code
2. Install the "Live Server" extension if not already installed
3. Right-click on `index.html` and select "Open with Live Server"
4. The app will open at `http://localhost:5500` (or similar)

### Method 3: Using Python HTTP Server
```bash
cd ecommerce-frontend
python -m http.server 8000
```
Then open `http://localhost:8000` in your browser

## 🎯 Usage Guide

### Browsing Products
- Scroll through the product grid on the homepage
- Click on any product card to view detailed information
- Use the search bar to find specific products
- Apply filters from the sidebar to narrow down results

### Shopping Cart
1. Click "Add to Cart" on any product
2. Click the cart icon (🛒) in the navigation bar to view your cart
3. Adjust quantities using +/- buttons
4. Remove items with the "Remove" button
5. Click "Proceed to Checkout" to review your order

### Filters & Sorting
- **Categories**: Check boxes to filter by Electronics, Sports, or Accessories
- **Price Range**: Enter min/max values and click "Apply"
- **Rating**: Select minimum star rating
- **Sort**: Use dropdown to sort by price, rating, or name
- **Clear Filters**: Reset all filters with one click

### Dark Mode
- Click the moon/sun icon (🌙/☀️) in the navigation bar
- Theme preference is saved and persists across sessions

### Mobile Experience
- Click the hamburger menu (☰) on mobile devices
- Access search and filters from the mobile menu
- Fully responsive design adapts to all screen sizes

## 🛠️ Technical Details

### Technologies Used
- **HTML5**: Semantic markup
- **CSS3**: Flexbox, Grid, CSS Variables, Animations
- **JavaScript (ES6+)**: Vanilla JS with modern features
- **localStorage API**: Cart and theme persistence
- **Unsplash API**: High-quality product images

### Key JavaScript Features
- Modular code organization
- Event delegation for dynamic elements
- State management for cart and filters
- localStorage for data persistence
- Responsive modal system
- Real-time search and filtering

### CSS Highlights
- CSS Custom Properties for theming
- Flexbox and Grid for layouts
- Mobile-first responsive design
- Smooth transitions and animations
- Dark mode support

## 📊 Product Data

The app includes 12 sample products across 3 categories:
- **Electronics**: Headphones, Smart Watch, Camera, Speaker, Gaming Mouse
- **Sports**: Running Shoes, Water Bottle, Yoga Mat, Fitness Tracker
- **Accessories**: Laptop Bag, Sunglasses, Backpack

Each product includes:
- Unique ID
- Name and description
- Price
- Category
- Star rating (1-5)
- Number of reviews
- High-quality image

## 🎨 Screenshots Guide

To create screenshots/demo GIF:

1. **Homepage**: Full product grid with filters and navigation
2. **Product Details**: Modal showing expanded product information
3. **Shopping Cart**: Cart modal with items and total
4. **Checkout**: Checkout summary page
5. **Dark Mode**: Toggle to show dark theme
6. **Mobile View**: Responsive design on mobile device
7. **Filters in Action**: Products filtered by category/price

## 🔧 Customization

### Adding New Products
Edit the `products` array in `script.js`:
```javascript
{
    id: 13,
    name: "Product Name",
    price: 99.99,
    category: "Category",
    rating: 4.5,
    reviews: 100,
    image: "image-url",
    description: "Product description"
}
```

### Changing Colors
Modify CSS variables in `style.css`:
```css
:root {
    --primary-color: #ff9900;
    --secondary-color: #146eb4;
    /* ... other colors */
}
```

### Adding Categories
1. Add products with new category
2. Filters will automatically update

## 🌟 Future Enhancements

Potential features to add:
- User authentication
- Product reviews and ratings submission
- Wishlist functionality
- Product comparison
- Payment gateway integration
- Order history
- Product recommendations
- Multi-language support

## 📝 Browser Compatibility

Tested and working on:
- ✅ Google Chrome (latest)
- ✅ Mozilla Firefox (latest)
- ✅ Microsoft Edge (latest)
- ✅ Safari (latest)

## 👨‍💻 Development Notes

- No external frameworks or libraries used
- Pure vanilla JavaScript for maximum compatibility
- Organized code with clear comments
- Follows modern web development best practices
- Optimized for performance

## 📄 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Feel free to fork this project and submit pull requests for improvements!

---

**Built with ❤️ using HTML, CSS, and JavaScript**
