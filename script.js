// Get modal elements
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-description');
const modalLink = document.getElementById('modal-link');
const closeBtn = document.querySelector('.close');

// Project details
const projects = [
  {
    title: 'Expense Tracker',
    description: 'A web app to track income and expenses using HTML, CSS, and JS.',
    link: 'https://github.com/abhinavX22/-Expense-Tracker'
  },
  {
    title: 'Connectly',
    description: 'A chat app for seamless communication built with modern web technologies.',
    link: 'https://github.com/abhinavX22/Connectly'
  },
  {
    title: 'SurveySphere',
    description: 'An interactive survey platform to create and analyze surveys online.',
    link: 'https://github.com/abhinavX22/SurveySphere'
  }
];

// Attach click events to project cards
document.querySelectorAll('.project-card').forEach((card, index) => {
  card.addEventListener('click', () => {
    modal.style.display = 'block';
    modalTitle.textContent = projects[index].title;
    modalDesc.textContent = projects[index].description;
    modalLink.href = projects[index].link;
  });
});

// Close modal when 'x' is clicked
closeBtn.addEventListener('click', () => {
  modal.style.display = 'none';
});

// Close modal when clicking outside the modal
window.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.style.display = 'none';
  }
});
