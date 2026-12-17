document.addEventListener('DOMContentLoaded', function () {
  console.log('Portfolio chargé avec succès !');
  const links = document.querySelectorAll('nav a');
  links.forEach(link => {
    link.addEventListener('click', function (event) {
      event.preventDefault();
      document.querySelector(link.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
    });
  });
});