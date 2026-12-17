// Simple Header Navigation
// Marks the clicked navigation link as active, and keeps the active
// link in sync while scrolling through the sections.

var links = document.querySelectorAll('.nav-link');
var sections = document.querySelectorAll('main section');

function setActive(id) {
  links.forEach(function (link) {
    if (link.getAttribute('href') === '#' + id) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

links.forEach(function (link) {
  link.addEventListener('click', function () {
    setActive(link.getAttribute('href').slice(1));
  });
});

window.addEventListener('scroll', function () {
  var current = sections[0].id;

  sections.forEach(function (section) {
    if (window.scrollY >= section.offsetTop - 120) {
      current = section.id;
    }
  });

  setActive(current);
});
