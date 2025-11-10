// Wait for the page to load
document.addEventListener("DOMContentLoaded", function() {
    
    // Get all the slider elements
    const slides = document.querySelectorAll(".slide");
    const nextBtn = document.getElementById("next-btn");
    const prevBtn = document.getElementById("prev-btn");

    // --- IMPORTANT CHECK ---
    // Only run the slider code if the slider elements actually exist on this page
    if (slides.length > 0 && nextBtn && prevBtn) {

        let currentSlide = 0; // Start at the first slide (index 0)
        const totalSlides = slides.length;

        // Function to show a specific slide
        function showSlide(slideIndex) {
            // Hide all slides
            slides.forEach(slide => {
                slide.classList.remove("active");
            });
            
            // Show the new active slide
            slides[slideIndex].classList.add("active");
        }

        // Function to go to the next slide
        function nextSlide() {
            // This math loops back to 0 if we're at the end
            currentSlide = (currentSlide + 1) % totalSlides;
            showSlide(currentSlide);
        }

        // Function to go to the previous slide
        function prevSlide() {
            // This math loops to the end if we're at 0
            currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
            showSlide(currentSlide);
        }

        // Add click listeners to the buttons
        nextBtn.addEventListener("click", nextSlide);
        prevBtn.addEventListener("click", prevSlide);

        // --- Auto-play ---
        // This will now work because the script doesn't crash
        setInterval(nextSlide, 5000); 

    } // End of the "if" check

});