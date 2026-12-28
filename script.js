// Get all gallery images
const images = document.querySelectorAll(".gallery img");

// Get lightbox elements
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

const closeBtn = document.getElementById("close");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const imageCounter = document.getElementById("image-counter");

// Store the current image index
let currentIndex = 0;

// Open lightbox when an image is clicked
images.forEach((image, index) => {

    image.addEventListener("click", function () {

        currentIndex = index;

        lightbox.style.display = "flex";

        showImage();

    });

});

// Function to show the selected image
function showImage() {

    lightboxImg.src = images[currentIndex].src;
    imageCounter.textContent =
        (currentIndex + 1) + " / " + images.length;

}

// Next button
nextBtn.addEventListener("click", function () {

    currentIndex++;

    if (currentIndex >= images.length) {
        currentIndex = 0;
    }

    showImage();

});

// Previous button
prevBtn.addEventListener("click", function () {

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }

    showImage();

});

// Close button
closeBtn.addEventListener("click", function () {

    lightbox.style.display = "none";

});

// Close when clicking outside the image
lightbox.addEventListener("click", function (event) {

    if (event.target === lightbox) {
        lightbox.style.display = "none";
    }

});
// Image Category Filtering

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

    button.addEventListener("click", function () {

        const selectedCategory = this.dataset.filter;

        // Update active button
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        // Filter images
        images.forEach(image => {

            const imageCategory = image.dataset.category;

            if (
                selectedCategory === "all" ||
                imageCategory === selectedCategory
            ) {
                image.style.display = "block";
            } else {
                image.style.display = "none";
            }

        });

    });

});
// Keyboard Navigation

document.addEventListener("keydown", function (event) {

    // Check whether lightbox is open
    if (lightbox.style.display === "flex") {

        // Move to next image
        if (event.key === "ArrowRight") {
            nextBtn.click();
        }

        // Move to previous image
        else if (event.key === "ArrowLeft") {
            prevBtn.click();
        }

        // Close lightbox
        else if (event.key === "Escape") {
            closeBtn.click();
        }

    }

});