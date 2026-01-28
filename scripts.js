let images = [
    "screenshots/meta-1.png", "screenshots/meta-2.png", "screenshots/meta-3.png", "screenshots/meta-4.png", "screenshots/meta-5.png", "screenshots/meta-6.png",
    "Screenshots/meta-7.png", "Screenshots/meta-8.png", "Screenshots/meta-9.png", "Screenshots/meta-10.png"
]; // Liste des URLs des images
let currentIndex = 0;

function showImage(index) {
    const img = document.getElementById("carousel-image");
    img.src = images[index];
}

function prevImage() {
    currentIndex = (currentIndex === 0) ? images.length - 1 : currentIndex - 1;
    showImage(currentIndex);
}

function nextImage() {
    currentIndex = (currentIndex === images.length - 1) ? 0 : currentIndex + 1;
    showImage(currentIndex);
}

