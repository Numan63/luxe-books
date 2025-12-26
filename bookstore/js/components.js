// --- 1. THE NAVBAR COMPONENT ---
// Includes: Logo, Working Search Bar, Category Links, Login Icon, and Cart Badge
export const navbarHTML = `
<nav class="bg-white/90 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
    <div class="max-w-6xl mx-auto px-4">
        <div class="flex justify-between items-center h-16 gap-4">
            
            <!-- LOGO -->
            <a href="index.html" class="flex items-center gap-2 group flex-shrink-0">
                <div class="bg-indigo-600 text-white p-1.5 rounded-lg group-hover:bg-indigo-700 transition">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                </div>
                <span class="font-bold text-xl text-gray-800 tracking-tight hidden sm:inline">Luxe<span class="text-indigo-600">Books</span></span>
            </a>

            <!-- WORKING SEARCH BAR (Centered) -->
            <div class="flex-1 max-w-md relative group">
                <span class="absolute left-3 top-2.5 text-gray-400 group-focus-within:text-indigo-500 transition-colors">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                </span>
                <input 
                    type="text" 
                    id="search-input" 
                    placeholder="Search by title..." 
                    class="w-full pl-9 pr-4 py-2 bg-gray-100 border-transparent border focus:bg-white focus:border-indigo-500 rounded-full text-sm outline-none transition-all"
                >
            </div>

            <!-- ACTIONS (Login & Cart) -->
            <div class="flex items-center gap-2 sm:gap-4 flex-shrink-0">
                
                <!-- LOGIN ICON (Points to login.html) -->
                <a href="login.html" class="p-2 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-full transition relative group" title="Account">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    <!-- Tooltip -->
                    <span class="absolute top-12 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 pointer-events-none transition">Sign In</span>
                </a>

                <!-- CART ICON -->
                <a href="cart.html" class="relative group p-2 text-gray-700 hover:text-indigo-700 hover:bg-indigo-50 rounded-full transition">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    </svg>
                    <span id="cart-count" class="absolute top-0 right-0 bg-red-600 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">0</span>
                    <span id="cart-count-mobile" class="hidden">0</span> <!-- Sync for mobile count -->
                </a>
            </div>

        </div>
    </div>

    <!-- MOBILE QUICK CATEGORIES -->
    <div class="md:hidden flex justify-center space-x-6 pb-3 text-[10px] font-bold text-gray-500 uppercase tracking-widest border-t pt-2 bg-gray-50">
        <a href="category.html?type=Technology" class="hover:text-indigo-600">Technology</a>
        <a href="category.html?type=Fiction" class="hover:text-indigo-600">Fiction</a>
        <a href="category.html?type=Business" class="hover:text-indigo-600">Business</a>
    </div>
</nav>
`;


// --- 2. THE FOOTER COMPONENT ---
// Includes: Brand description, localized text, and quick links
export const footerHTML = `
<footer class="bg-gray-900 text-gray-300 py-12 mt-20">
    <div class="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        
        <!-- Brand Info -->
        <div class="col-span-1 md:col-span-2">
            <span class="font-bold text-2xl text-white tracking-tight">Luxe<span class="text-indigo-500">Books</span></span>
            <p class="mt-4 text-sm text-gray-400 max-w-sm leading-relaxed">
                The premium destination for curated knowledge and stories in Pakistan. We deliver the world's best-selling books directly to your doorstep.
            </p>
            <div class="mt-6 flex gap-4">
                <span class="text-xs bg-gray-800 px-3 py-1 rounded text-gray-400">📍 Karachi, Pakistan</span>
                <span class="text-xs bg-gray-800 px-3 py-1 rounded text-gray-400">📞 +92 300 1234567</span>
            </div>
        </div>

        <!-- Shop Categories -->
        <div>
            <h4 class="font-bold text-white mb-4 text-sm uppercase tracking-widest">Shop</h4>
            <ul class="space-y-2 text-sm">
                <li><a href="category.html?type=Technology" class="hover:text-indigo-400 transition">Technology</a></li>
                <li><a href="category.html?type=Fiction" class="hover:text-indigo-400 transition">Fiction</a></li>
                <li><a href="category.html?type=Business" class="hover:text-indigo-400 transition">Business</a></li>
                <li><a href="admin.html" class="hover:text-indigo-400 text-gray-600 transition">Admin Panel</a></li>
            </ul>
        </div>

        <!-- Help & Support -->
        <div>
            <h4 class="font-bold text-white mb-4 text-sm uppercase tracking-widest">Support</h4>
            <ul class="space-y-2 text-sm">
                <li><a href="#" class="hover:text-indigo-400 transition">Shipping Policy</a></li>
                <li><a href="#" class="hover:text-indigo-400 transition">Returns & Refunds</a></li>
                <li><a href="login.html" class="hover:text-indigo-400 transition">My Account</a></li>
                <li><a href="#" class="hover:text-indigo-400 transition">Contact Us</a></li>
            </ul>
        </div>
    </div>
    
    <!-- Bottom Copyright -->
    <div class="max-w-6xl mx-auto px-6 mt-12 pt-8 border-t border-gray-800 text-center">
        <p class="text-[10px] text-gray-500 uppercase tracking-widest">
            &copy; 2025 LuxeBooks Store Pakistan. Built with passion for readers.
        </p>
    </div>
</footer>
`;