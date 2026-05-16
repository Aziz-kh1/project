document.addEventListener('DOMContentLoaded', () => {
  // Sticky Navbar
  // const navbar = document.getElementById('navbar');
  
  // window.addEventListener('scroll', () => {
  //   if (window.scrollY > 50) {
  //     navbar.classList.add('scrolled');
  //   } else {
  //     navbar.classList.remove('scrolled');
  //   }
  // });

  // Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const menuIcon = mobileMenuBtn.querySelector('.material-symbols-outlined');

  mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
    
    // if (mobileMenu.classList.contains('active')) {
    //   menuIcon.textContent = 'close';
    // } else {
    //   menuIcon.textContent = 'menu';
    // }
  });
});
// function joinUs() {

// }