document.addEventListener('DOMContentLoaded', function() {
    setTimeout(function() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        const eventItems = document.querySelectorAll('.event-item');
        
        filterButtons.forEach(function(button) {
            button.addEventListener('click', function() {
                const selectedLocation = this.getAttribute('data-location');
                
                filterButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                
                eventItems.forEach(function(item) {
                    const itemLocation = item.getAttribute('data-location');
                    if (selectedLocation === 'all' || itemLocation === selectedLocation) {
                        item.style.display = 'block';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });
    }, 500);
});