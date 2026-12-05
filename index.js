const bar = document.getElementById('bar');
const nav = document.getElementById('nav_bar');
const cross = document.getElementById('close');
const mainImage = document.getElementById('MainImg');
const thumbnails = document.querySelectorAll('.small-img');

if (bar && nav) {
    bar.addEventListener('click', () => {
        nav.classList.add('active');
    });
}

if (cross && nav) {
    cross.addEventListener('click', () => {
        nav.classList.remove('active');
    });
}

// Only bind gallery interactions on the product-detail page.
if (mainImage && thumbnails.length > 0) {
    thumbnails.forEach((thumbnail) => {
        thumbnail.addEventListener('click', () => {
            mainImage.src = thumbnail.src;
            mainImage.alt = thumbnail.alt;
        });
    });
}
