const gigs = [
    {
        id: 1,
        title: "I will do professional cinematic video editing for your YouTube",
        price: 25,
        seller: "Alex Rodriguez",
        category: "video",
        image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 2,
        title: "I will retouch your portrait photos with high-end skin details",
        price: 15,
        seller: "Sarah Jonas",
        category: "photo",
        image: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 3,
        title: "I will provide high DA guest posts for SEO ranking boost",
        price: 50,
        seller: "Michael SEO",
        category: "guest-post",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 4,
        title: "I will design a modern minimalist logo for your brand",
        price: 40,
        seller: "Creative Mind",
        category: "design",
        image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 5,
        title: "I will edit your Instagram reels and TikTok videos",
        price: 20,
        seller: "Vlog Queen",
        category: "video",
        image: "https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 6,
        title: "I will remove background from any image professionally",
        price: 5,
        seller: "Quick Fix",
        category: "photo",
        image: "https://images.unsplash.com/photo-1633513295844-69aa029a87ba?auto=format&fit=crop&w=800&q=80"
    }
];

function renderGigs(filter = 'all') {
    const container = document.getElementById('gig-container');
    container.innerHTML = '';

    const filteredGigs = filter === 'all' ? gigs : gigs.filter(g => g.category === filter);

    filteredGigs.forEach(gig => {
        const card = document.createElement('div');
        card.className = 'gig-card';
        card.innerHTML = `
            <img src="${gig.image}" alt="${gig.title}">
            <div class="gig-info">
                <div class="seller-info">
                    <div class="seller-avatar"></div>
                    <span class="seller-name">${gig.seller}</span>
                </div>
                <h3 class="gig-title">${gig.title}</h3>
                <div class="gig-footer">
                    <div class="gig-price"><span>STARTING AT</span> $${gig.price}</div>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

// Search Functionality
const searchInput = document.getElementById('service-search');
const searchBtn = document.querySelector('.btn-search');

function handleSearch() {
    const term = searchInput.value.toLowerCase();
    const filtered = gigs.filter(g => g.title.toLowerCase().includes(term) || g.category.toLowerCase().includes(term));

    const container = document.getElementById('gig-container');
    container.innerHTML = '';

    if (filtered.length === 0) {
        container.innerHTML = '<p style="text-align: center; grid-column: 1/-1; padding: 2rem; color: #64748b;">No services found matching your search.</p>';
        return;
    }

    filtered.forEach(gig => {
        // reuse same card logic
        const card = document.createElement('div');
        card.className = 'gig-card';
        card.innerHTML = `
            <img src="${gig.image}" alt="${gig.title}">
            <div class="gig-info">
                <div class="seller-info">
                    <div class="seller-avatar"></div>
                    <span class="seller-name">${gig.seller}</span>
                </div>
                <h3 class="gig-title">${gig.title}</h3>
                <div class="gig-footer">
                    <div class="gig-price"><span>STARTING AT</span> $${gig.price}</div>
                </div>
            </div>
        `;
        container.appendChild(card);
    });

    document.getElementById('gig-container').scrollIntoView({ behavior: 'smooth' });
}

searchBtn.addEventListener('click', handleSearch);
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSearch();
});

// Category Filter
document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', () => {
        const category = card.getAttribute('data-category');
        renderGigs(category);
        document.querySelector('.featured-gigs').scrollIntoView({ behavior: 'smooth' });
    });
});

// Initial Render
window.addEventListener('DOMContentLoaded', () => {
    renderGigs();
    initScrollReveal();
});

function initScrollReveal() {
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('section').forEach(section => {
        section.classList.add('hide-reveal');
        observer.observe(section);
    });
}

// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.boxShadow = 'none';
    }
});
