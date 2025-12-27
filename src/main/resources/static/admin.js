// Admin Panel JavaScript

const API_BASE_URL = 'http://localhost:8080/api';
let authToken = localStorage.getItem('adminToken');
let currentUser = localStorage.getItem('adminUsername');

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    checkAuth();
    setupEventListeners();
});

function checkAuth() {
    if (authToken && currentUser) {
        showAdminPanel();
        loadProducts();
    } else {
        showLogin();
    }
}

function setupEventListeners() {
    // Login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    // Logout button
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }

    // Tabs
    const productsTab = document.getElementById('productsTab');
    const dealsTab = document.getElementById('dealsTab');
    const productsSection = document.getElementById('productsSection');
    const dealsSection = document.getElementById('dealsSection');

    if (productsTab && dealsTab && productsSection && dealsSection) {
        productsTab.addEventListener('click', () => {
            productsTab.classList.add('border-primary', 'text-primary');
            productsTab.classList.remove('text-gray-600', 'dark:text-gray-400');
            dealsTab.classList.remove('border-primary', 'text-primary');
            dealsTab.classList.add('text-gray-600', 'dark:text-gray-400');
            productsSection.classList.remove('hidden');
            dealsSection.classList.add('hidden');
        });

        dealsTab.addEventListener('click', () => {
            dealsTab.classList.add('border-primary', 'text-primary');
            dealsTab.classList.remove('text-gray-600', 'dark:text-gray-400');
            productsTab.classList.remove('border-primary', 'text-primary');
            productsTab.classList.add('text-gray-600', 'dark:text-gray-400');
            dealsSection.classList.remove('hidden');
            productsSection.classList.add('hidden');
            loadDeals();
        });
    }

    // Add product button
    const addProductBtn = document.getElementById('addProductBtn');
    if (addProductBtn) {
        addProductBtn.addEventListener('click', () => openProductModal());
    }

    // Modal controls
    const closeModal = document.getElementById('closeModal');
    const cancelBtn = document.getElementById('cancelBtn');
    const productModal = document.getElementById('productModal');
    
    if (closeModal) closeModal.addEventListener('click', () => productModal.classList.add('hidden'));
    if (cancelBtn) cancelBtn.addEventListener('click', () => productModal.classList.add('hidden'));
    
    if (productModal) {
        productModal.addEventListener('click', (e) => {
            if (e.target === productModal) {
                productModal.classList.add('hidden');
            }
        });
    }

    // Product form
    const productForm = document.getElementById('productForm');
    if (productForm) {
        productForm.addEventListener('submit', handleProductSubmit);
    }
}

async function handleLogin(e) {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const errorDiv = document.getElementById('loginError');

    try {
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ username, password }),
        });

        if (response.ok) {
            const data = await response.json();
            authToken = data.token;
            currentUser = data.username;
            localStorage.setItem('adminToken', authToken);
            localStorage.setItem('adminUsername', currentUser);
            showAdminPanel();
            loadProducts();
            errorDiv.classList.add('hidden');
        } else {
            errorDiv.textContent = 'Invalid username or password';
            errorDiv.classList.remove('hidden');
        }
    } catch (error) {
        errorDiv.textContent = 'Login failed. Please try again.';
        errorDiv.classList.remove('hidden');
    }
}

function handleLogout() {
    authToken = null;
    currentUser = null;
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUsername');
    showLogin();
}

function showLogin() {
    document.getElementById('loginContainer').classList.remove('hidden');
    document.getElementById('adminPanel').classList.add('hidden');
}

function showAdminPanel() {
    document.getElementById('loginContainer').classList.add('hidden');
    document.getElementById('adminPanel').classList.remove('hidden');
    document.getElementById('adminUsername').textContent = currentUser;
}

async function loadProducts() {
    try {
        const response = await fetch(`${API_BASE_URL}/admin/products`, {
            headers: {
                'Authorization': `Bearer ${authToken}`,
            },
        });

        if (response.ok) {
            const products = await response.json();
            renderProducts(products);
        } else if (response.status === 401) {
            handleLogout();
        }
    } catch (error) {
        console.error('Error loading products:', error);
    }
}

function renderProducts(products) {
    const tbody = document.getElementById('productsTableBody');
    tbody.innerHTML = '';

    products.forEach(product => {
        const tr = document.createElement('tr');
        tr.className = 'hover:bg-gray-50 dark:hover:bg-gray-800/50';
        tr.innerHTML = `
            <td class="px-4 py-3 text-sm">${product.id}</td>
            <td class="px-4 py-3 text-sm font-medium">${product.name}</td>
            <td class="px-4 py-3 text-sm">${product.category}</td>
            <td class="px-4 py-3 text-sm">${product.brand}</td>
            <td class="px-4 py-3 text-sm">₹${product.price.toLocaleString('en-IN')}</td>
            <td class="px-4 py-3 text-sm">
                <span class="inline-flex items-center rounded-full px-2 py-1 text-xs ${
                    product.inStock ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200' : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-200'
                }">
                    ${product.inStock ? 'In Stock' : 'Out of Stock'}
                </span>
            </td>
            <td class="px-4 py-3 text-sm">
                <div class="flex gap-2">
                    <button onclick="editProduct(${product.id})" class="text-primary hover:underline">Edit</button>
                    <button onclick="deleteProduct(${product.id})" class="text-red-500 hover:underline">Delete</button>
                </div>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function openProductModal(product = null) {
    const modal = document.getElementById('productModal');
    const form = document.getElementById('productForm');
    const modalTitle = document.getElementById('modalTitle');
    const errorDiv = document.getElementById('productError');

    errorDiv.classList.add('hidden');
    form.reset();

    if (product) {
        modalTitle.textContent = 'Edit Product';
        document.getElementById('productId').value = product.id;
        document.getElementById('productName').value = product.name;
        document.getElementById('productCategory').value = product.category;
        document.getElementById('productBrand').value = product.brand;
        document.getElementById('productType').value = product.type || '';
        document.getElementById('productPrice').value = product.price;
        document.getElementById('productRating').value = product.rating || '';
        document.getElementById('productInStock').value = product.inStock;
        document.getElementById('productMeta').value = product.meta || '';
        document.getElementById('productImage').value = product.image || '';
    } else {
        modalTitle.textContent = 'Add Product';
        document.getElementById('productId').value = '';
    }

    modal.classList.remove('hidden');
}

async function editProduct(id) {
    try {
        const response = await fetch(`${API_BASE_URL}/admin/products/${id}`, {
            headers: {
                'Authorization': `Bearer ${authToken}`,
            },
        });

        if (response.ok) {
            const product = await response.json();
            openProductModal(product);
        } else if (response.status === 401) {
            handleLogout();
        }
    } catch (error) {
        console.error('Error loading product:', error);
    }
}

async function deleteProduct(id) {
    if (!confirm('Are you sure you want to delete this product?')) {
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/admin/products/${id}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${authToken}`,
            },
        });

        if (response.ok) {
            loadProducts();
        } else if (response.status === 401) {
            handleLogout();
        } else {
            alert('Failed to delete product');
        }
    } catch (error) {
        console.error('Error deleting product:', error);
        alert('Failed to delete product');
    }
}

async function handleProductSubmit(e) {
    e.preventDefault();
    const errorDiv = document.getElementById('productError');
    const productId = document.getElementById('productId').value;

    const productData = {
        name: document.getElementById('productName').value,
        category: document.getElementById('productCategory').value,
        brand: document.getElementById('productBrand').value,
        type: document.getElementById('productType').value,
        price: parseFloat(document.getElementById('productPrice').value),
        rating: parseFloat(document.getElementById('productRating').value) || 0,
        inStock: document.getElementById('productInStock').value === 'true',
        meta: document.getElementById('productMeta').value,
        image: document.getElementById('productImage').value,
        images: document.getElementById('productImage').value ? [document.getElementById('productImage').value] : [],
    };

    try {
        const url = productId 
            ? `${API_BASE_URL}/admin/products/${productId}`
            : `${API_BASE_URL}/admin/products`;
        
        const method = productId ? 'PUT' : 'POST';

        const response = await fetch(url, {
            method: method,
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${authToken}`,
            },
            body: JSON.stringify(productData),
        });

        if (response.ok) {
            document.getElementById('productModal').classList.add('hidden');
            loadProducts();
            errorDiv.classList.add('hidden');
        } else if (response.status === 401) {
            handleLogout();
        } else {
            errorDiv.textContent = 'Failed to save product. Please try again.';
            errorDiv.classList.remove('hidden');
        }
    } catch (error) {
        errorDiv.textContent = 'Failed to save product. Please try again.';
        errorDiv.classList.remove('hidden');
    }
}

// Deals Management Functions
let dealSearchTimeout;

async function loadDeals() {
    try {
        const [weeklyResponse, monthlyResponse] = await Promise.all([
            fetch(`${API_BASE_URL}/admin/deals/WEEKLY`, {
                headers: { 'Authorization': `Bearer ${authToken}` }
            }),
            fetch(`${API_BASE_URL}/admin/deals/MONTHLY`, {
                headers: { 'Authorization': `Bearer ${authToken}` }
            })
        ]);

        if (weeklyResponse.ok && monthlyResponse.ok) {
            const weeklyDeals = await weeklyResponse.json();
            const monthlyDeals = await monthlyResponse.json();
            renderDeals('WEEKLY', weeklyDeals);
            renderDeals('MONTHLY', monthlyDeals);
        } else if (weeklyResponse.status === 401 || monthlyResponse.status === 401) {
            handleLogout();
        }
    } catch (error) {
        console.error('Error loading deals:', error);
    }
}

function renderDeals(dealType, deals) {
    const tbody = dealType === 'WEEKLY' ? document.getElementById('weeklyDealsBody') : document.getElementById('monthlyDealsBody');
    if (!tbody) return;
    
    tbody.innerHTML = '';

    if (deals.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" class="px-4 py-3 text-sm text-gray-500 text-center">No products in this deal</td></tr>';
        return;
    }

    deals.forEach(product => {
        const tr = document.createElement('tr');
        tr.className = 'hover:bg-gray-50 dark:hover:bg-gray-800/50';
        const originalPrice = product.price;
        const discount = product.discountPercentage || 0;
        const discountedPrice = originalPrice * (1 - discount / 100);
        
        tr.innerHTML = `
            <td class="px-4 py-3 text-sm font-medium">${product.name}</td>
            <td class="px-4 py-3 text-sm">
                ${discount > 0 
                    ? `<span class="line-through text-gray-400">₹${originalPrice.toLocaleString('en-IN')}</span> 
                       <span class="text-primary font-semibold">₹${discountedPrice.toLocaleString('en-IN')}</span>`
                    : `₹${originalPrice.toLocaleString('en-IN')}`
                }
            </td>
            <td class="px-4 py-3 text-sm">${discount}%</td>
            <td class="px-4 py-3 text-sm">
                <div class="flex gap-2">
                    <button onclick="editDealProduct(${product.id}, '${dealType}')" class="text-primary hover:underline">Edit</button>
                    <button onclick="removeFromDeals(${product.id})" class="text-red-500 hover:underline">Remove</button>
                </div>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function showAddDealModal(dealType) {
    document.getElementById('selectedDealType').value = dealType;
    document.getElementById('addDealTitle').textContent = `Add to ${dealType === 'WEEKLY' ? 'Weekly' : 'Monthly'} Deals`;
    document.getElementById('productSearchInput').value = '';
    document.getElementById('productSearchResults').classList.add('hidden');
    document.getElementById('selectedProductId').value = '';
    document.getElementById('dealDiscount').value = '0';
    document.getElementById('dealError').classList.add('hidden');
    document.getElementById('addDealModal').classList.remove('hidden');
}

function closeAddDealModal() {
    document.getElementById('addDealModal').classList.add('hidden');
}

async function searchProductsForDeal(query) {
    clearTimeout(dealSearchTimeout);
    const resultsDiv = document.getElementById('productSearchResults');
    
    if (query.length < 2) {
        resultsDiv.classList.add('hidden');
        return;
    }

    dealSearchTimeout = setTimeout(async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/admin/deals/search?query=${encodeURIComponent(query)}`, {
                headers: { 'Authorization': `Bearer ${authToken}` }
            });

            if (response.ok) {
                const products = await response.json();
                resultsDiv.innerHTML = '';
                
                if (products.length === 0) {
                    resultsDiv.innerHTML = '<div class="p-2 text-sm text-gray-500">No products found</div>';
                } else {
                    products.forEach(product => {
                        const div = document.createElement('div');
                        div.className = 'p-2 hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer border-b border-gray-200 dark:border-gray-700';
                        div.innerHTML = `<div class="font-medium">${product.name}</div><div class="text-xs text-gray-500">${product.category} • ${product.brand} • ₹${product.price.toLocaleString('en-IN')}</div>`;
                        div.onclick = () => selectProductForDeal(product);
                        resultsDiv.appendChild(div);
                    });
                }
                resultsDiv.classList.remove('hidden');
            }
        } catch (error) {
            console.error('Error searching products:', error);
        }
    }, 300);
}

function selectProductForDeal(product) {
    document.getElementById('selectedProductId').value = product.id;
    document.getElementById('productSearchInput').value = product.name;
    document.getElementById('productSearchResults').classList.add('hidden');
}

async function addToDeals() {
    const productId = document.getElementById('selectedProductId').value;
    const dealType = document.getElementById('selectedDealType').value;
    const discount = parseFloat(document.getElementById('dealDiscount').value) || 0;
    const errorDiv = document.getElementById('dealError');

    if (!productId) {
        errorDiv.textContent = 'Please select a product';
        errorDiv.classList.remove('hidden');
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/admin/deals/${productId}?dealType=${dealType}&discountPercentage=${discount}`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${authToken}`,
            },
        });

        if (response.ok) {
            closeAddDealModal();
            loadDeals();
            errorDiv.classList.add('hidden');
        } else if (response.status === 401) {
            handleLogout();
        } else {
            errorDiv.textContent = 'Failed to add product to deals';
            errorDiv.classList.remove('hidden');
        }
    } catch (error) {
        errorDiv.textContent = 'Failed to add product to deals';
        errorDiv.classList.remove('hidden');
    }
}

async function editDealProduct(productId, dealType) {
    const discount = prompt('Enter discount percentage (0-100):');
    if (discount === null) return;

    const discountValue = parseFloat(discount);
    if (isNaN(discountValue) || discountValue < 0 || discountValue > 100) {
        alert('Please enter a valid discount percentage between 0 and 100');
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/admin/deals/${productId}?dealType=${dealType}&discountPercentage=${discountValue}`, {
            method: 'PUT',
            headers: {
                'Authorization': `Bearer ${authToken}`,
            },
        });

        if (response.ok) {
            loadDeals();
        } else if (response.status === 401) {
            handleLogout();
        } else {
            alert('Failed to update deal');
        }
    } catch (error) {
        alert('Failed to update deal');
    }
}

async function removeFromDeals(productId) {
    if (!confirm('Remove this product from deals?')) {
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/admin/deals/${productId}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${authToken}`,
            },
        });

        if (response.ok) {
            loadDeals();
        } else if (response.status === 401) {
            handleLogout();
        } else {
            alert('Failed to remove from deals');
        }
    } catch (error) {
        alert('Failed to remove from deals');
    }
}

// Make functions globally available
window.editProduct = editProduct;
window.deleteProduct = deleteProduct;
window.showAddDealModal = showAddDealModal;
window.closeAddDealModal = closeAddDealModal;
window.addToDeals = addToDeals;
window.editDealProduct = editDealProduct;
window.removeFromDeals = removeFromDeals;
window.searchProductsForDeal = searchProductsForDeal;
window.selectProductForDeal = selectProductForDeal;

