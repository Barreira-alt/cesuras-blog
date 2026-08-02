const mobileBtn = document.getElementById('mobile_btn');
const mobileMenu = document.getElementById('mobile_menu');

mobileBtn.addEventListener('click', () => {

    mobileMenu.classList.toggle('active');

    const icon = mobileBtn.querySelector('i');

    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-xmark');

});