window.addEventListener('scroll', function() {
    const navbar = document.getElementById('navbar');
    // Change style when scrolled more than 50px
    if (window.scrollY > 50) {
        navbar.classList.add('navbar-scrolled');
    } else {
        navbar.classList.remove('navbar-scrolled');
    }
});