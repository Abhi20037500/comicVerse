// Browse page JavaScript

// Mobile menu toggle
function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  menu.classList.toggle('active');
}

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

// Populate filter dropdowns
function populateFilters() {
  // Publishers
  const publishers = [...new Set(comics.map(c => c.publisher))].sort();
  const publisherSelect = document.getElementById('publisher-filter');
  publishers.forEach(publisher => {
    const option = document.createElement('option');
    option.value = publisher;
    option.textContent = publisher;
    publisherSelect.appendChild(option);
  });

  // Genres
  const genres = [...new Set(comics.map(c => c.genre))].sort();
  const genreSelect = document.getElementById('genre-filter');
  genres.forEach(genre => {
    const option = document.createElement('option');
    option.value = genre;
    option.textContent = genre;
    genreSelect.appendChild(option);
  });
}

// Apply filters and sorting
function applyFilters() {
  const publisherFilter = document.getElementById('publisher-filter').value;
  const genreFilter = document.getElementById('genre-filter').value;
  const sortFilter = document.getElementById('sort-filter').value;

  let filtered = [...comics];

  // Apply publisher filter
  if (publisherFilter !== 'all') {
    filtered = filtered.filter(comic => comic.publisher === publisherFilter);
  }

  // Apply genre filter
  if (genreFilter !== 'all') {
    filtered = filtered.filter(comic => comic.genre === genreFilter);
  }

  // Apply sorting
  switch (sortFilter) {
    case 'title-asc':
      filtered.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case 'title-desc':
      filtered.sort((a, b) => b.title.localeCompare(a.title));
      break;
    case 'price-asc':
      filtered.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      filtered.sort((a, b) => b.price - a.price);
      break;
    case 'date-new':
      filtered.sort((a, b) => new Date(b.releaseDate) - new Date(a.releaseDate));
      break;
    case 'date-old':
      filtered.sort((a, b) => new Date(a.releaseDate) - new Date(b.releaseDate));
      break;
  }

  displayComics(filtered);
}

// Display comics
function displayComics(comicsToDisplay) {
  const grid = document.getElementById('comics-grid');
  const emptyState = document.getElementById('empty-state');
  const filteredCount = document.getElementById('filtered-count');

  filteredCount.textContent = comicsToDisplay.length;

  if (comicsToDisplay.length === 0) {
    grid.style.display = 'none';
    emptyState.style.display = 'block';
  } else {
    grid.style.display = 'grid';
    emptyState.style.display = 'none';
    grid.innerHTML = comicsToDisplay.map(createComicCard).join('');
  }
}

// Reset filters
function resetFilters() {
  document.getElementById('publisher-filter').value = 'all';
  document.getElementById('genre-filter').value = 'all';
  document.getElementById('sort-filter').value = 'date-new';
  applyFilters();
}

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('total-count').textContent = comics.length;
  document.getElementById('total-count-2').textContent = comics.length;
  populateFilters();
  applyFilters();
});
