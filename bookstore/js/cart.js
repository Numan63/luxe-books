import { navbarHTML, footerHTML } from './components.js';

// 1. Inject Navbar/Footer
document.getElementById('navbar-container').innerHTML = navbarHTML;
document.getElementById('footer-container').innerHTML = footerHTML;

// 2. Load Cart Data
let cart = JSON.parse(localStorage.getItem('spck-cart')) || [];
updateCartCount();

const cartContainer = document.getElementById('cart-items');
const totalSpan = document.getElementById('total-price');

// 3. Render Cart Items
if (cart.length === 0) {
    cartContainer.innerHTML = "<p>Your cart is empty.</p>";
} else {
    cartContainer.innerHTML = cart.map((item, index) => `
        <div style="background:white; padding:10px; border-radius:8px; display:flex; justify-content:space-between; align-items:center;">
            <div style="display:flex; align-items:center; gap:10px;">
                <img src="${item.image_url}" style="width:50px; height:70px; object-fit:cover; border-radius:4px;">
                <div>
                    <strong>${item.title}</strong>
                    <p style="margin:0; color:gray;">$${item.price}</p>
                </div>
            </div>
            <button onclick="window.removeItem(${index})" style="background:#ff4444; color:white; border:none; padding:5px 10px; border-radius:4px;">Remove</button>
        </div>
    `).join('');
}

// 4. Calculate Total
const total = cart.reduce((sum, item) => sum + item.price, 0);
totalSpan.innerText = total.toFixed(2); // Rounds to 2 decimal places

// 5. Helper Functions (Global)
function updateCartCount() {
    document.getElementById('cart-count').innerText = cart.length;
}

window.removeItem = function(index) {
    cart.splice(index, 1); // Remove item at that index
    localStorage.setItem('spck-cart', JSON.stringify(cart)); // Save
    location.reload(); // Refresh page to see changes
};

window.clearCart = function() {
    localStorage.removeItem('spck-cart');
    location.reload();
};
// --- CHECKOUT LOGIC ---
window.checkout = async function() {
    const total = document.getElementById('total-price').innerText;
    
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    // 1. Confirm with user
    const confirmBuy = confirm(`Total amount is $${total}. Proceed to payment?`);
    
    if (confirmBuy) {
        // 2. Simulate processing time
        const btn = document.querySelector('.add-btn'); // The checkout button
        const originalText = btn.innerText;
        btn.innerText = "Processing...";
        btn.disabled = true;

        // Wait 2 seconds (simulate bank transaction)
        await new Promise(r => setTimeout(r, 2000));

        // 3. Success!
        alert("🎉 Payment Successful! Thank you for your order.");
        
        // 4. Clear cart and go back to home
        window.clearCart(); 
        window.location.href = 'index.html';
    }
};