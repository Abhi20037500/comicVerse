// Homepage JavaScript

// Mobile menu toggle
function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  menu.classList.toggle('active');
}

// Carousel functionality
let currentSlide = 0;
const slides = document.querySelectorAll('.carousel-slide');
const indicators = document.querySelectorAll('.carousel-indicator');
const totalSlides = slides.length;

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.remove('active', 'prev');
    if (i === index) {
      slide.classList.add('active');
    } else if (i < index) {
      slide.classList.add('prev');
    }
  });
  
  indicators.forEach((indicator, i) => {
    indicator.classList.toggle('active', i === index);
  });
  
  currentSlide = index;
}

function nextSlide() {
  const next = (currentSlide + 1) % totalSlides;
  showSlide(next);
}

function prevSlide() {
  const prev = (currentSlide - 1 + totalSlides) % totalSlides;
  showSlide(prev);
}

function goToSlide(index) {
  showSlide(index);
}

// Auto-advance carousel
let carouselInterval = setInterval(nextSlide, 5000);

// Reset interval on manual navigation
document.querySelector('.hero-carousel').addEventListener('click', () => {
  clearInterval(carouselInterval);
  carouselInterval = setInterval(nextSlide, 5000);
});

// Create comic card HTML
function createComicCard(comic) {
  return `
    <div class="comic-card">
      <a href="comic-detail.html?id=${comic.id}">
        <div class="comic-cover">
          <img src="${comic.coverImage}" alt="${comic.title}">
          <div class="comic-overlay"></div>
          ${comic.popular ? `
            <div class="comic-badge badge-popular">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
              Popular
            </div>
          ` : ''}
          ${comic.featured ? `
            <div class="comic-badge badge-featured">Featured</div>
          ` : ''}
        </div>
        <div class="comic-info">
          <div class="comic-header">
            <div class="comic-title">
              <h3>${comic.title}</h3>
              <p class="comic-publisher">${comic.publisher}</p>
            </div>
            <div class="comic-price">$${comic.price.toFixed(2)}</div>
          </div>
          <p class="comic-description">${comic.description}</p>
          <span class="comic-genre">${comic.genre}</span>
        </div>
      </a>
      <div style="padding: 0 1rem 1rem;">
        <button class="add-to-cart" onclick="handleAddToCart(event, '${comic.id}')">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          Add to Cart
        </button>
      </div>
    </div>
  `;
}

// Handle add to cart
function handleAddToCart(event, comicId) {
  event.preventDefault();
  event.stopPropagation();
  const comic = comics.find(c => c.id === comicId);
  if (comic) {
    addToCart(comic);
  }
}

// Load new releases
function loadNewReleases() {
  const sortedComics = [...comics].sort((a, b) => 
    new Date(b.releaseDate) - new Date(a.releaseDate)
  );
  const newReleases = sortedComics.slice(0, 4);
  const grid = document.getElementById('new-releases-grid');
  grid.innerHTML = newReleases.map(createComicCard).join('');
}

// Load popular comics
function loadPopularComics() {
  const popularComics = comics.filter(comic => comic.popular).slice(0, 4);
  const grid = document.getElementById('popular-grid');
  grid.innerHTML = popularComics.map(createComicCard).join('');
}

// Load publisher spotlights
function loadPublishers() {
  const publishers = [
    { name: 'Marvel', count: comics.filter(c => c.publisher === 'Marvel').length },
    { name: 'DC', count: comics.filter(c => c.publisher === 'DC').length },
    { name: 'Image', count: comics.filter(c => c.publisher === 'Image').length },
    { name: 'Dark Horse', count: comics.filter(c => c.publisher === 'Dark Horse').length }
  ];
  
  const grid = document.getElementById('publisher-grid');
  grid.innerHTML = publishers.map(publisher => `
    <div class="publisher-card" onclick="window.location.href='browse.html'">
      <h3>${publisher.name}</h3>
      <p>${publisher.count} ${publisher.count === 1 ? 'Comic' : 'Comics'}</p>
    </div>
  `).join('');
}

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
  loadNewReleases();
  loadPopularComics();
  loadPublishers();
});
