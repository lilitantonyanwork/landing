document.addEventListener('DOMContentLoaded', () => {
    const menu_btn = document.querySelector('.btn__menu');
    const menu = document.querySelector('.menu');
    const menu_item = document.querySelectorAll('.menu .menu__item');
    const overlay = document.querySelector('.overlay');
    const body = document.querySelector('body');

    if (menu_btn) {
        menu_btn.addEventListener('click', function (e) {
            menu.classList.toggle('open');
            overlay.classList.toggle('open');
            body.classList.toggle('no-scroll');
        });
    }
    if (menu_item) {
        menu_item.forEach((button) =>{
                button.addEventListener('click', function (e) {
                    menu.classList.remove('open');
                    overlay.classList.remove('open');
                    body.classList.remove('no-scroll');
                });
            }
        )
    }
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                document.querySelector('.header__menu').classList.toggle('active');
            }
        });
    });
});