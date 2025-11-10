document.addEventListener("DOMContentLoaded", function() {
    
    // Find the button and the menu
    const menuButton = document.getElementById("mobile-menu-button");
    const mobileMenu = document.getElementById("mobile-menu");

    // Check if they both exist
    if (menuButton && mobileMenu) {
        
        // Add a click event to the button
        menuButton.addEventListener("click", function() {
            
            // Toggle the "is-active" class on both the button and the menu
            menuButton.classList.toggle("is-active");
            mobileMenu.classList.toggle("is-active");
            
        });
    }

});