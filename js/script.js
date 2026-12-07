const fadeTexts = document.querySelectorAll('.fade-text');
let currentIndex = 0;
function changeFadeText() {fadeTexts[currentIndex].classList.remove('active');
    currentIndex = (currentIndex + 1) % fadeTexts.length;
    setTimeout(function() {fadeTexts[currentIndex].classList.add('active');}, 1000);}
setInterval(changeFadeText, 4000);

const hamburger = document.querySelector('#hamburger-button');
const menu = document.querySelector('#menu');
hamburger.addEventListener('click', function() {menu.classList.toggle('active'); });

const menuLinks = document.querySelectorAll('.menu a');
menuLinks.forEach(function(link) {link.addEventListener('click', function() {menu.classList.remove('active'); }); });

const tabButtons = document.querySelectorAll('.tab-btn');
const profileContents = document.querySelectorAll('.profile .about-info');
const skillsContent = document.querySelector('.skills-tab');
function showTab(target) {tabButtons.forEach(function(btn) {btn.classList.remove('active'); });
    if (target === 'profile') {tabButtons[0].classList.add('active');
        profileContents.forEach(function(content) {content.classList.remove('profile-content-hidden'); });
        skillsContent.classList.remove('active');}
    else {tabButtons[1].classList.add('active'); profileContents.forEach(function(content)
        {content.classList.add('profile-content-hidden'); }); skillsContent.classList.add('active');}}
    tabButtons.forEach(function(button) {button.addEventListener('click', function()
        {const target = button.getAttribute('data-tab'); showTab(target); }); });

const aboutLink = document.querySelector('.menu li:first-child a');
const profileLink = document.querySelector('.profile-link a');
const skillLink = document.querySelector('.skill-link a');

aboutLink.addEventListener('click', function(event) {event.preventDefault(); showTab('profile');
    document.querySelector('#About').scrollIntoView({behavior: 'smooth'}); });
profileLink.addEventListener('click', function(event) {event.preventDefault(); showTab('profile');
    document.querySelector('.about-info').scrollIntoView({behavior: 'smooth'}); });
skillLink.addEventListener('click', function(event) {event.preventDefault(); showTab('skills');
    skillsContent.scrollIntoView({behavior: 'smooth'}); });

const swiper = new Swiper('.projects-swiper', {slidesPerView: 3, spaceBetween: 0, loop: true,
    navigation: {nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev',},
    pagination: {el: '.swiper-page', clickable: true,},
    breakpoints: {0: {slidesPerView: 1}, 600: {slidesPerView: 2}, 1024: {slidesPerView: 3}} });
