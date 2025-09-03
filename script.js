// Smooth scroll for navbar links + active highlight toggle
document.querySelectorAll('a.nav-link').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();

    // Smooth scroll
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }

    // Remove 'active' from all nav links
    document.querySelectorAll('a.nav-link').forEach(nav => {
      nav.classList.remove('active');
    });

    // Add 'active' to the clicked link
    link.classList.add('active');
  });
});

// Portfolio filtering
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    portfolioItems.forEach(item => {
      if(filter === 'all' || item.classList.contains(filter)){
        item.style.display = 'block';
      } else {
        item.style.display = 'none';
      }
    });
  });
});