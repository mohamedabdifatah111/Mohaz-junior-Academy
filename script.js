const menuBtn = document.getElementById('mobile-menu');
const navList = document.getElementById('nav-list');

// Toggle menu on click
menuBtn.addEventListener('click', () => {
    navList.classList.toggle('active');
});

// Auto-close menu when a link is clicked
document.querySelectorAll('nav ul li a').forEach(link => {
    link.addEventListener('click', () => {
        navList.classList.remove('active');
    });
});