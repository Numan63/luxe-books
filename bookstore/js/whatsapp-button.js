// whatsapp-button.js
// Add this to your project

// Create WhatsApp button
const whatsappButton = document.createElement('a');
whatsappButton.href = 'https://wa.me/923461840426?text=Hello%20LuxeBooks%2C%20I%20need%20help%20with%20books.';
whatsappButton.target = '_blank';
whatsappButton.className = 'whatsapp-button';
whatsappButton.innerHTML = `
    <div class="whatsapp-icon">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="currentColor">
            <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/>
        </svg>
    </div>
    <span class="whatsapp-text">Chat with us</span>
`;

// Create styles
const style = document.createElement('style');
style.textContent = `
    .whatsapp-button {
        position: fixed;
        bottom: 25px;
        right: 25px;
        background: #25D366;
        color: white;
        border-radius: 50px;
        padding: 12px 20px 12px 12px;
        display: flex;
        align-items: center;
        gap: 10px;
        text-decoration: none;
        box-shadow: 0 4px 20px rgba(37, 211, 102, 0.3);
        z-index: 1000;
        transition: all 0.3s ease;
        border: 2px solid white;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }
    
    .whatsapp-button:hover {
        background: #1da851;
        transform: translateY(-2px);
        box-shadow: 0 6px 25px rgba(37, 211, 102, 0.4);
    }
    
    .whatsapp-button:active {
        transform: translateY(0);
    }
    
    .whatsapp-icon {
        width: 36px;
        height: 36px;
        background: white;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 6px;
    }
    
    .whatsapp-icon svg {
        width: 24px;
        height: 24px;
        color: #25D366;
    }
    
    .whatsapp-text {
        font-weight: 600;
        font-size: 14px;
        white-space: nowrap;
    }
    
    /* Mobile responsiveness */
    @media (max-width: 768px) {
        .whatsapp-button {
            bottom: 20px;
            right: 20px;
            padding: 10px 16px 10px 10px;
        }
        
        .whatsapp-icon {
            width: 32px;
            height: 32px;
        }
        
        .whatsapp-icon svg {
            width: 20px;
            height: 20px;
        }
        
        .whatsapp-text {
            font-size: 12px;
        }
    }
    
    /* Extra small screens */
    @media (max-width: 480px) {
        .whatsapp-button {
            bottom: 15px;
            right: 15px;
            padding: 8px 14px 8px 8px;
        }
        
        .whatsapp-text {
            display: none;
        }
        
        .whatsapp-button:hover .whatsapp-text {
            display: block;
            position: absolute;
            right: 50px;
            background: #25D366;
            padding: 6px 12px;
            border-radius: 6px;
            white-space: nowrap;
        }
    }
`;

// Add to page
document.head.appendChild(style);
document.body.appendChild(whatsappButton);

// Optional: Add notification dot
const notification = document.createElement('div');
notification.className = 'whatsapp-notification';
notification.innerHTML = `
    <style>
        .whatsapp-notification {
            position: absolute;
            top: -5px;
            right: -5px;
            width: 12px;
            height: 12px;
            background: #ff4757;
            border: 2px solid white;
            border-radius: 50%;
            animation: pulse 2s infinite;
        }
        
        @keyframes pulse {
            0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(255, 71, 87, 0.7); }
            70% { transform: scale(1); box-shadow: 0 0 0 10px rgba(255, 71, 87, 0); }
            100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(255, 71, 87, 0); }
        }
    </style>
`;

whatsappButton.appendChild(notification);

// Optional: Remove notification after first click
whatsappButton.addEventListener('click', function() {
    setTimeout(() => {
        notification.remove();
    }, 500);
});