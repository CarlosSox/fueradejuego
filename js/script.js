// Configuración pendiente: reemplazar por el WhatsApp oficial del negocio, solo dígitos con código de país.
const WHATSAPP_NUMBER = '50586595942'; // Reemplazar por el número real antes de publicar
const GOOGLE_PROFILE_URL = ''; // Pegar aquí la URL oficial del Perfil de Negocio de Google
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


// Navegación activa: ayuda a que el visitante sepa en qué sección está.
const sections = [...document.querySelectorAll('main section[id]')];
const navLinks = [...document.querySelectorAll('.main-nav a')];
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
    }
  });
}, { rootMargin: '-35% 0px -55% 0px' });
sections.forEach(section => sectionObserver.observe(section));

// Detalle rápido de producto en modal.
const productModal = document.getElementById('productModal');
const modalTitle = document.getElementById('modalTitle');
const modalCategory = document.getElementById('modalCategory');
const modalDescription = document.getElementById('modalDescription');
const modalWhatsapp = document.getElementById('modalWhatsapp');
function openProductModal(card) {
  const title = card.querySelector('h3').textContent;
  const category = card.dataset.category.toUpperCase();
  modalTitle.textContent = title;
  modalCategory.textContent = category;
  modalDescription.textContent = `${card.querySelector('p').textContent}. Consultá tallas, colores, precios y disponibilidad directamente con Fuera de Juego.`;
  modalWhatsapp.href = whatsappUrl(title);
  productModal.hidden = false;
  document.body.style.overflow = 'hidden';
  productModal.querySelector('[data-close-modal]').focus();
}
function closeProductModal() { productModal.hidden = true; document.body.style.overflow = ''; }
document.querySelectorAll('.product-card').forEach(card => {
  card.addEventListener('click', event => {
    if (!event.target.closest('.product-query')) openProductModal(card);
  });
});
document.querySelectorAll('[data-close-modal]').forEach(item => item.addEventListener('click', closeProductModal));
document.addEventListener('keydown', event => { if (event.key === 'Escape' && !productModal.hidden) closeProductModal(); });

const googleProfileLink = document.getElementById('googleProfileLink');
if (GOOGLE_PROFILE_URL) { googleProfileLink.href = GOOGLE_PROFILE_URL; }
else { googleProfileLink.addEventListener('click', event => { event.preventDefault(); alert('El equipo debe pegar aquí el enlace oficial del Perfil de Negocio de Google cuando el propietario lo confirme.'); }); }
