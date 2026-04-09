/**
 * ARTISAN BREW - About Page JavaScript
 * Specific functionality for the about page
 */

document.addEventListener('DOMContentLoaded', function() {
    // Load common functionality first
    initMobileMenu();
    initNavbarScroll();
    
    // About page specific functionality
    initStatsCounter();
    initTeamHover();
});

/**
 * Stats Counter Animation
 */
function initStatsCounter() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    if (statNumbers.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = entry.target;
                    const finalValue = target.textContent;
                    const hasPlus = finalValue.includes('+');
                    const hasK = finalValue.includes('K');
                    
                    // Extract numeric value
                    let numericValue = parseFloat(finalValue.replace(/[^0-9.]/g, ''));
                    
                    if (hasK) {
                        numericValue = numericValue * 1000;
                    }
                    
                    animateValue(target, 0, numericValue, 2000, hasPlus, hasK);
                    observer.unobserve(target);
                }
            });
        }, {
            threshold: 0.5
        });
        
        statNumbers.forEach(stat => observer.observe(stat));
    }
}

/**
 * Animate numeric value
 */
function animateValue(element, start, end, duration, hasPlus, hasK) {
    let startTimestamp = null;
    
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        
        const currentValue = progress * end;
        let displayValue;
        
        if (hasK) {
            displayValue = Math.floor(currentValue / 1000) + 'K';
        } else {
            displayValue = Math.floor(currentValue);
        }
        
        if (hasPlus) {
            element.textContent = displayValue + '+';
        } else if (hasK) {
            element.textContent = displayValue + 'K+';
        } else {
            element.textContent = displayValue;
        }
        
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    
    window.requestAnimationFrame(step);
}

/**
 * Team Member Hover Effects
 */
function initTeamHover() {
    const teamMembers = document.querySelectorAll('.team-member');
    
    teamMembers.forEach(member => {
        member.addEventListener('mouseenter', function() {
            this.querySelector('.team-social').style.opacity = '1';
        });
        
        member.addEventListener('mouseleave', function() {
            this.querySelector('.team-social').style.opacity = '0';
        });
    });
}
