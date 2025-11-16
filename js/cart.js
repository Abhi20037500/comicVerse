// Cart Management Utilities
const CART_STORAGE_KEY = 'comicverse_cart';

// Get cart from localStorage
function getCart() {
  try {
    const cartData = localStorage.getItem(CART_STORAGE_KEY);
    return cartData ? JSON.parse(cartData) : [];
  } catch (error) {
    console.error('Error loading cart:', error);
    return [];
  }
}

// Save cart to localStorage
function saveCart(cart) {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    updateCartCount();
  } catch (error) {
    console.error('Error saving cart:', error);
  }
}

// Add comic to cart
function addToCart(comic) {
  const cart = getCart();
  const existingItem = cart.find(item => item.comic.id === comic.id);
  
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ comic, quantity: 1 });
  }
  
  saveCart(cart);
  showToast(`${comic.title} added to cart!`);
}

// Update cart item quantity
function updateCartItemQuantity(comicId, quantity) {
  const cart = getCart();
  const item = cart.find(item => item.comic.id === comicId);
  
  if (item) {
    if (quantity <= 0) {
      removeFromCart(comicId);
    } else {
      item.quantity = quantity;
      saveCart(cart);
    }
  }
}

// Remove item from cart
function removeFromCart(comicId) {
  const cart = getCart();
  const filteredCart = cart.filter(item => item.comic.id !== comicId);
  saveCart(filteredCart);
}

// Clear entire cart
function clearCart() {
  saveCart([]);
}

// Get cart total price
function getCartTotal() {
  const cart = getCart();
  return cart.reduce((total, item) => total + (item.comic.price * item.quantity), 0);
}

// Get total item count in cart
function getCartItemCount() {
  const cart = getCart();
  return cart.reduce((total, item) => total + item.quantity, 0);
}

// Update cart count in navbar
function updateCartCount() {
  const cartCountElement = document.getElementById('cart-count');
  if (cartCountElement) {
    const count = getCartItemCount();
    cartCountElement.textContent = count;
    cartCountElement.style.display = count > 0 ? 'flex' : 'none';
  }
}

// Show toast notification
function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast success';
  toast.textContent = message;
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.remove();
  }, 3000);
}

// Initialize cart count on page load
document.addEventListener('DOMContentLoaded', updateCartCount);
