// Additional JavaScript for Myasna Lavka

document.addEventListener('DOMContentLoaded', function() {
    
    // Preload critical images
    const criticalImages = [
        'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?q=80&w=1920',
        'https://zhekaturbo.github.io/Myasna-lavka/tbone_freepik.jpg'
    ];
    
    criticalImages.forEach(src => {
        const img = new Image();
        img.src = src;
    });
    
    // Parallax effect for hero section
    const heroSection = document.querySelector('section:first-of-type');
    const heroImage = heroSection?.querySelector('img');
    
    if (heroImage && !window.matchMedia('(pointer: coarse)').matches) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * 0.5;
            heroImage.style.transform = `translateY(${rate}px)`;
        }, { passive: true });
    }
    
    // Dynamic year in footer
    const yearSpans = document.querySelectorAll('.current-year');
    yearSpans.forEach(span => {
        span.textContent = new Date().getFullYear();
    });
    
    // Phone number formatting
    const phoneInputs = document.querySelectorAll('input[type="tel"]');
    phoneInputs.forEach(input => {
        input.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 0) {
                if (value[0] === '3') value = value.substring(1);
                if (value[0] === '8') value = '0' + value.substring(1);
                if (value[0] === '0') {
                    let formattedValue = '+38 (';
                    if (value.length > 1) formattedValue += value.substring(1, 4);
                    if (value.length >= 4) formattedValue += ') ' + value.substring(4, 7);
                    if (value.length >= 7) formattedValue += '-' + value.substring(7, 9);
                    if (value.length >= 9) formattedValue += '-' + value.substring(9, 11);
                    e.target.value = formattedValue;
                }
            }
        });
    });
    
    // Add to cart animation
    function showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'fixed bottom-8 right-8 bg-gold-600 text-meat-900 px-6 py-4 rounded-sm shadow-2xl transform translate-y-20 opacity-0 transition-all duration-300 z-50 flex items-center gap-3 font-medium';
        notification.innerHTML = `
            <i data-lucide="check-circle" class="w-5 h-5"></i>
            <span>${message}</span>
        `;
        document.body.appendChild(notification);
        
        // Initialize lucide icon in notification
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
        
        // Animate in
        requestAnimationFrame(() => {
            notification.classList.remove('translate-y-20', 'opacity-0');
        });
        
        // Remove after delay
        setTimeout(() => {
            notification.classList.add('translate-y-20', 'opacity-0');
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
    
    // Attach to all "Add" buttons
    document.querySelectorAll('.card-hover button').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const card = btn.closest('.card-hover');
            const productName = card?.querySelector('h3')?.textContent || 'Продукт';
            showNotification(`${productName} додано до кошика`);
        });
    });
    
    // Stagger animation for grid items
    const observerCallback = (entries, observer) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    };
    
    const staggerObserver = new IntersectionObserver(observerCallback, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    document.querySelectorAll('.card-hover').forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = `all 0.6s ease ${index * 0.1}s`;
        staggerObserver.observe(card);
    });
    
    // Performance: Pause animations when tab is hidden
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            document.body.classList.add('animations-paused');
        } else {
            document.body.classList.remove('animations-paused');
        }
    });
});

// Utility function for debouncing
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Resize handler for responsive adjustments
const handleResize = debounce(() => {
    // Reset any mobile-specific states if needed
    const mobileMenu = document.getElementById('mobile-menu');
    if (window.innerWidth >= 768 && mobileMenu) {
        mobileMenu.classList.add('hidden');
    }
}, 250);

window.addEventListener('resize', handleResize);