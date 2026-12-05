document.addEventListener('DOMContentLoaded', function () {
    const sliderEl = document.getElementById('popular-dishes-slider');

    if (sliderEl && typeof Splide !== 'undefined') {
        const popularSplide = new Splide('#popular-dishes-slider', {
            type: 'loop',
            perPage: 4,
            perMove: 1,
            gap: '16px',
            autoplay: true,
            interval: 3500,
            pauseOnHover: true,
            arrows: true,
            pagination: true,
            breakpoints: {
                1199: {
                    perPage: 3,
                },
                767: {
                    perPage: 2,
                    arrows: false,
                },
                480: {
                    perPage: 1,
                    arrows: false,
                },
            },
        });

        popularSplide.mount();
    }

    const wishlistButtons = document.querySelectorAll('.wishlist-btn');
    wishlistButtons.forEach(function (button) {
        button.addEventListener('click', function () {
            button.classList.toggle('active');
            const icon = button.querySelector('i');
            if (icon) {
                icon.classList.toggle('bi-heart');
                icon.classList.toggle('bi-heart-fill');
            }
        });
    });
});