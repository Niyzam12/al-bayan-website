// ===== DATA =====
const articlesData = [
    {
        id: 1,
        tag: "Era Modern Kontemporer",
        title: "Ajak Temizem adı dan kirizindekip Konay özel Memaktan dalan Hermenetika Selkulemuzluk",
        image: "poto",
        date: "November 21, 2023",
        category: "Tafsir",
        content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
        author: "Ahmad Fauzi"
    },
    {
        id: 2,
        tag: "Era Modern Kontemporer, Tafsir",
        title: "Ajak Promistan Adı dan Kami terindekip Konay özel Memaktan dalan Hermenetika Selkulemuzluk",
        image: "poto",
        date: "November 18, 2023",
        category: "Tafsir",
        content: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
        author: "Siti Rahma"
    },
    {
        id: 3,
        tag: "Era Modern Kontemporer, Tafsir",
        title: "Ajak Temizem Adı dan Kami terindekip Konay Selkulemuzluk Alan Hermenetika Selkulemuzluk",
        image: "poto",
        date: "November 15, 2023",
        category: "Khazanah",
        content: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
        author: "Muhammad Ali"
    }
];

const popularPostsData = [
    {
        id: 1,
        title: "Korupsi sebagai Pencurian Modern: Tafsir Kontekstual QS. Al-Maidah [5]: 38 dalam Kacamata Hermeneutika Sahiron Syamsuddin"
    },
    {
        id: 2,
        title: "Tafsir Masa Stagnan: Transisi Sejarah Tafsir Kategori Ibra Modern - Kontemporer sebagai Modem"
    },
    {
        id: 3,
        title: "Melihat Lingkaran Hermeneutika Dita tip yang Saling Beyovt ve untuk"
    },
    {
        id: 4,
        title: "Tafsir Masa Stagnan: Transisi Sejarah Tafsir Kasak Menuju Tafsir Modern"
    },
    {
        id: 5,
        title: "Qur'anologi Ibn Taimiyah [Series I]: Dikotomi Haqiqah – Majâz [Bagian II]"
    }
];

const relatedArticlesData = [
    {
        id: 4,
        tag: "Tafsir Masa Stagnan",
        title: "Transisi Sejarah Tafsir Kategori Ibra Modern - Kontemporer sebagai Modem",
        image: "poto",
        date: "November 12, 2023"
    },
    {
        id: 5,
        tag: "Hermeneutika", 
        title: "Melihat Lingkaran Hermeneutika Dita tip yang Saling Beyovt ve untuk",
        image: "poto",
        date: "November 10, 2023"
    },
    {
        id: 6,
        tag: "Era Modern-Kontemporer, Semantik, Tafsir",
        title: "Qur'anologi Ibn Taimiyah [Series I]: Dikotomi Haqiqah – Majâz [Bagian II]",
        image: "poto",
        date: "November 8, 2023"
    }
];

// ===== HAMBURGER MENU FUNCTIONALITY =====
function initializeHamburgerMenu() {
    try {
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');
        
        if (!hamburger || !navMenu) {
            console.log('Hamburger elements not found');
            return;
        }

        // Create overlay tanpa blur
        let overlay = document.querySelector('.mobile-nav-overlay');
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.className = 'mobile-nav-overlay';
            document.body.appendChild(overlay);
            console.log('✅ Overlay tanpa blur created');
        }

        function toggleMenu() {
            const isActive = hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            overlay.classList.toggle('active');
            document.body.style.overflow = isActive ? 'hidden' : '';
            
            console.log('🍔 Menu toggled - Overlay active:', isActive);
        }

        function closeMenu() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        }

        // Event listeners
        hamburger.addEventListener('click', function(e) {
            e.stopPropagation();
            toggleMenu();
        });
        
        // Overlay click to close
        overlay.addEventListener('click', closeMenu);

        // Close menu when clicking on nav links
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 768) {
                    closeMenu();
                }
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (navMenu.classList.contains('active') && 
                !navMenu.contains(e.target) && 
                !hamburger.contains(e.target) &&
                !overlay.contains(e.target)) {
                closeMenu();
            }
        });

        // Close menu on window resize
        window.addEventListener('resize', function() {
            if (window.innerWidth > 768) {
                closeMenu();
            }
        });

        // Close menu with Escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && navMenu.classList.contains('active')) {
                closeMenu();
            }
        });

        console.log('✅ Hamburger menu tanpa blur initialized');

    } catch (error) {
        console.log('❌ Error initializing hamburger menu:', error);
    }
}

// ===== DATE FUNCTIONS =====
function displayCurrentDate() {
    try {
        const now = new Date();
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        const dateElement = document.getElementById('current-date');
        
        if (dateElement) {
            dateElement.textContent = now.toLocaleDateString('id-ID', options);
        }
    } catch (error) {
        console.log('Error displayCurrentDate:', error);
    }
}

// ===== ARTICLE FUNCTIONS =====
function createArticleCard(article) {
    return `
        <div class="article-card" data-article-id="${article.id}">
            <div class="article-img">${article.image}</div>
            <div class="article-content">
                <span class="article-tag">${article.tag}</span>
                <h3 class="article-title">${article.title}</h3>
                ${article.date ? `<div class="article-meta">
                    <span class="article-date">${article.date}</span>
                    ${article.author ? <span class="article-author">Oleh: ${article.author}</span> : ''}
                </div>` : ''}
            </div>
        </div>
    `;
}

function displayArticles() {
    try {
        const articlesSection = document.querySelector('.articles-section');
        
        if (articlesSection && !isArticleDetailPage()) {
            articlesSection.innerHTML = articlesData.map(article => 
                createArticleCard(article)
            ).join('');
            
            addArticleClickListeners();
        }
    } catch (error) {
        console.log('Error displayArticles:', error);
    }
}

function displayRelatedArticles() {
    try {
        const articlesSection = document.querySelector('.articles-section');
        
        if (articlesSection && isArticleDetailPage()) {
            articlesSection.innerHTML = relatedArticlesData.map(article => 
                createArticleCard(article)
            ).join('');
            
            addArticleClickListeners();
        }
    } catch (error) {
        console.log('Error displayRelatedArticles:', error);
    }
}

function addArticleClickListeners() {
    try {
        const articleCards = document.querySelectorAll('.article-card');
        articleCards.forEach(card => {
            card.addEventListener('click', function() {
                const articleId = this.getAttribute('data-article-id');
                navigateToArticle(articleId);
            });
        });
    } catch (error) {
        console.log('Error addArticleClickListeners:', error);
    }
}

function navigateToArticle(articleId) {
    try {
        sessionStorage.setItem('selectedArticleId', articleId);
        window.location.href = 'artikel.html';
    } catch (error) {
        console.log('Error navigateToArticle:', error);
    }
}

function displayArticleDetail() {
    try {
        if (isArticleDetailPage()) {
            const articleId = sessionStorage.getItem('selectedArticleId') || '1';
            const article = articlesData.find(a => a.id == articleId) || articlesData[0];
            
            updateArticlePage(article);
        }
    } catch (error) {
        console.log('Error displayArticleDetail:', error);
    }
}

function updateArticlePage(article) {
    try {
        // Update hero section
        const heroTitle = document.querySelector('.hero-title');
        const articleMeta = document.querySelector('.article-meta');
        const articleDate = document.querySelector('.article-date');
        const articleCategory = document.querySelector('.article-category');
        
        if (heroTitle) heroTitle.textContent = article.title;
        if (articleMeta) {
            articleMeta.innerHTML = `
                <span class="article-date">${article.date}</span>
                <span class="article-category">${article.category}</span>
            `;
        }
        
        // Update article content
        const articleContent = document.querySelector('.article-content');
        if (articleContent) {
            articleContent.innerHTML = `
                <div class="article-author">Oleh: ${article.author}</div>
                <div class="article-text">
                    <p>${article.content}</p>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam auctor, nisl eget ultricies tincidunt, nisl nisl aliquam nisl, eget ultricies nisl nisl eget nisl. Nullam auctor, nisl eget ultricies tincidunt, nisl nisl aliquam nisl, eget ultricies nisl nisl eget nisl.</p>
                    <p>Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                </div>
            `;
        }
        
        // Update page title
        document.title = ${article.title} - Al-Bayan Balai Literasi;
        
    } catch (error) {
        console.log('Error updateArticlePage:', error);
    }
}

// ===== POPULAR POSTS FUNCTIONS =====
function createPopularPostItem(post, index) {
    return `
        <div class="popular-item" data-post-id="${post.id}">
            <div class="popular-number">${index + 1}</div>
            <div class="popular-title">${post.title}</div>
        </div>
    `;
}

function displayPopularPosts() {
    try {
        const popularPostsList = document.getElementById('popular-posts-list');
        const popularPostsContainer = document.querySelector('.popular-posts');
        
        if (popularPostsList) {
            popularPostsList.innerHTML = popularPostsData.map((post, index) => 
                createPopularPostItem(post, index)
            ).join('');
            
            addPopularPostClickListeners();
        } else if (popularPostsContainer) {
            // Fallback if specific element not found
            popularPostsContainer.querySelectorAll('.popular-item').forEach((item, index) => {
                if (popularPostsData[index]) {
                    const number = item.querySelector('.popular-number');
                    const title = item.querySelector('.popular-title');
                    if (number && title) {
                        number.textContent = index + 1;
                        title.textContent = popularPostsData[index].title;
                        item.setAttribute('data-post-id', popularPostsData[index].id);
                    }
                }
            });
            addPopularPostClickListeners();
        }
    } catch (error) {
        console.log('Error displayPopularPosts:', error);
    }
}

function addPopularPostClickListeners() {
    try {
        const popularItems = document.querySelectorAll('.popular-item');
        popularItems.forEach(item => {
            item.addEventListener('click', function() {
                const postId = this.getAttribute('data-post-id');
                sessionStorage.setItem('selectedArticleId', postId);
                window.location.href = 'artikel.html';
            });
        });
    } catch (error) {
        console.log('Error addPopularPostClickListeners:', error);
    }
}

// ===== FORM HANDLING =====
function handleKritikForm() {
    try {
        const form = document.getElementById('kritik-form');
        
        if (form) {
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const kritikSaran = document.getElementById('kritik-saran')?.value || '';
                const email = document.getElementById('email')?.value || '';
                const nama = document.getElementById('nama')?.value || '';
                
                if (kritikSaran && email && nama) {
                    showNotification('Terima kasih atas kritik dan saran Anda!', 'success');
                    form.reset();
                } else {
                    showNotification('Harap lengkapi semua field!', 'error');
                }
            });
        }
    } catch (error) {
        console.log('Error handleKritikForm:', error);
    }
}

function handleSubmitArticleForm() {
    try {
        const form = document.getElementById('submit-article-form');
        
        if (form) {
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const judul = document.getElementById('judul')?.value || '';
                const penulis = document.getElementById('penulis')?.value || '';
                const emailPenulis = document.getElementById('email-penulis')?.value || '';
                const kategori = document.getElementById('kategori')?.value || '';
                const artikel = document.getElementById('artikel')?.value || '';
                
                if (judul && penulis && emailPenulis && kategori && artikel) {
                    showNotification('Artikel Anda telah berhasil dikirim! Terima kasih.', 'success');
                    form.reset();
                } else {
                    showNotification('Harap lengkapi semua field!', 'error');
                }
            });
        }
    } catch (error) {
        console.log('Error handleSubmitArticleForm:', error);
    }
}

// ===== SEARCH FUNCTIONALITY =====
function handleSearch() {
    try {
        const searchInput = document.querySelector('.search-bar input');
        const searchButton = document.querySelector('.search-bar span');
        
        if (searchInput && searchButton) {
            const performSearch = () => {
                const searchTerm = searchInput.value.trim();
                if (searchTerm) {
                    // Simulate search
                    const results = articlesData.filter(article => 
                        article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        article.tag.toLowerCase().includes(searchTerm.toLowerCase())
                    );
                    
                    if (results.length > 0) {
                        showNotification(Ditemukan ${results.length} artikel untuk "${searchTerm}", 'success');
                    } else {
                        showNotification(Tidak ditemukan artikel untuk "${searchTerm}", 'error');
                    }
                    
                    searchInput.value = '';
                } else {
                    showNotification('Masukkan kata kunci pencarian!', 'error');
                }
            };
            
            searchButton.addEventListener('click', performSearch);
            searchInput.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    performSearch();
                }
            });
        }
    } catch (error) {
        console.log('Error handleSearch:', error);
    }
}

// ===== SHARE BUTTONS =====
function handleShareButtons() {
    try {
        const shareButtons = document.querySelectorAll('.share-btn');
        
        shareButtons.forEach(button => {
            button.addEventListener('click', function() {
                const articleUrl = window.location.href;
                const articleTitle = document.querySelector('.article-title')?.textContent || 'Artikel Al-Bayan';
                
                if (this.textContent.includes('Facebook') || this.classList.contains('facebook')) {
                    window.open(https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(articleUrl)}, '_blank');
                } else if (this.textContent.includes('Twitter') || this.classList.contains('twitter')) {
                    window.open(https://twitter.com/intent/tweet?text=${encodeURIComponent(articleTitle)}&url=${encodeURIComponent(articleUrl)}, '_blank');
                } else if (this.textContent.includes('WhatsApp') || this.classList.contains('whatsapp')) {
                    window.open(https://api.whatsapp.com/send?text=${encodeURIComponent(articleTitle + ' ' + articleUrl)}, '_blank');
                } else if (this.textContent.includes('LinkedIn') || this.classList.contains('linkedin')) {
                    window.open(https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(articleUrl)}, '_blank');
                }
            });
        });
    } catch (error) {
        console.log('Error handleShareButtons:', error);
    }
}

// ===== NAVIGATION =====
function setActiveNavigation() {
    try {
        const currentPage = getCurrentPage();
        const navItems = document.querySelectorAll('.nav-menu li a');
        
        navItems.forEach(item => {
            const href = item.getAttribute('href');
            if (href === currentPage || (currentPage === 'index.html' && href === './')) {
                item.style.color = '#27ae60';
                item.style.fontWeight = 'bold';
            } else {
                item.style.color = '';
                item.style.fontWeight = '';
            }
        });
    } catch (error) {
        console.log('Error setActiveNavigation:', error);
    }
}

// ===== UTILITY FUNCTIONS =====
function isArticleDetailPage() {
    return window.location.pathname.includes('artikel.html') || 
           document.querySelector('.hero-article .hero-content');
}

function getCurrentPage() {
    const path = window.location.pathname;
    return path.split('/').pop() || 'index.html';
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = notification notification-${type};
    notification.innerHTML = `
        <span>${message}</span>
        <button class="notification-close">&times;</button>
    `;
    
    document.body.appendChild(notification);
    
    // Close button
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }
    }, 5000);
}

// ===== INITIALIZATION =====
function initializePage() {
    console.log('🚀 Initializing Al-Bayan website...');
    
    try {
        // Initialize hamburger menu FIRST - tanpa blur
        initializeHamburgerMenu();
        
        // Initialize other components
        displayCurrentDate();
        
        if (isArticleDetailPage()) {
            displayArticleDetail();
            displayRelatedArticles();
            handleShareButtons();
        } else {
            displayArticles();
        }
        
        displayPopularPosts();
        handleKritikForm();
        handleSubmitArticleForm();
        handleSearch();
        setActiveNavigation();
        
        console.log('✅ Al-Bayan website initialized successfully');
        
    } catch (error) {
        console.log('❌ Error during initialization:', error);
        setActiveNavigation();
    }
}

// ===== EVENT LISTENERS =====
document.addEventListener('DOMContentLoaded', function() {
    initializePage();
});

// Handle browser back/forward buttons
window.addEventListener('popstate', function() {
    initializePage();
});

// Safe storage fallback
if (window.location.protocol === 'file:') {
    window.safeStorage = {
        setItem: function(key, value) {
            try {
                sessionStorage.setItem(key, value);
            } catch (e) {
                console.log('Storage not available in file protocol');
            }
        },
        getItem: function(key) {
            try {
                return sessionStorage.getItem(key);
            } catch (e) {
                return null;
            }
        }
    };
} else {
    window.safeStorage = sessionStorage;
}