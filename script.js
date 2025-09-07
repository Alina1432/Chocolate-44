const burger = document.getElementById("burger");
const mobileMenu = document.getElementById("mobileMenu");
const closeMenu = document.getElementById("closeMenu");

burger.addEventListener("click", () => {
  mobileMenu.classList.add("active");
});

closeMenu.addEventListener("click", () => {
  mobileMenu.classList.remove("active");
});




document.querySelector('.treat_scroll').addEventListener('click', function(e) {
  e.preventDefault();
  window.scrollTo({
    top: document.body.scrollHeight,
    behavior: 'smooth'
  });
});





document.querySelectorAll('.chocolate-item').forEach(item => {
  const img = item.querySelector('img');
  const text = item.querySelector('.hover-text');
  
  img.addEventListener('mouseover', () => text.style.display = 'block');
  img.addEventListener('mouseout', () => text.style.display = 'none');
});