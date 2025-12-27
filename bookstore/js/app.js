import { supabase } from './supabaseClient.js';
import { navbarHTML, footerHTML } from './components.js';

/* -------------------------------
   1. TOAST NOTIFICATION
-------------------------------- */
function showToast(bookTitle) {
    const toast = document.createElement('div');
    toast.className =
        "fixed bottom-8 left-1/2 -translate-x-1/2 bg-gray-900/90 backdrop-blur-md text-white px-6 py-3 rounded-full shadow-2xl z-[100] transition-all duration-500 opacity-0 translate-y-6 flex items-center gap-3 border border-white/10 whitespace-nowrap";
    
    toast.innerHTML = `
        <div class="bg-green-500 rounded-full p-1 flex items-center justify-center">
            <svg class="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path>
            </svg>
        </div>
        <span class="text-xs md:text-sm font-bold tracking-wide">Added to your bag</span>
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => toast.classList.remove('opacity-0', 'translate-y-6'), 100);
    
    setTimeout(() => {
        toast.classList.add('opacity-0', 'translate-y-6');
        setTimeout(() => toast.remove(), 500);
    }, 2500);
}

/* -------------------------------
   2. GLOBAL ADD TO CART
-------------------------------- */
window.addToCart = function(id) {
    let cart = JSON.parse(localStorage.getItem('spck-cart')) || [];
    const book = window.allBooks.find(b => b.id === id);
    
    if (book) {
        cart.push(book);
        localStorage.setItem('spck-cart', JSON.stringify(cart));
        
        const badge = document.getElementById('cart-count');
        if (badge) badge.innerText = cart.length;
        
        showToast(book.title);
    }
};

/* -------------------------------
   3. AUTH UI HANDLER
-------------------------------- */
async function handleAuthUI() {
    const { data: { session } } = await supabase.auth.getSession();
    const authSection = document.getElementById('nav-auth-section');
    if (!authSection) return;
    
    if (session) {
        const user = session.user;
        
        authSection.innerHTML = `
            <a href="profile.html" class="p-2 text-gray-700 hover:text-indigo-600 flex items-center gap-2">
                <div class="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-xs font-black">
                    ${user.user_metadata.full_name ? user.user_metadata.full_name.charAt(0) : 'U'}
                </div>
                <span class="text-[10px] font-black uppercase tracking-widest hidden md:inline">Profile</span>
            </a>
            <button id="nav-logout" class="text-[9px] font-black uppercase text-red-500 tracking-widest">
                Logout
            </button>
        `;
        
        document.getElementById('nav-logout').onclick = async () => {
            await supabase.auth.signOut();
            window.location.reload();
        };
    }
}

/* -------------------------------
   4. MAIN APP
-------------------------------- */
async function startApp() {
    /* Inject Navbar & Footer */
    const nav = document.getElementById('navbar-container');
    const foot = document.getElementById('footer-container');
    if (nav) nav.innerHTML = navbarHTML;
    if (foot) foot.innerHTML = footerHTML;
    
    handleAuthUI();
    
    const grid = document.getElementById('main-grid');
    const sectionTitle = document.getElementById('section-title');
    if (!grid) return;
    
    /* Update Cart Count */
    const cart = JSON.parse(localStorage.getItem('spck-cart')) || [];
    const badge = document.getElementById('cart-count');
    if (badge) badge.innerText = cart.length;
    
    /* Fetch Books */
    const { data: allBooks, error } = await supabase
        .from('books')
        .select('*')
        .limit(200);
    
    if (error) {
        grid.innerHTML = `
            <p class="col-span-full text-center py-20 text-red-500 font-bold">
                Error loading library. Please refresh.
            </p>`;
        return;
    }
    
    window.allBooks = allBooks;
    
    let featuredBooks = allBooks.filter(b => b.is_featured === true);
    if (featuredBooks.length === 0) featuredBooks = allBooks.slice(0, 10);
    
    /* -------------------------------
       RENDER FUNCTION (FADE-IN)
    -------------------------------- */
    function render(list) {
        if (list.length === 0) {
            grid.innerHTML = `
                <div class="col-span-full py-20 text-center">
                    <p class="text-gray-400 font-bold uppercase text-[10px] tracking-widest">
                        No books found
                    </p>
                    <button onclick="location.reload()"
                        class="mt-4 text-indigo-600 text-xs font-black uppercase underline">
                        Clear Search
                    </button>
                </div>`;
            return;
        }
        
        grid.innerHTML = list.map(book => `
            <div class="opacity-0 translate-y-4 transition-all duration-500 book-card bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-full hover:shadow-xl hover:-translate-y-1 group">
                <div class="relative h-56 bg-gray-50 cursor-pointer overflow-hidden"
                     onclick="window.location.href='product.html?id=${book.id}'">
                    <img src="${book.image_url}"
                         class="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                         onerror="this.src='https://placehold.co/400x600?text=Book'">
                    <span class="absolute top-2 right-2 bg-white/95 backdrop-blur px-2 py-1 text-[8px] font-black uppercase rounded shadow-sm">
                        ${book.Category || 'Library'}
                    </span>
                </div>

                <div class="p-4 flex flex-col flex-grow">
                    <h3 class="font-bold text-gray-900 text-xs md:text-sm line-clamp-2 mb-2 h-10">
                        ${book.title}
                    </h3>

                    <div class="mt-auto pt-3 border-t border-gray-50">
                        <p class="text-indigo-700 font-black text-sm mb-3">
                            Rs. ${Number(book.price).toLocaleString()}
                        </p>
                        <button onclick="window.addToCart('${book.id}')"
                            class="w-full bg-gray-900 text-white py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-indigo-600 transition active:scale-95">
                            + Add to Bag
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
        
        /* Trigger Fade-in */
        requestAnimationFrame(() => {
            document.querySelectorAll('.book-card').forEach(card => {
                card.classList.remove('opacity-0', 'translate-y-4');
            });
        });
    }
    
    /* Initial Render */
    render(featuredBooks);
    
    /* Search */
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase().trim();
            const hero = document.getElementById('hero-section');
            const categories = document.getElementById('category-section');
            
            if (term) {
                if (hero) hero.style.display = 'none';
                if (categories) categories.style.display = 'none';
                sectionTitle.innerText = `Search: "${term}"`;
                
                const filtered = allBooks.filter(b =>
                    b.title.toLowerCase().includes(term) ||
                    (b.Category && b.Category.toLowerCase().includes(term))
                );
                render(filtered);
            } else {
                if (hero) hero.style.display = 'block';
                if (categories) categories.style.display = 'block';
                sectionTitle.innerText = "Trending Now";
                render(featuredBooks);
            }
        });
    }
}

/* Start App */
startApp();