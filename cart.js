// cart.js - Shopping Cart Functionality
class ShoppingCart {
    constructor() {
        this.items = JSON.parse(localStorage.getItem('cartItems')) || [];
        this.updateCartUI();
    }
    
    addItem(item) {
        // Check if item already exists in cart
        const existingItem = this.items.find(cartItem => cartItem.id === item.id);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.items.push({...item, quantity: 1});
        }
        
        this.saveToLocalStorage();
        this.updateCartUI();
    }
    
    removeItem(itemId) {
        this.items = this.items.filter(item => item.id !== itemId);
        this.saveToLocalStorage();
        this.updateCartUI();
    }
    
    updateQuantity(itemId, quantity) {
        const item = this.items.find(item => item.id === itemId);
        
        if (item) {
            item.quantity = quantity;
            
            if (item.quantity <= 0) {
                this.removeItem(itemId);
            } else {
                this.saveToLocalStorage();
                this.updateCartUI();
            }
        }
    }
    
    getTotal() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }
    
    getItemCount() {
        return this.items.reduce((count, item) => count + item.quantity, 0);
    }
    
    saveToLocalStorage() {
        localStorage.setItem('cartItems', JSON.stringify(this.items));
    }
    
    updateCartUI() {
        const cartCount = document.querySelector('.cart-count');
        if (cartCount) {
            cartCount.textContent = this.getItemCount();
        }
    }
}

// Initialize cart
const cart = new ShoppingCart();

// Add event listeners to Add to Cart buttons
document.addEventListener('DOMContentLoaded', function() {
    const addToCartButtons = document.querySelectorAll('.btn-add-cart');
    
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const card = this.closest('.dish-card, .menu-item');
            const name = card.querySelector('h3').textContent;
            const priceText = card.querySelector('.price').textContent;
            const price = parseFloat(priceText.replace('$', ''));
            const image = card.querySelector('img') ? card.querySelector('img').src : '';
            
            // Generate a simple ID (in a real app, you'd use proper IDs from a database)
            const id = name.toLowerCase().replace(/\s+/g, '-');
            
            cart.addItem({
                id: id,
                name: name,
                price: price,
                image: image
            });
        });
    });
});