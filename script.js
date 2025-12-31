// Search Button Click Handler
document.addEventListener('DOMContentLoaded', function() {
    const searchBtn = document.getElementById('searchBtn');
    
    searchBtn.addEventListener('click', function() {
        const location = document.getElementById('pickupLocation').value;
        const date = document.getElementById('pickupDate').value;
        const time = document.getElementById('pickupTime').value;
        
        if (!location || !date || !time) {
            alert('Please fill in all search fields');
            return;
        }
        
        console.log('Search initiated with:', {
            location: location,
            date: date,
            time: time
        });
        
        alert(`Searching for cars in ${location} on ${date} at ${time}`);
    });
    
    // Add smooth scroll for navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Smooth scroll behavior
            if (this.getAttribute('href').startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });

    // Auto carousel
document.addEventListener('DOMContentLoaded', function() {
    const carousel = document.getElementById('carCarousel');
    if (carousel) {
        new bootstrap.Carousel(carousel, {
            interval: 2000,
            wrap: true
        });
    }
});
    
    // Animate statistics on scroll
    const stats = document.querySelectorAll('.stat-number');
    
    function animateStats() {
        stats.forEach(stat => {
            const rect = stat.getBoundingClientRect();
            const isVisible = rect.top < window.innerHeight && rect.bottom >= 0;
            
            if (isVisible && !stat.classList.contains('animated')) {
                stat.classList.add('animated');
                const finalValue = stat.textContent;
                const numericValue = parseInt(finalValue.replace(/\D/g, ''));
                const suffix = finalValue.replace(/[0-9]/g, '');
                
                animateValue(stat, 0, numericValue, 2000, suffix);
            }
        });
    }
    
    function animateValue(element, start, end, duration, suffix) {
        const range = end - start;
        const increment = range / (duration / 16);
        let current = start;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= end) {
                element.textContent = end + suffix;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current) + suffix;
            }
        }, 16);
    }
    
    // Trigger animation on scroll
    window.addEventListener('scroll', animateStats);
    animateStats(); // Initial check
});

// Vehicle carousel line indicators handler
const vehicleCarousel = document.getElementById('vehicleCarousel');
const vehicleLineIndicators = document.querySelectorAll('.vehicle-line-indicators button');

if (vehicleCarousel) {
    vehicleCarousel.addEventListener('slide.bs.carousel', function(e) {
        // Remove active class from all indicators
        vehicleLineIndicators.forEach(indicator => {
            indicator.classList.remove('active');
        });
        
        // Add active class to current indicator
        const currentIndex = e.to;
        if (vehicleLineIndicators[currentIndex]) {
            vehicleLineIndicators[currentIndex].classList.add('active');
        }
    });
}

// Optional: Rent button handler
const rentButtons = document.querySelectorAll('.btn-rent');
rentButtons.forEach(btn => {
    btn.addEventListener('click', function() {
        const card = this.closest('.vehicle-card');
        const vehicleName = card.querySelector('h3').textContent;
        const price = card.querySelector('.price').textContent;
        
        alert(`Rent ${vehicleName}\nPrice: ${price}\n\nContact us to complete your booking!`);
        
        console.log('Vehicle selected:', {
            name: vehicleName,
            price: price
        });
    });
});

// Why Choose Us carousel line indicators handler
const whyCarousel = document.getElementById('whyCarousel');
const whyLineIndicators = document.querySelectorAll('.why-line-indicators button');

if (whyCarousel) {
    whyCarousel.addEventListener('slide.bs.carousel', function(e) {
        // Remove active class from all indicators
        whyLineIndicators.forEach(indicator => {
            indicator.classList.remove('active');
        });
        
        // Add active class to current indicator
        const currentIndex = e.to;
        if (whyLineIndicators[currentIndex]) {
            whyLineIndicators[currentIndex].classList.add('active');
        }
    });
}

// Package button handlers
    const packageButtons = document.querySelectorAll('.btn-package');
    packageButtons.forEach((btn, index) => {
        btn.addEventListener('click', function() {
            const packageCard = this.closest('.package-card');
            const packageTitle = packageCard.querySelector('.package-title').textContent;
            const packagePrice = packageCard.querySelector('.price').textContent;
            
            alert(`You selected: ${packageTitle}\nPrice: ${packagePrice}\n\nThank you for choosing CirculRent!`);
            
            console.log('Package selected:', {
                package: packageTitle,
                price: packagePrice,
                index: index
            });
        });
    });

// Line indicators active state handler
const destinationCarousel = document.getElementById('destinationCarousel');
const lineIndicators = document.querySelectorAll('.destination-line-indicators button');

if (destinationCarousel) {
    destinationCarousel.addEventListener('slide.bs.carousel', function(e) {
        // Remove active class from all indicators
        lineIndicators.forEach(indicator => {
            indicator.classList.remove('active');
        });
        
        // Add active class to current indicator
        const currentIndex = e.to;
        if (lineIndicators[currentIndex]) {
            lineIndicators[currentIndex].classList.add('active');
        }
    });
}