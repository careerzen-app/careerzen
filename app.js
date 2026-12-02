document.getElementById('year')?.append(String(new Date().getFullYear()));
const menuButton=document.querySelector('.menu-toggle');
menuButton?.addEventListener('click',()=>{const header=document.querySelector('.site-header');const opened=header.classList.toggle('menu-open');menuButton.setAttribute('aria-expanded',String(opened));});
document.querySelectorAll('.site-header nav a').forEach(link=>link.addEventListener('click',()=>{document.querySelector('.site-header')?.classList.remove('menu-open');menuButton?.setAttribute('aria-expanded','false');}));
