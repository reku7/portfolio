function toggleMenu() {
  const menu = document.querySelector(".menu-links");
  const icon = document.querySelector(".hamburger-icon");
  menu.classList.toggle("open");
  icon.classList.toggle("open");
}

function toggleDescription(button) {
  const container = button.closest('.details-containers');
  const description = container.querySelector('.project-description');

  if (description.style.display === 'none' || description.style.display === '') {
    description.style.display = 'block';
    button.src = './assets/icons/up.png'; 
  } else {
    description.style.display = 'none';
    button.src = './assets/icons/down.png';
  }

}
const currentYear = new Date().getFullYear();
document.getElementById("year").textContent = currentYear;





