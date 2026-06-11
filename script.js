document.addEventListener('mousemove', (e) => {
  const scene = document.querySelector('.world-scene');
  const x = (window.innerWidth / 2 - e.clientX) / 45;
  const y = (window.innerHeight / 2 - e.clientY) / 45;
  scene.style.transform = `rotateY(${x}deg) rotateX(${-y}deg)`;
});

const cards = document.querySelectorAll('.card, .project');
cards.forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.transform = `rotateY(${(x - rect.width/2)/18}deg) rotateX(${-(y - rect.height/2)/18}deg) translateY(-10px)`;
  });
  card.addEventListener('mouseleave', () => card.style.transform = '');
});
