
const welcomeScreen = document.getElementById('welcomeScreen');
const menuScreen = document.getElementById('menuScreen');
const categoryNav = document.getElementById('categoryNav');
const productGrid = document.getElementById('productGrid');
const categoryTitle = document.getElementById('categoryTitle');
const categoryCount = document.getElementById('categoryCount');
const menuEyebrow = document.getElementById('menuEyebrow');
const backButton = document.getElementById('backButton');

const SITE_BASE = '/barrel-cafe/';
const IMAGE_BASE = SITE_BASE + 'images/';

let currentMenu = 'cafe';
let currentCategory = 0;

function getImageUrl(imageName) {
  if (!imageName || typeof imageName !== 'string') return '';

  const fileName = imageName.trim().replace(/^\/?images\//i, '');

  return IMAGE_BASE + encodeURIComponent(fileName);
}

function preloadImages(menuKey, categoryIndex) {
  const groups = MENU_DATA[menuKey];
  if (!groups || !groups[categoryIndex]) return;

  groups[categoryIndex].items.forEach((item, index) => {
    const url = getImageUrl(item.image);

    if (!url) return;

    const image = new Image();
    image.src = url;
  });
}

function showWelcome() {
  welcomeScreen.classList.add('active');
  menuScreen.classList.remove('active');
  backButton.hidden = true;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openMenu(menuKey) {
  currentMenu = menuKey;
  currentCategory = 0;

  welcomeScreen.classList.remove('active');
  menuScreen.classList.add('active');
  backButton.hidden = false;

  renderMenu();
  preloadImages(currentMenu, 1);

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderMenu() {
  const groups = MENU_DATA[currentMenu];

  if (!groups || !groups[currentCategory]) {
    console.error('Menu category not found');
    return;
  }

  categoryNav.innerHTML = '';

  groups.forEach((group, index) => {
    const button = document.createElement('button');

    button.className = 'category-button' +
      (index === currentCategory ? ' active' : '');

    button.type = 'button';

    button.innerHTML =
      `<span class="category-icon">${group.icon}</span>` +
      `<span class="category-name">${group.name}</span>`;

    button.addEventListener('click', () => {
      currentCategory = index;
      renderMenu();
      preloadImages(currentMenu, index + 1);
    });

    categoryNav.appendChild(button);
  });

  const group = groups[currentCategory];

  categoryTitle.textContent = group.name;
  menuEyebrow.textContent = currentMenu === 'cafe'
    ? 'BARREL CAFE MENU'
    : 'BARREL RESTAURANT MENU';

  categoryCount.textContent = `${group.items.length} آیتم`;
  productGrid.innerHTML = '';

  group.items.forEach((item, index) => {
    const card = document.createElement('article');
    card.className = 'product-card';

    const imageArea = document.createElement('div');
    imageArea.className = 'product-image';

    const imageUrl = getImageUrl(item.image);

    if (imageUrl) {
      const img = document.createElement('img');

      img.src = imageUrl;
      img.alt = '';
      img.decoding = 'async';

      if (index < 4) {
        img.loading = 'eager';
        if (index === 0) img.fetchPriority = 'high';
      } else {
        img.loading = 'lazy';
      }

      img.onerror = () => {
        img.remove();

        const placeholder = document.createElement('span');
        placeholder.className = 'placeholder-icon';
        placeholder.textContent = group.icon || '☕';

        imageArea.appendChild(placeholder);
      };

      imageArea.appendChild(img);
    } else {
      const placeholder = document.createElement('span');
      placeholder.className = 'placeholder-icon';
      placeholder.textContent = group.icon || '☕';

      imageArea.appendChild(placeholder);
    }

    const content = document.createElement('div');
    content.className = 'product-content';

    const name = document.createElement('h2');
    name.className = 'product-name';
    name.textContent = item.name;

    const description = document.createElement('p');
    description.className = 'product-description';
    description.textContent = item.description || '';

    const bottom = document.createElement('div');
    bottom.className = 'product-bottom';

    const price = document.createElement('span');
    price.className = 'product-price' +
      (item.price ? '' : ' price-empty');

    price.textContent = item.price
      ? `${item.price} تومان`
      : 'قیمت: —';

    bottom.appendChild(price);
    content.append(name, description, bottom);

    card.append(imageArea, content);
    productGrid.appendChild(card);
  });
}

document.querySelectorAll('.choice-card').forEach((button) => {
  button.addEventListener('click', () => {
    openMenu(button.dataset.menu);
  });
});

document.getElementById('changeMenu')?.addEventListener('click', showWelcome);
document.getElementById('mobileChange')?.addEventListener('click', showWelcome);

backButton.addEventListener('click', showWelcome);

document.getElementById('brandHome')?.addEventListener('click', (event) => {
  event.preventDefault();
  showWelcome();
});

// Preload the first category images of both menus.
preloadImages('cafe', 0);
preloadImages('restaurant', 0);
