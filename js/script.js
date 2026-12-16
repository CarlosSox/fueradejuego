// Configuración pendiente: reemplazar por el WhatsApp oficial del negocio, solo dígitos con código de país.
const WHATSAPP_NUMBER = '50500000000'; // CAMBIAR antes de publicar
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => {
  const opened = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(opened));
  menuToggle.setAttribute('aria-label', opened ? 'Cerrar menú' : 'Abrir menú');
  menuToggle.textContent = opened ? '×' : '☰';
});
mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mainNav.classList.remove('open'); menuToggle.setAttribute('aria-expanded', 'false'); menuToggle.textContent = '☰';
}));
const cards = [...document.querySelectorAll('.product-card')];
const filterButtons = [...document.querySelectorAll('.filter-btn')];
const searchInput = document.getElementById('productSearch');
const emptyState = document.getElementById('emptyState');
let activeFilter = 'todos';
function updateProducts() {
  const term = searchInput.value.trim().toLocaleLowerCase('es');
  let visible = 0;
  cards.forEach(card => {
    const categoryMatch = activeFilter === 'todos' || card.dataset.category === activeFilter;
    const textMatch = card.dataset.name.includes(term) || card.querySelector('h3').textContent.toLocaleLowerCase('es').includes(term);
    const show = categoryMatch && textMatch;
    card.hidden = !show;
    if (show) visible++;
  });
  emptyState.hidden = visible !== 0;
}
filterButtons.forEach(button => button.addEventListener('click', () => {
  filterButtons.forEach(item => item.classList.remove('active'));
  button.classList.add('active'); activeFilter = button.dataset.filter; updateProducts();
}));
searchInput.addEventListener('input', updateProducts);
document.querySelectorAll('[data-jump]').forEach(link => link.addEventListener('click', () => {
  activeFilter = link.dataset.jump;
  filterButtons.forEach(button => button.classList.toggle('active', button.dataset.filter === activeFilter));
  updateProducts();
}));
function whatsappUrl(product = '') {
  const message = product
    ? `Hola, quiero consultar por disponibilidad de: ${product}. ¿Me pueden brindar información?`
    : 'Hola, quiero información sobre las camisetas y productos de Fuera de Juego.';
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
document.getElementById('whatsappMain').href = whatsappUrl();
document.querySelectorAll('.product-query').forEach(button => button.addEventListener('click', () => {
  window.open(whatsappUrl(button.dataset.product), '_blank', 'noopener,noreferrer');
}));
document.getElementById('year').textContent = new Date().getFullYear();
