// Tara Computers – Shared JS

// ---- Footer year ----
document.querySelectorAll('#year').forEach((el) => {
  el.textContent = new Date().getFullYear();
});

// ---- Dark mode (Tailwind: .dark on <html>) ----
const rootEl = document.documentElement;
const darkModeToggle = document.getElementById('darkModeToggle');

function applyThemeFromStorage() {
  const saved = localStorage.getItem('tc-theme');
  if (saved === 'dark') {
    rootEl.classList.add('dark');
  } else if (saved === 'light') {
    rootEl.classList.remove('dark');
  }
}

applyThemeFromStorage();

if (darkModeToggle) {
  darkModeToggle.addEventListener('click', () => {
    const isDark = !rootEl.classList.contains('dark');
    if (isDark) {
      rootEl.classList.add('dark');
      localStorage.setItem('tc-theme', 'dark');
    } else {
      rootEl.classList.remove('dark');
      localStorage.setItem('tc-theme', 'light');
    }
  });
}

// ---- Mobile nav toggle ----
const navToggle = document.getElementById('navToggle');
const mobileNav = document.getElementById('mobileNav');

if (navToggle && mobileNav) {
  navToggle.addEventListener('click', () => {
    mobileNav.classList.toggle('hidden');
  });

  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => mobileNav.classList.add('hidden'));
  });
}

// ---- Page type ----
const pageType = rootEl.getAttribute('data-page');

// Global products data (local copy)
let productsData = [];
const API_BASE_URL = 'http://localhost:8080/api';

// Listen for data ready event (ATTACH FIRST)
document.addEventListener('productsDataLoaded', function (e) {
  productsData = e.detail.products || [];

  // Initialize page-specific functionality
  if (pageType === 'products') {
    initProductsPage();
  } else if (pageType === 'product-detail') {
    initProductDetailPage();
  } else if (pageType === 'home') {
    initHomePage();
  }
});

// Helper function to initialize products data from API (with pagination support)
async function initProductsData() {
  try {
    // Use /all endpoint for backward compatibility (loads first 1000 products)
    // For better performance with 100+ products, consider using paginated endpoint
    const response = await fetch(`${API_BASE_URL}/products/all`);
    if (response.ok) {
      const data = await response.json();
      // Map API data to match existing structure (convert id from number to string for compatibility)
      productsData = data.map(p => ({
        ...p,
        id: p.id.toString(), // Convert numeric id to string for compatibility with existing code
        reviews: p.reviews || []
      }));
      onDataLoaded();
    } else {
      console.error('Failed to load products from API');
      // Fallback: try to use local data if available
      if (typeof window.productsData !== 'undefined' && window.productsData.length > 0) {
        productsData = window.productsData;
        onDataLoaded();
      }
    }
  } catch (error) {
    console.error('Error loading products:', error);
    // Fallback: try to use local data if available
    if (typeof window.productsData !== 'undefined' && window.productsData.length > 0) {
      productsData = window.productsData;
      onDataLoaded();
    }
  }
}

// Function called when data is loaded
function onDataLoaded() {
  // Dispatch custom event
  const event = new CustomEvent('productsDataLoaded', {
    detail: { products: productsData }
  });
  document.dispatchEvent(event);
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', function () {
    initProductsData();
  });
} else {
  initProductsData();
}

// ---- Helper: price formatter ----
function formatPrice(num) {
  return '₹' + num.toLocaleString('en-IN');
}

// ---- Wishlist / favourite toggle (UI only) ----
function attachWishlistHandlers(scope = document) {
  scope.querySelectorAll('.wishlist-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      btn.classList.toggle('active');
    });
  });
}

attachWishlistHandlers();

// ---------------- Products Page ----------------
function initProductsPage() {
  // Ensure we have products data before initializing
  if (!productsData || productsData.length === 0) {
    setTimeout(initProductsPage, 100);
    return;
  }

  // Get elements
  const categoryList = document.getElementById('categoryList');
  const brandFilter = document.getElementById('brandFilter');
  const priceFilter = document.getElementById('priceFilter');
  const priceFilterValue = document.getElementById('priceFilterValue');
  const ratingFilter = document.getElementById('ratingFilter');
  const inStockFilter = document.getElementById('inStockFilter');
  const typeFilter = document.getElementById('typeFilter');
  const clearFiltersBtn = document.getElementById('clearFiltersBtn');

  // Use desktop or mobile search (whichever exists)
  const productSearch =
    document.getElementById('productSearch') ||
    document.getElementById('productSearchMobile');

  const productsGrid = document.getElementById('productsGrid');
  const resultCount = document.getElementById('resultCount');

  const gridViewBtn = document.getElementById('gridViewBtn');
  const listViewBtn = document.getElementById('listViewBtn');

  if (
    !categoryList ||
    !brandFilter ||
    !priceFilter ||
    !ratingFilter ||
    !inStockFilter ||
    !typeFilter ||
    !productsGrid ||
    !resultCount
  ) {
    return;
  }

  // Initialize the products page
  let currentCategory = 'Laptops';

  // Check if there's a hash in the URL to set the initial category
  const hash = window.location.hash.substring(1);
  if (hash) {
    currentCategory = hash;
  }

  // Category click handling
  categoryList.querySelectorAll('li[data-category]').forEach((item) => {
    item.addEventListener('click', () => {
      categoryList.querySelectorAll('li').forEach((el) => el.classList.remove('active'));
      item.classList.add('active');
      currentCategory = item.dataset.category;
      populateBrandFilter();
      renderProducts();
    });
  });

  function populateBrandFilter() {
    const brands = Array.from(
      new Set(productsData.filter((p) => p.category === currentCategory).map((p) => p.brand))
    ).sort();

    brandFilter.innerHTML = '<option value="">All brands</option>';
    brands.forEach((b) => {
      const opt = document.createElement('option');
      opt.value = b;
      opt.textContent = b;
      brandFilter.appendChild(opt);
    });
  }

  function renderProducts() {
    const maxPrice = Number(priceFilter.value || 120000);
    const minRating = Number(ratingFilter.value || 0);
    const brand = brandFilter.value;
    const search = (productSearch?.value || '').toLowerCase();
    const type = typeFilter.value;
    const onlyInStock = inStockFilter.checked;

    let filtered = productsData.filter((p) => p.category === currentCategory);

    filtered = filtered.filter((p) => p.price <= maxPrice);
    if (minRating) filtered = filtered.filter((p) => p.rating >= minRating);
    if (brand) filtered = filtered.filter((p) => p.brand === brand);
    if (type) filtered = filtered.filter((p) => p.type === type);
    if (onlyInStock) filtered = filtered.filter((p) => p.inStock);

    if (search) {
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(search) ||
          p.meta.toLowerCase().includes(search) ||
          p.brand.toLowerCase().includes(search)
      );
    }

    resultCount.textContent = `Showing ${filtered.length} product${
      filtered.length !== 1 ? 's' : ''
    }`;

    productsGrid.innerHTML = '';

    filtered.forEach((p) => {
      const card = document.createElement('article');
      card.className = 'product-card';
      card.dataset.productId = p.id;

      const inStockBadge = p.inStock ? 'In stock' : 'Out of stock';

      card.innerHTML = `
        <span class="badge">${p.brand}</span>
        <button class="wishlist-btn" type="button">
          <i class="fa-regular fa-heart"></i>
        </button>
        <div class="product-thumb" style="background-image:url('${p.image}');"></div>
        <h3>${p.name}</h3>
        <p class="product-meta">${p.meta}</p>
        <p class="small muted">
          <span>${p.type}</span> • <span>${inStockBadge}</span> • <span>${p.rating.toFixed(1)}★</span>
        </p>
        <div class="product-bottom">
          <div>
            <span class="price">${formatPrice(p.price)}</span>
          </div>
          <button class="btn-sm">View Details</button>
        </div>
      `;

      // Clicking the card opens detail page
      card.addEventListener('click', () => {
        window.location.href = `product-detail.html?id=${encodeURIComponent(p.id)}`;
      });

      productsGrid.appendChild(card);
    });

    // Wishlist toggle
    attachWishlistHandlers(productsGrid);

    // Add WhatsApp functionality to product cards
    productsGrid.querySelectorAll('.product-card[data-product-id]').forEach((card) => {
      const productId = card.getAttribute('data-product-id');
      if (!productId) return;

      const viewDetailsBtn = card.querySelector('.btn-sm');

      if (viewDetailsBtn) {
        viewDetailsBtn.addEventListener('click', (e) => {
          e.stopPropagation();

          const product = productsData.find((p) => p.id === productId);
          if (!product) return;

          const message = `Hello, I'm interested in purchasing: ${product.name}\n\nProduct Details:\n- Category: ${product.category}\n- Brand: ${product.brand}\n- Type: ${product.type}\n- Price: ${formatPrice(
            product.price
          )}\n- Specifications: ${
            product.meta
          }\n\nPlease let me know the availability and next steps for the purchase.`;

          const encodedMessage = encodeURIComponent(message);
          const whatsappUrl = `https://wa.me/919999999999?text=${encodedMessage}`;
          window.open(whatsappUrl, '_blank');
        });
      }
    });
  }

  // Filter events
  [brandFilter, ratingFilter, typeFilter, inStockFilter].forEach((el) =>
    el.addEventListener('change', renderProducts)
  );

  if (priceFilter && priceFilterValue) {
    const updatePriceLabel = () => {
      const val = Number(priceFilter.value || 0);
      priceFilterValue.textContent = `₹${val.toLocaleString('en-IN')}`;
    };
    priceFilter.addEventListener('input', () => {
      updatePriceLabel();
      renderProducts();
    });
    updatePriceLabel();
  }

  if (clearFiltersBtn) {
    clearFiltersBtn.addEventListener('click', () => {
      brandFilter.value = '';
      priceFilter.value = '120000';
      ratingFilter.value = '';
      inStockFilter.checked = true;
      typeFilter.value = '';
      if (productSearch) productSearch.value = '';
      renderProducts();
    });
  }

  if (productSearch) {
    let searchTimeout;
    productSearch.addEventListener('input', () => {
      clearTimeout(searchTimeout);
      searchTimeout = setTimeout(renderProducts, 200);
    });
  }

  if (gridViewBtn && listViewBtn && productsGrid) {
    gridViewBtn.addEventListener('click', () => {
      gridViewBtn.classList.add('active');
      listViewBtn.classList.remove('active');
      productsGrid.style.display = 'grid';
    });
    listViewBtn.addEventListener('click', () => {
      listViewBtn.classList.add('active');
      gridViewBtn.classList.remove('active');
      productsGrid.style.display = 'block';
    });
  }

  // Initial setup
  const activeCategoryItem = categoryList.querySelector(`li[data-category="${currentCategory}"]`);
  if (activeCategoryItem) {
    categoryList.querySelectorAll('li').forEach((el) => el.classList.remove('active'));
    activeCategoryItem.classList.add('active');
  }

  populateBrandFilter();
  renderProducts();
}

// ---------------- Product Detail Page ----------------
async function initProductDetailPage() {
  if (!productsData || productsData.length === 0) {
    setTimeout(initProductDetailPage, 100);
    return;
  }

  const params = new URLSearchParams(window.location.search);
  const productId = params.get('id');

  // Try to find product in local data, or fetch from API if not found
  let product = productsData.find((p) => p.id === productId || p.id.toString() === productId);
  
  // If product not found locally, try fetching from API
  if (!product && productId) {
    try {
      const response = await fetch(`${API_BASE_URL}/products/${productId}`);
      if (response.ok) {
        const data = await response.json();
        product = {
          ...data,
          id: data.id.toString(),
          reviews: data.reviews || []
        };
      }
    } catch (error) {
      console.error('Error fetching product:', error);
    }
  }

  if (!product) {
    window.location.href = 'products.html';
    return;
  }

  // Get all the elements
  const breadcrumbName = document.getElementById('breadcrumbProductName');
  const detailName = document.getElementById('detailName');
  const detailShortMeta = document.getElementById('detailShortMeta');
  const detailStars = document.getElementById('detailStars');
  const detailRatingText = document.getElementById('detailRatingText');
  const detailAvailability = document.getElementById('detailAvailability');
  const detailPrice = document.getElementById('detailPrice');
  const detailPriceNote = document.getElementById('detailPriceNote');
  const detailCategory = document.getElementById('detailCategory');
  const detailType = document.getElementById('detailType');
  const detailBrand = document.getElementById('detailBrand');
  const detailDescriptionText = document.getElementById('detailDescriptionText');
  const detailFeaturesList = document.getElementById('detailFeaturesList');
  const reviewSummaryScore = document.getElementById('reviewSummaryScore');
  const reviewSummaryStars = document.getElementById('reviewSummaryStars');
  const reviewSummaryCount = document.getElementById('reviewSummaryCount');
  const relatedProductsContainer = document.getElementById('relatedProducts');

  // Photo gallery elements
  const mainImage = document.getElementById('mainImage');
  const thumbnailsContainer = document.getElementById('thumbnailsContainer');

  const starStr =
    '★'.repeat(Math.floor(product.rating)) + '☆'.repeat(5 - Math.floor(product.rating));

  if (breadcrumbName) breadcrumbName.textContent = product.name;
  if (detailName) detailName.textContent = product.name;
  if (detailShortMeta) detailShortMeta.textContent = product.meta;
  if (detailStars) detailStars.textContent = starStr;
  if (detailRatingText) detailRatingText.textContent = `${product.rating.toFixed(1)} out of 5`;
  if (detailAvailability) {
    detailAvailability.textContent = product.inStock ? 'In stock' : 'Out of stock';
    detailAvailability.className = product.inStock
      ? 'inline-flex items-center rounded-full px-2.5 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200 text-xs'
      : 'inline-flex items-center rounded-full px-2.5 py-1 bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-200 text-xs';
  }
  if (detailPrice) detailPrice.textContent = formatPrice(product.price);
  if (detailPriceNote) {
    detailPriceNote.textContent = product.inStock ? 'Price inclusive of all taxes' : '';
  }
  if (detailCategory) detailCategory.textContent = product.category;
  if (detailType) detailType.textContent = product.type;
  if (detailBrand) detailBrand.textContent = product.brand;
  if (detailDescriptionText) {
    detailDescriptionText.textContent = `The ${product.name} is a high-quality ${product.type.toLowerCase()} from ${
      product.brand
    }. It comes with ${product.meta.toLowerCase()} and is perfect for your needs.`;
  }

  // Features list from meta string
  if (detailFeaturesList) {
    detailFeaturesList.innerHTML = '';
    const parts = product.meta.split('•').map((s) => s.trim());
    parts.forEach((part) => {
      if (!part) return;
      const li = document.createElement('li');
      li.textContent = part;
      detailFeaturesList.appendChild(li);
    });
  }

  // Photo gallery functionality
  if (mainImage && thumbnailsContainer && product.images) {
    // Set the main image
    mainImage.src = product.images[0];
    mainImage.alt = product.name;

    // Create thumbnails
    thumbnailsContainer.innerHTML = '';
    product.images.forEach((imgSrc, index) => {
      const thumb = document.createElement('div');
      thumb.className = `size-10 rounded-md cursor-pointer border-2 ${
        index === 0 ? 'border-white' : 'border-transparent'
      } bg-cover bg-center`;
      thumb.style.backgroundImage = `url('${imgSrc}')`;
      thumb.addEventListener('click', () => {
        mainImage.src = imgSrc;
        // Update active thumbnail
        document.querySelectorAll('#thumbnailsContainer div').forEach((t, i) => {
          t.className = `size-10 rounded-md cursor-pointer border-2 ${
            i === index ? 'border-white' : 'border-transparent'
          } bg-cover bg-center`;
        });
      });
      thumbnailsContainer.appendChild(thumb);
    });
  }

  // Reviews functionality
  function renderReviews() {
    // Reviews summary
    if (reviewSummaryScore) reviewSummaryScore.textContent = product.rating.toFixed(1);
    if (reviewSummaryStars) reviewSummaryStars.textContent = starStr;

    // Count reviews
    const reviewCount = product.reviews ? product.reviews.length : 0;
    if (reviewSummaryCount) {
      reviewSummaryCount.textContent =
        reviewCount > 0
          ? `Based on ${reviewCount} review${reviewCount !== 1 ? 's' : ''}`
          : 'No reviews yet';
    }

    // Render individual reviews
    const reviewsContainer = document.querySelector('.space-y-3 > div:last-child');
    if (reviewsContainer && product.reviews) {
      reviewsContainer.innerHTML = '';

      if (product.reviews.length === 0) {
        const noReviews = document.createElement('p');
        noReviews.className = 'text-gray-500 dark:text-gray-400 text-sm';
        noReviews.textContent = 'No reviews yet. Be the first to review this product!';
        reviewsContainer.appendChild(noReviews);
      } else {
        product.reviews.forEach((review) => {
          const reviewElement = document.createElement('article');
          reviewElement.className =
            'rounded-xl bg-white dark:bg-gray-900/70 border border-gray-200 dark:border-gray-800 p-4 text-sm';

          // Generate initials from user name
          const nameParts = review.userName.split(' ');
          const initials = nameParts.map((part) => part.charAt(0).toUpperCase()).join('');

          // Generate star rating
          const fullStars = '★'.repeat(review.rating);
          const emptyStars = '☆'.repeat(5 - review.rating);

          reviewElement.innerHTML = `
            <div class="flex items-center justify-between mb-1">
              <div class="flex items-center gap-2">
                <div class="flex items-center justify-center size-8 rounded-full bg-primary/10 text-xs font-semibold text-primary">
                  ${initials}
                </div>
                <div>
                  <p class="font-semibold text-sm">${review.userName}</p>
                  <p class="text-[11px] text-gray-500 dark:text-gray-400">Verified purchase</p>
                </div>
              </div>
              <div class="flex items-center gap-1 text-yellow-500 text-xs">
                ${fullStars}${emptyStars}
              </div>
            </div>
            <p class="text-gray-600 dark:text-gray-300 mt-2">
              ${review.comment}
            </p>
            <p class="text-[11px] text-gray-500 dark:text-gray-400 mt-2">
              Posted on ${new Date(review.date).toLocaleDateString()}
            </p>
          `;

          reviewsContainer.appendChild(reviewElement);
        });
      }
    }
  }

  // Call renderReviews to display existing reviews
  renderReviews();

  // Related products (same category)
  if (relatedProductsContainer) {
    const related = productsData
      .filter((p) => p.category === product.category && p.id !== product.id)
      .slice(0, 3);

    relatedProductsContainer.innerHTML = '';

    related.forEach((p) => {
      const card = document.createElement('article');
      card.className = 'product-card';
      card.dataset.productId = p.id;

      card.innerHTML = `
        <span class="badge">${p.brand}</span>
        <button class="wishlist-btn" type="button">
          <i class="fa-regular fa-heart"></i>
        </button>
        <div class="product-thumb" style="background-image:url('${p.image}');"></div>
        <h3>${p.name}</h3>
        <p class="product-meta">${p.meta}</p>
        <div class="product-bottom">
          <div>
            <span class="price">${formatPrice(p.price)}</span>
          </div>
          <button class="btn-sm">View</button>
        </div>
      `;

      card.addEventListener('click', () => {
        window.location.href = `product-detail.html?id=${encodeURIComponent(p.id)}`;
      });

      relatedProductsContainer.appendChild(card);
    });

    attachWishlistHandlers(relatedProductsContainer);

    // WhatsApp on related product cards
    relatedProductsContainer
      .querySelectorAll('.product-card[data-product-id]')
      .forEach((card) => {
        const pid = card.getAttribute('data-product-id');
        if (!pid) return;

        const viewBtn = card.querySelector('.btn-sm');

        if (viewBtn) {
          viewBtn.addEventListener('click', (e) => {
            e.stopPropagation();

            const prod = productsData.find((p) => p.id === pid);
            if (!prod) return;

            const message = `Hello, I'm interested in purchasing: ${prod.name}\n\nProduct Details:\n- Category: ${prod.category}\n- Brand: ${prod.brand}\n- Type: ${prod.type}\n- Price: ${formatPrice(
              prod.price
            )}\n- Specifications: ${
              prod.meta
            }\n\nPlease let me know the availability and next steps for the purchase.`;

            const encodedMessage = encodeURIComponent(message);
            const whatsappUrl = `https://wa.me/919999999999?text=${encodedMessage}`;
            window.open(whatsappUrl, '_blank');
          });
        }
      });
  }

  // WhatsApp button functionality
  const whatsappBtn = document.getElementById('whatsappBtn');
  if (whatsappBtn) {
    whatsappBtn.addEventListener('click', () => {
      const message = `Hello, I'm interested in purchasing: ${product.name}\n\nProduct Details:\n- Category: ${product.category}\n- Brand: ${product.brand}\n- Type: ${product.type}\n- Price: ${formatPrice(
        product.price
      )}\n- Specifications: ${
        product.meta
      }\n\nMy contact details:\n- Name: [Please enter your name]\n- Phone: [Please enter your phone number]\n- Email: [Please enter your email]\n\nPlease let me know the availability and next steps for the purchase.`;

      const encodedMessage = encodeURIComponent(message);
      const whatsappUrl = `https://wa.me/919999999999?text=${encodedMessage}`;
      window.open(whatsappUrl, '_blank');
    });
  }

  // Review submission functionality
  const reviewForm = document.getElementById('reviewForm');
  const ratingStars = document.getElementById('ratingStars');
  const reviewRating = document.getElementById('reviewRating');

  if (ratingStars) {
    const stars = ratingStars.querySelectorAll('.star');

    stars.forEach((star) => {
      star.addEventListener('click', () => {
        const rating = parseInt(star.getAttribute('data-rating'), 10);

        stars.forEach((s) => {
          const starRating = parseInt(s.getAttribute('data-rating'), 10);
          s.textContent = starRating <= rating ? '★' : '☆';
        });

        if (reviewRating) {
          reviewRating.value = rating;
        }
      });
    });
  }

  if (reviewForm) {
    reviewForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Get form values
      const reviewerName = document.getElementById('reviewerName').value;
      const rating = parseInt(reviewRating.value);
      const reviewText = document.getElementById('reviewText').value;

      // Validate form
      if (!reviewerName || !rating || rating === 0 || !reviewText) {
        alert('Please fill in all fields and select a rating.');
        return;
      }

      // Create new review object
      const newReview = {
        id: Date.now(), // Simple ID generation
        userName: reviewerName,
        rating: rating,
        date: new Date().toISOString().split('T')[0], // YYYY-MM-DD format
        comment: reviewText
      };

      // Add review to product
      if (!product.reviews) {
        product.reviews = [];
      }
      product.reviews.push(newReview);

      // Update product rating
      const totalRating = product.reviews.reduce((sum, review) => sum + review.rating, 0);
      product.rating = totalRating / product.reviews.length;

      // Reset form
      reviewForm.reset();

      // Reset stars
      if (ratingStars) {
        const stars = ratingStars.querySelectorAll('.star');
        stars.forEach((s) => {
          s.textContent = '☆';
        });
      }

      // Re-render reviews
      renderReviews();

      // Show confirmation
      alert('Thank you for your review!');
    });
  }
}

// ---------------- Home Page ----------------
function initHomePage() {
  function initDealCards() {
    document.querySelectorAll('.product-card[data-product-id]').forEach((card) => {
      const productId = card.getAttribute('data-product-id');
      if (!productId) return;

      const whatsappBtn = card.querySelector('.wishlist-btn');

      if (whatsappBtn) {
        whatsappBtn.addEventListener('click', (e) => {
          e.stopPropagation();

          const product = productsData.find((p) => p.id === productId);
          if (!product) return;

          const message = `Hello, I'm interested in purchasing: ${product.name}\n\nProduct Details:\n- Category: ${product.category}\n- Brand: ${product.brand}\n- Type: ${product.type}\n- Price: ${formatPrice(
            product.price
          )}\n- Specifications: ${
            product.meta
          }\n\nPlease let me know the availability and next steps for the purchase.`;

          const encodedMessage = encodeURIComponent(message);
          const whatsappUrl = `https://wa.me/919999999999?text=${encodedMessage}`;
          window.open(whatsappUrl, '_blank');
        });
      }

      card.addEventListener('click', (e) => {
        if (e.target.closest('.wishlist-btn')) return;
        window.location.href = `product-detail.html?id=${encodeURIComponent(productId)}`;
      });
    });
  }

  if (productsData && productsData.length > 0) {
    initDealCards();
  } else {
    document.addEventListener('productsDataLoaded', initDealCards);
  }
}

// ---- Contact Page WhatsApp Button ----
if (pageType === 'contact') {
  const whatsappContactBtn = document.getElementById('whatsappContactBtn');
  if (whatsappContactBtn) {
    whatsappContactBtn.addEventListener('click', () => {
      const name = document.querySelector('input[type="text"]').value || '[Name not provided]';
      const phone = document.querySelector('input[type="tel"]').value || '[Phone not provided]';
      const email = document.querySelector('input[type="email"]').value || '[Email not provided]';
      const message = document.querySelector('textarea').value || '[No message provided]';

      const whatsappMessage = `Hello, I'd like to get in touch with Tara Computers.\n\nMy details:\n- Name: ${name}\n- Phone: ${phone}\n- Email: ${email}\n\nMessage:\n${message}`;

      const encodedMessage = encodeURIComponent(whatsappMessage);
      const whatsappUrl = `https://wa.me/919999999999?text=${encodedMessage}`;
      window.open(whatsappUrl, '_blank');
    });
  }
}
