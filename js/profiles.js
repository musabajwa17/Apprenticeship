 // Carousel Functionality
 document.addEventListener('DOMContentLoaded', function() {
    const carouselContainer = document.getElementById('carousel-container');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const indicators = document.querySelectorAll('#indicators button');
    const carouselItems = document.querySelectorAll('.carousel-item');
    
    // Calculate how many items to scroll (3 on desktop)
    function getItemsPerView() {
        return window.innerWidth >= 768 ? 3 : window.innerWidth >= 640 ? 2 : 1;
    }
    
    // Scroll to specific group of items
    function scrollToGroup(groupIndex) {
        const itemWidth = carouselItems[0].offsetWidth;
        const scrollPosition = groupIndex * itemWidth * getItemsPerView();
        carouselContainer.scrollTo({
            left: scrollPosition,
            behavior: 'smooth'
        });
    }
    
    // Update indicator dots
    function updateIndicators(activeIndex) {
        indicators.forEach((indicator, index) => {
            if (index === activeIndex) {
                indicator.classList.remove('bg-gray-300');
                indicator.classList.add('bg-yellow-600');
            } else {
                indicator.classList.remove('bg-yellow-600');
                indicator.classList.add('bg-yellow-300');
            }
        });
    }
    
    // Previous button click
    prevBtn.addEventListener('click', function() {
        const itemWidth = carouselItems[0].offsetWidth;
        const itemsPerView = getItemsPerView();
        carouselContainer.scrollBy({
            left: -itemWidth * itemsPerView,
            behavior: 'smooth'
        });
        
        // Update active indicator after scrolling
        setTimeout(() => {
            const scrollPosition = carouselContainer.scrollLeft;
            const activeIndex = Math.round(scrollPosition / (itemWidth * itemsPerView));
            updateIndicators(activeIndex);
        }, 300);
    });
    
    // Next button click
    nextBtn.addEventListener('click', function() {
        const itemWidth = carouselItems[0].offsetWidth;
        const itemsPerView = getItemsPerView();
        carouselContainer.scrollBy({
            left: itemWidth * itemsPerView,
            behavior: 'smooth'
        });
        
        // Update active indicator after scrolling
        setTimeout(() => {
            const scrollPosition = carouselContainer.scrollLeft;
            const activeIndex = Math.round(scrollPosition / (itemWidth * itemsPerView));
            updateIndicators(activeIndex);
        }, 300);
    });
    
    // Indicator button clicks
    indicators.forEach(indicator => {
        indicator.addEventListener('click', function() {
            const groupIndex = parseInt(this.getAttribute('data-index'));
            scrollToGroup(groupIndex);
            updateIndicators(groupIndex);
        });
    });
    
    // Track scroll position for indicator updates
    carouselContainer.addEventListener('scroll', function() {
        const itemWidth = carouselItems[0].offsetWidth;
        const itemsPerView = getItemsPerView();
        const scrollPosition = carouselContainer.scrollLeft;
        const activeIndex = Math.round(scrollPosition / (itemWidth * itemsPerView));
        updateIndicators(activeIndex);
    });
});