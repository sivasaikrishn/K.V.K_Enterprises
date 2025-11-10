// Wait for the page to load
document.addEventListener("DOMContentLoaded", function() {

    // Get the filter buttons
    const filterButtons = document.querySelectorAll(".materials-grid .material-tag");
    
    // Get the gallery items
    const galleryItems = document.querySelectorAll(".photo-gallery .gallery-item");

    // Check if we are on a page that has a gallery
    if (filterButtons.length > 0 && galleryItems.length > 0) {

        filterButtons.forEach(button => {
            
            button.addEventListener("click", function() {
                // Get the filter value from the "data-filter" attribute
                const filterValue = this.getAttribute("data-filter");
                
                // --- Update Button Active State ---
                // 1. Remove "active" class from all buttons
                filterButtons.forEach(btn => {
                    btn.classList.remove("active");
                });
                // 2. Add "active" class to the clicked button
                this.classList.add("active");
                
                // --- Filter the Gallery ---
                galleryItems.forEach(item => {
                    
                    // Check if item's class list contains the filter value
                    if (filterValue === "all" || item.classList.contains(filterValue)) {
                        // Show the item
                        item.classList.remove("hide");
                    } else {
                        // Hide the item
                        item.classList.add("hide");
                    }
                    
                });
            });
        });
    }
});
