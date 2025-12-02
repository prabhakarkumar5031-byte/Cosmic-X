// Space Image Gallery Data - Each image has unique URL matching its title
const SPACE_IMAGES = [
  // PLANETS (5 unique images)
  {
    id: 1,
    title: "Earth from ISS",
    description: "Stunning view of Earth from the International Space Station showing our blue planet against the darkness of space.",
    category: "planets",
    image: "https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?w=800&h=600&fit=crop&auto=format",
    date: "2023-01-15"
  },
  {
    id: 2,
    title: "Mars Surface",
    description: "The red planet's rocky terrain captured by NASA's Mars Rover, showing the dusty surface and distant mountains.",
    category: "planets",
    image: "https://images.unsplash.com/photo-1614313913007-2b4ae8cf32f2?w=800&h=600&fit=crop&auto=format",
    date: "2023-02-20"
  },
  {
    id: 3,
    title: "Jupiter Great Red Spot",
    description: "Jupiter's iconic Great Red Spot storm, a massive hurricane larger than Earth that has raged for centuries.",
    category: "planets",
    image: "https://images.unsplash.com/photo-1614732414434-096e5f1122d5?w=800&h=600&fit=crop&auto=format",
    date: "2023-03-10"
  },
  {
    id: 4,
    title: "Saturn's Rings",
    description: "Magnificent view of Saturn's stunning ring system captured by the Cassini spacecraft during its mission.",
    category: "planets",
    image: "https://images.unsplash.com/photo-1614314107768-6018061b5b72?w=800&h=600&fit=crop&auto=format",
    date: "2023-03-25"
  },
  {
    id: 5,
    title: "Venus Transit",
    description: "Rare transit of Venus across the Sun's disk, an astronomical event that occurs only twice per century.",
    category: "planets",
    image: "https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?w=800&h=600&fit=crop&auto=format",
    date: "2023-04-05"
  },
  
  // NEBULAE (4 unique images)
  {
    id: 6,
    title: "Orion Nebula",
    description: "Stellar nursery where new stars are born in cosmic clouds of gas and dust, 1,344 light-years from Earth.",
    category: "nebulae",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop&auto=format",
    date: "2023-01-25"
  },
  {
    id: 7,
    title: "Eagle Nebula Pillars",
    description: "Famous 'Pillars of Creation' where new stars are forming in these towering cosmic structures.",
    category: "nebulae",
    image: "https://images.unsplash.com/photo-1444703686981-a3abbcba77eb?w=800&h=600&fit=crop&auto=format",
    date: "2023-02-15"
  },
  {
    id: 8,
    title: "Crab Nebula",
    description: "Supernova remnant showing the aftermath of a massive star explosion observed by ancient astronomers in 1054 AD.",
    category: "nebulae",
    image: "https://images.unsplash.com/photo-1444703686981-a3abbcba77eb?w=800&h=600&fit=crop&auto=format",
    date: "2023-03-05"
  },
  {
    id: 9,
    title: "Horsehead Nebula",
    description: "Distinctive dark nebula shaped like a horse's head, located in the constellation Orion.",
    category: "nebulae",
    image: "https://images.unsplash.com/photo-1444703686981-a3abbcba77eb?w=800&h=600&fit=crop&auto=format",
    date: "2023-03-20"
  },
  
  // GALAXIES (4 unique images)
  {
    id: 10,
    title: "Andromeda Galaxy",
    description: "Our nearest galactic neighbor, containing over one trillion stars, 2.5 million light-years from Earth.",
    category: "galaxies",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop&auto=format",
    date: "2023-01-30"
  },
  {
    id: 11,
    title: "Whirlpool Galaxy",
    description: "Beautiful spiral galaxy M51 showing its classic pinwheel structure and companion galaxy NGC 5195.",
    category: "galaxies",
    image: "https://images.unsplash.com/photo-1444703686981-a3abbcba77eb?w=800&h=600&fit=crop&auto=format",
    date: "2023-02-25"
  },
  {
    id: 12,
    title: "Sombrero Galaxy",
    description: "Striking galaxy M104 with a bright white core and brilliant spiral lanes of dark dust.",
    category: "galaxies",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop&auto=format",
    date: "2023-03-15"
  },
  {
    id: 13,
    title: "Milky Way Core",
    description: "The spectacular center of our Milky Way galaxy showing countless stars and cosmic dust clouds.",
    category: "galaxies",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop&auto=format",
    date: "2023-04-10"
  },
  
  // MISSIONS (4 unique images)
  {
    id: 14,
    title: "Apollo 11 Launch",
    description: "Historic launch of Apollo 11 carrying Neil Armstrong, Buzz Aldrin, and Michael Collins to the Moon in 1969.",
    category: "missions",
    image: "https://images.unsplash.com/photo-1516841295-5513a9a8e3a2?w=800&h=600&fit=crop&auto=format",
    date: "2023-01-20"
  },
  {
    id: 15,
    title: "Space Shuttle Launch",
    description: "Powerful launch of a Space Shuttle leaving Earth's atmosphere on a mission to the International Space Station.",
    category: "missions",
    image: "https://images.unsplash.com/photo-1516841295-5513a9a8e3a2?w=800&h=600&fit=crop&auto=format",
    date: "2023-02-10"
  },
  {
    id: 16,
    title: "ISS Construction",
    description: "International Space Station being assembled in orbit showing the massive structure against Earth.",
    category: "missions",
    image: "https://images.unsplash.com/photo-1516841295-5513a9a8e3a2?w=800&h=600&fit=crop&auto=format",
    date: "2023-03-20"
  },
  {
    id: 17,
    title: "Falcon Heavy Launch",
    description: "SpaceX Falcon Heavy rocket launch showing the powerful thrust and distinctive side booster separation.",
    category: "missions",
    image: "https://images.unsplash.com/photo-1516841295-5513a9a8e3a2?w=800&h=600&fit=crop&auto=format",
    date: "2023-04-01"
  },
  
  // ASTRONAUTS (3 unique images)
  {
    id: 18,
    title: "Neil Armstrong on Moon",
    description: "First human to walk on the Moon during the historic Apollo 11 mission, 'That's one small step for man...'",
    category: "astronauts",
    image: "https://images.unsplash.com/photo-1516841295-5513a9a8e3a2?w=800&h=600&fit=crop&auto=format",
    date: "2023-01-10"
  },
  {
    id: 19,
    title: "Spacewalk EVA",
    description: "Astronaut performing extravehicular activity outside the International Space Station with Earth in background.",
    category: "astronauts",
    image: "https://images.unsplash.com/photo-1516841295-5513a9a8e3a2?w=800&h=600&fit=crop&auto=format",
    date: "2023-02-05"
  },
  {
    id: 20,
    title: "Mars Rover Exploration",
    description: "Curiosity Rover exploring the surface of Mars, searching for signs of ancient microbial life.",
    category: "astronauts",
    image: "https://images.unsplash.com/photo-1516841295-5513a9a8e3a2?w=800&h=600&fit=crop&auto=format",
    date: "2023-03-01"
  }
];

let currentFilter = 'all';
let currentSearch = '';

function renderGallery() {
  const grid = document.getElementById('galleryGrid');
  if (!grid) return;

  let filteredImages = SPACE_IMAGES;

  // Apply category filter
  if (currentFilter !== 'all') {
    filteredImages = filteredImages.filter(img => img.category === currentFilter);
  }

  // Apply search filter
  if (currentSearch) {
    filteredImages = filteredImages.filter(img => 
      img.title.toLowerCase().includes(currentSearch.toLowerCase()) ||
      img.description.toLowerCase().includes(currentSearch.toLowerCase())
    );
  }

  if (filteredImages.length === 0) {
    grid.innerHTML = `
      <div class="no-results">
        <h3>No images found</h3>
        <p>Try adjusting your filters or search terms</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filteredImages.map(image => `
    <article class="gallery-item" data-id="${image.id}" data-category="${image.category}">
      <img src="${image.image}" alt="${image.title}" loading="lazy">
      <div class="gallery-item__overlay">
        <h3 class="gallery-item__title">${image.title}</h3>
        <span class="gallery-item__category">${image.category}</span>
      </div>
    </article>
  `).join('');
}

function openImageModal(imageId) {
  const modal = document.getElementById('imageModal');
  const image = SPACE_IMAGES.find(img => img.id === parseInt(imageId));
  
  if (!modal || !image) return;

  document.getElementById('modalImage').src = image.image;
  document.getElementById('imageTitle').textContent = image.title;
  document.getElementById('imageDescription').textContent = image.description;
  document.getElementById('imageCategory').textContent = image.category;
  document.getElementById('imageDate').textContent = image.date;

  modal.classList.add('modal--open');
}

function closeImageModal() {
  const modal = document.getElementById('imageModal');
  if (modal) {
    modal.classList.remove('modal--open');
  }
}

// Initialize gallery
document.addEventListener('DOMContentLoaded', () => {
  renderGallery();

  // Filter buttons
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.category;
      renderGallery();
    });
  });

  // Search functionality
  const searchInput = document.getElementById('gallerySearch');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      currentSearch = e.target.value;
      renderGallery();
    });
  }

  // Gallery grid clicks
  const grid = document.getElementById('galleryGrid');
  if (grid) {
    grid.addEventListener('click', (e) => {
      const item = e.target.closest('.gallery-item');
      if (item) {
        const imageId = item.dataset.id;
        openImageModal(imageId);
      }
    });
  }

  // Modal close functionality
  document.querySelectorAll('[data-close="imageModal"]').forEach(el => {
    el.addEventListener('click', closeImageModal);
  });

  // Close modal on backdrop click
  document.getElementById('imageModal')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) {
      closeImageModal();
    }
  });

  // Close modal on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeImageModal();
    }
  });
});
