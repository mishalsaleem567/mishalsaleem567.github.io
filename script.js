// Portfolio interactions. Add your project video links when you're ready.
document.getElementById('year').textContent = new Date().getFullYear();

const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

document.querySelectorAll('.filter').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;
    document.querySelectorAll('.project-card').forEach(card => {
      card.hidden = filter !== 'all' && card.dataset.category !== filter;
    });
  });
});

const toast = document.getElementById('toast');
let toastTimer;
document.querySelectorAll('.preview-button').forEach(button => {
  button.addEventListener('click', () => {
    toast.textContent = `Add your ${button.dataset.project} video link in script.js to activate this preview.`;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
  });
});

/*
  HOW TO ADD YOUR VIDEOS LATER:
  1. Upload your video to YouTube (Unlisted is fine) or another video host.
  2. Add a thumbnail image URL and an embed URL to a project entry.
  3. Replace a placeholder card in index.html with a video iframe or update
     the project cards to use your own thumbnails and links.

  Contact details to update in index.html:
  - YOUR_EMAIL@example.com
  - 91XXXXXXXXXX (WhatsApp number with country code, digits only)
*/
