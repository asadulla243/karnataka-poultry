// Scroll reveal for feature cards
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  },
  { threshold: 0.2 }
);

document.querySelectorAll(".feature-card").forEach((card, i) => {
  card.style.opacity = "0";
  card.style.transform = "translateY(40px)";
  card.style.transition = `opacity 0.6s ease ${i * 0.12}s, transform 0.6s ease ${i * 0.12}s`;
  observer.observe(card);
});

// Subtle parallax on floating eggs
document.addEventListener("mousemove", (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 20;
  const y = (e.clientY / window.innerHeight - 0.5) * 20;
  document.querySelectorAll(".bg-eggs .egg").forEach((egg, i) => {
    const factor = (i + 1) * 0.4;
    egg.style.marginLeft = `${x * factor * 0.1}px`;
    egg.style.marginTop = `${y * factor * 0.1}px`;
  });
});