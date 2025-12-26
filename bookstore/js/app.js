import { supabase } from './supabaseClient.js';
import { navbarHTML, footerHTML } from './components.js';

console.log("🚀 App Started...");

// --- CART LOGIC ---
let cart = JSON.parse(localStorage.getItem('spck-cart')) || [];
function updateCartCount() {
    const d = document.getElementById('cart-count');
    const m = document.getElementById('cart-count-mobile');
    if (d) d.innerText = cart.length;
    if (m) m.innerText = cart.length;
}

window.addToCart = function(id) {
    if (!window.allBooks) return;
    const book = window.allBooks.find(b => b.id === id);
    if (book) {
        cart.push(book);
        localStorage.setItem('spck-cart', JSON.stringify(cart));
        updateCartCount();
        
        // Custom Toast
        const t = document.createElement('div');
        t.className = "fixed bottom-5 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white px-4 py-2 rounded-full text-sm shadow-lg z-50 flex items-center gap-2";
        t.innerHTML = `<span>✅</span> <span>Added to cart</span>`;
        document.body.appendChild(t);
        setTimeout(() => t.remove(), 2000);
    }
};

// --- MAIN LOGIC ---
async function startApp() {
    // 1. Inject Navbar/Footer
    const nav = document.getElementById('navbar-container');
    const foot = document.getElementById('footer-container');
    if (nav) nav.innerHTML = navbarHTML;
    if (foot) foot.innerHTML = footerHTML;
    updateCartCount();

    // 2. Elements for Search Logic
    const grid = document.getElementById('main-grid');
    const hero = document.getElementById('hero-section');
    const categories = document.getElementById('category-section');
    const title = document.getElementById('section-title');
    
    if (!grid) return;

    // 3. Load Data
    const { data: books, error } = await supabase.from('books').select('*');
    
    if (error) {
        grid.innerHTML = `<p class="text-red-500">Error: ${error.message}</p>`;
        return;
    }

    // Save for search
    window.allBooks = books;

    // 4. Render Function
    function render(list) {
        if (!list || list.length === 0) {
            grid.innerHTML = `<div class="col-span-full text-center py-10 bg-white rounded-xl border border-dashed"><p class="text-gray-400">No books found matching your search.</p></div>`;
            return;
        }

        grid.innerHTML = list.map(book => `
            <div class="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden flex flex-col h-full hover:shadow-md transition">
                <div class="relative h-44 bg-gray-200" onclick="window.location.href='category.html?type=${book.category}'">
                    <img src="${book.image_url}" class="w-full h-full object-cover">
                    <span class="absolute top-1 right-1 bg-white/90 px-1.5 py-0.5 text-[10px] font-bold rounded shadow">${book.category}</span>
                </div>
                
                <div class="p-3 flex flex-col flex-grow">
                    <h3 class="font-bold text-gray-900 text-sm md:text-base line-clamp-1">${book.title}</h3>
                    <p class="text-xs text-gray-500 mb-2">${book.author}</p>
                    
                    <div class="mt-auto flex items-center justify-between pt-2 border-t border-gray-50">
                        <span class="text-sm md:text-base font-bold text-indigo-700">Rs. ${book.price}</span>
                        <button onclick="window.addToCart('${book.id}')" class="bg-gray-900 text-white w-6 h-6 md:w-auto md:h-auto md:px-3 md:py-1 rounded flex items-center justify-center text-xs hover:bg-indigo-600 transition">
                            <span class="hidden md:inline">+ Add</span>
                            <span class="md:hidden">+</span>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // 5. Initial State: Show only Featured
    const featured = books.filter(b => b.is_featured).slice(0, 8);
    render(featured);

    // 6. 🚀 SMART SEARCH LISTENER
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase().trim();

            if (term.length > 0) {
                // SEARCH MODE:
                // Hide Hero & Categories so results jump to top
                if(hero) hero.style.display = 'none';
                if(categories) categories.style.display = 'none';
                
                // Update Title
                title.innerText = `Search Results for "${term}"`;
                
                // Filter Logic
                const filtered = books.filter(b => 
                    b.title.toLowerCase().includes(term) || 
                    b.author.toLowerCase().includes(term)
                );
                render(filtered);
            } else {
                // NORMAL MODE (Input cleared):
                // Show Hero & Categories again
                if(hero) hero.style.display = 'block';
                if(categories) categories.style.display = 'block';
                
                // Reset Grid
                title.innerText = "Trending Now";
                render(featured);
            }
        });
    }
}

startApp();