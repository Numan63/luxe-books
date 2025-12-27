import { supabase } from './supabaseClient.js';
import { navbarHTML, footerHTML, updateAuthUI } from './components.js';

// 1. GLOBAL SETUP
const nav = document.getElementById('navbar-container');
const foot = document.getElementById('footer-container');
const contentArea = document.getElementById('product-content');

if (nav) nav.innerHTML = navbarHTML;
if (foot) foot.innerHTML = footerHTML;
updateAuthUI(supabase); // Keeps profile active in navbar

// 2. FETCH DATA BASED ON URL ID
const urlParams = new URLSearchParams(window.location.search);
const bookId = urlParams.get('id');

async function init() {
    if (!bookId) {
        contentArea.innerHTML = `<div class="col-span-12 py-20 text-center font-black uppercase text-gray-300">Title not found.</div>`;
        return;
    }
    
    const { data: book, error } = await supabase.from('books').select('*').eq('id', bookId).single();
    
    if (error || !book) {
        contentArea.innerHTML = `<div class="col-span-12 py-20 text-center font-black uppercase text-red-400">Error loading archive.</div>`;
        return;
    }
    
    // Save to window for global cart function
    window.currentProduct = book;
    render(book);
}

// 3. THE REFINED RENDERER (Professional Typography & Alignment)
function render(book) {
    contentArea.innerHTML = `
        <!-- LEFT: PRODUCT IMAGE -->
        <div class="lg:col-span-5 w-full">
            <div class="relative group">
                <!-- Decorative Shadow Layer -->
                <div class="absolute -inset-2 bg-indigo-100 rounded-[50px] blur-2xl opacity-30 group-hover:opacity-50 transition duration-500"></div>
                
                <div class="relative bg-white p-4 rounded-[45px] border border-gray-100 shadow-sm overflow-hidden">
                    <img src="${book.image_url}" 
                         alt="${book.title}" 
                         class="w-full aspect-[3/4] object-cover rounded-[35px] shadow-inner transform group-hover:scale-[1.02] transition duration-700"
                         onerror="this.src='https://placehold.co/600x800?text=LuxeBooks+Premium'">
                </div>
            </div>
        </div>

        <!-- RIGHT: PRODUCT DETAILS -->
        <div class="lg:col-span-7 flex flex-col pt-4">
            
            <!-- Category & Badge -->
            <div class="flex items-center gap-3 mb-6">
                <span class="px-4 py-1.5 bg-indigo-600 text-white text-[9px] font-black uppercase tracking-widest rounded-full shadow-lg shadow-indigo-100">
                    ${book.Category || 'Curated'}
                </span>
                <span class="text-[9px] font-black uppercase tracking-widest text-green-600 flex items-center gap-1.5">
                    <span class="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span> In Stock
                </span>
            </div>

            <!-- THE TITLE FIX: Balanced scaling, tight leading, uppercase power -->
            <h1 class="text-2xl md:text-4xl font-black tracking-tighter text-gray-900 leading-[1.1] uppercase mb-4">
                ${book.title}
            </h1>
            
            <p class="text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-gray-400 mb-10">
                Published by <span class="text-gray-900">${book.author || 'LuxeBooks Archive'}</span>
            </p>

            <!-- Pricing Section -->
            <div class="py-8 border-y border-gray-50 flex items-end gap-6 mb-10">
                <div class="space-y-1">
                    <p class="text-[9px] font-black uppercase text-gray-300 tracking-widest">Premium Price</p>
                    <p class="text-4xl md:text-5xl font-black text-indigo-700 tracking-tighter">
                        Rs. ${Number(book.price).toLocaleString()}
                    </p>
                </div>
                ${book.priceShow ? `
                    <div class="pb-1 text-lg font-bold text-gray-300 line-through">
                        Rs. ${Number(book.priceShow).toLocaleString()}
                    </div>
                ` : ''}
            </div>

            <!-- Description -->
            <div class="space-y-4 mb-12">
                <h3 class="text-[10px] font-black uppercase tracking-[0.3em] text-gray-900">About this title</h3>
                <p class="text-sm md:text-base leading-relaxed text-gray-500 font-medium max-w-2xl">
                    ${book.description || "This premium title has been hand-selected for our collection. LuxeBooks guarantees 100% original prints, high-grade paper quality, and secure protective packaging for every delivery across Pakistan."}
                </p>
            </div>

            <!-- ACTIONS -->
            <div class="flex flex-col sm:flex-row gap-4">
                <button onclick="addToBag()" 
                        class="flex-1 bg-gray-900 text-white py-5 rounded-2xl font-black uppercase tracking-[0.3em] text-[11px] hover:bg-indigo-600 transition-all shadow-2xl active:scale-[0.98] shadow-gray-200">
                    Add to Bag
                </button>
                
                <a href="https://wa.me/923461840426?text=I want to confirm: ${book.title}" 
                   target="_blank"
                   class="sm:w-24 bg-green-50 text-green-600 py-5 rounded-2xl flex items-center justify-center border border-green-100 hover:bg-green-600 hover:text-white transition group">
                   <svg class="w-6 h-6 transform group-hover:scale-110 transition" fill="currentColor" viewBox="0 0 24 24"><path d="M12.031 6.172c-2.32 0-4.518.892-6.193 2.527-3.283 3.202-3.283 8.415 0 11.617a.64.64 0 0 1 .15.658l-.546 1.902 1.926-.506a.65.65 0 0 1 .46.107 8.16 8.16 0 0 0 4.203 1.155c2.32 0 4.518-.892 6.193-2.527 3.283-3.202 3.283-8.415 0-11.617-1.675-1.635-3.873-2.527-6.193-2.527zm0-1c2.564 0 5.128.98 7.072 2.94 3.906 3.926 3.906 10.29 0 14.217-1.944 1.96-4.508 2.94-7.072 2.94-1.604 0-3.21-.383-4.665-1.144L2.83 25l.802-2.793c-.97-1.57-1.474-3.376-1.474-5.21 0-2.585.98-5.17 2.94-7.13 1.944-1.96 4.508-2.94 7.072-2.94z"/></svg>
                </a>
            </div>

            <!-- TRUST INDICATORS -->
            <div class="grid grid-cols-3 gap-4 mt-12 pt-8 border-t border-gray-50">
                <div class="text-center space-y-1">
                    <p class="text-lg">🚚</p>
                    <p class="text-[8px] font-black uppercase text-gray-400 tracking-widest">Fast Shipping</p>
                </div>
                <div class="text-center space-y-1">
                    <p class="text-lg">💎</p>
                    <p class="text-[8px] font-black uppercase text-gray-400 tracking-widest">Original Print</p>
                </div>
                <div class="text-center space-y-1">
                    <p class="text-lg">🛡️</p>
                    <p class="text-[8px] font-black uppercase text-gray-400 tracking-widest">Secure COD</p>
                </div>
            </div>
        </div>
    `;
}

// 4. FUNCTIONAL: ADD TO CART
window.addToBag = () => {
    const book = window.currentProduct;
    if (!book) return;
    
    let cart = JSON.parse(localStorage.getItem('spck-cart')) || [];
    cart.push(book);
    localStorage.setItem('spck-cart', JSON.stringify(cart));
    
    // Update Badge
    const badge = document.getElementById('cart-count');
    if (badge) {
        badge.innerText = cart.length;
        badge.classList.add('scale-125');
        setTimeout(() => badge.classList.remove('scale-125'), 200);
    }
    
    // Success Message
    alert("Title added to bag.");
};
// --- ADD THIS AT THE BOTTOM OF YOUR js/product.js ---

let selectedRating = 5;

async function setupReviewSystem() {
    const { data: { session } } = await supabase.auth.getSession();
    const authPrompt = document.getElementById('review-auth-prompt');
    const reviewForm = document.getElementById('review-form');

    // 1. Toggle Visibility based on Auth
    if (session) {
        authPrompt.classList.add('hidden');
        reviewForm.classList.remove('hidden');
    }

    // 2. Star Selection Logic
    const stars = document.querySelectorAll('.star');
    const updateStars = (rating) => {
        selectedRating = rating;
        stars.forEach(s => {
            const val = s.getAttribute('data-value');
            s.classList.toggle('text-yellow-400', val <= rating);
            s.classList.toggle('text-gray-200', val > rating);
        });
    };
    
    updateStars(5); // Default

    stars.forEach(s => {
        s.onclick = () => updateStars(s.getAttribute('data-value'));
    });

    // 3. Load Existing Reviews
    const loadReviews = async () => {
        const list = document.getElementById('reviews-list');
        const { data: reviews } = await supabase
            .from('reviews')
            .select('*')
            .eq('book_id', bookId)
            .order('created_at', { ascending: false });

        if (!reviews || reviews.length === 0) {
            list.innerHTML = `<p class="text-gray-400 font-medium text-sm">No reviews yet for this title.</p>`;
            return;
        }

        list.innerHTML = reviews.map(r => `
            <div class="space-y-3">
                <div class="flex justify-between items-center">
                    <div>
                        <p class="font-black text-xs uppercase tracking-tighter text-gray-900">${r.user_name}</p>
                        <div class="text-yellow-400 text-[10px]">
                            ${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}
                        </div>
                    </div>
                    <span class="text-[9px] font-bold text-gray-300 uppercase">${new Date(r.created_at).toLocaleDateString()}</span>
                </div>
                <p class="text-sm text-gray-500 leading-relaxed font-medium">${r.comment}</p>
                <div class="h-px bg-gray-50 w-full mt-6"></div>
            </div>
        `).join('');
    };

    loadReviews();

    // 4. Submit Review
    reviewForm.onsubmit = async (e) => {
        e.preventDefault();
        const btn = document.getElementById('submit-review-btn');
        const comment = document.getElementById('review-comment').value;

        btn.innerText = "POSTING...";
        btn.disabled = true;

        const { error } = await supabase.from('reviews').insert([{
            book_id: bookId,
            user_name: session.user.user_metadata.full_name || "Luxe Reader",
            rating: parseInt(selectedRating),
            comment: comment
        }]);

        if (error) {
            alert("Error: " + error.message);
        } else {
            document.getElementById('review-comment').value = "";
            loadReviews();
            alert("Thank you for your feedback!");
        }
        
        btn.innerText = "POST REVIEW";
        btn.disabled = false;
    };
}

// Call this inside your init() function or at the end
setupReviewSystem();
init();