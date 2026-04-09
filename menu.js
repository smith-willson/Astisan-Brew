/**
 * ARTISAN BREW - Menu Page JavaScript
 * Specific functionality for the menu page
 */

document.addEventListener('DOMContentLoaded', function() {
    // Load common functionality first
    initMobileMenu();
    initNavbarScroll();
    
    // Menu page specific functionality
    initMenuFilter();
    initAddToCart();
});

/**
 * Menu Category Filter
 */
function initMenuFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const menuCards = document.querySelectorAll('.menu-card');
    
    if (filterBtns.length > 0 && menuCards.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                // Remove active class from all buttons
                filterBtns.forEach(b => b.classList.remove('active'));
                // Add active class to clicked button
                this.classList.add('active');
                
                const filter = this.getAttribute('data-filter');
                
                // Show/hide menu cards
                menuCards.forEach(card => {
                    const category = card.getAttribute('data-category');
                    
                    if (filter === 'all' || category === filter) {
                        card.classList.remove('hidden');
                        // Add animation
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(20px)';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                        }, 50);
                    } else {
                        card.classList.add('hidden');
                    }
                });
            });
        });
    }
}

/**
 * Add to Cart Functionality
 */
function initAddToCart() {
    const addToCartBtns = document.querySelectorAll('.add-to-cart');
    
    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const card = this.closest('.menu-card');
            const itemName = card.querySelector('h3').textContent;
            const itemPrice = card.querySelector('.menu-price').textContent;
            
            // Visual feedback
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fas fa-check"></i> Added';
            this.style.background = '#28a745';
            
            // Optional: Store in localStorage or show notification
            console.log(`Added to cart: ${itemName} - ${itemPrice}`);
            
            // Reset button after 2 seconds
            setTimeout(() => {
                this.innerHTML = originalText;
                this.style.background = '';
            }, 2000);
        });
    });
}
