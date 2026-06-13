const galleryData = [
  {
    src: "images/taj-mahal.jpg",
    alt: "Taj Mahal",
    title: "Taj Mahal",
    description: "The iconic white marble mausoleum in Agra, a symbol of eternal love"
  },
  {
    src: "images/jaipur-palace.jpg",
    alt: "Jaipur Palace",
    title: "City Palace, Jaipur",
    description: "The magnificent palace complex in the Pink City of Rajasthan"
  },
  {
    src: "images/kerala-backwaters.jpg",
    alt: "Kerala Backwaters",
    title: "Kerala Backwaters",
    description: "Serene network of lagoons and lakes along the Malabar Coast"
  },
  {
    src: "images/varanasi-ghats.jpg",
    alt: "Varanasi Ghats",
    title: "Varanasi Ghats",
    description: "Ancient steps leading to the sacred Ganges River"
  },
  {
    src: "images/goa-beach.jpg",
    alt: "Goa Beach",
    title: "Goa Beaches",
    description: "Pristine beaches with golden sands and palm trees"
  },
  {
    src: "images/himalayas.jpg",
    alt: "Himalayas",
    title: "The Himalayas",
    description: "Majestic mountain range with snow-capped peaks"
  },
  {
    src: "images/delhi-red-fort.jpg",
    alt: "Red Fort",
    title: "Red Fort, Delhi",
    description: "Historic fort that served as the main residence of Mughal Emperors"
  },
  {
    src: "images/khajuraho-temples.jpg",
    alt: "Khajuraho Temples",
    title: "Khajuraho Temples",
    description: "Group of Hindu and Jain temples famous for their intricate carvings"
  },
  {
    src: "images/mysore-palace.jpg",
    alt: "Mysore Palace",
    title: "Mysore Palace",
    description: "Illuminated palace showcasing Indo-Saracenic architecture"
  },
  {
    src: "images/amritsar-golden-temple.jpg",
    alt: "Golden Temple",
    title: "Golden Temple, Amritsar",
    description: "The holiest Gurdwara of Sikhism, surrounded by a sacred pool"
  },
  {
    src: "images/udaipur-lake-palace.jpg",
    alt: "Udaipur Lake Palace",
    title: "Lake Palace, Udaipur",
    description: "Floating palace in the middle of Lake Pichola"
  },
  {
    src: "images/ellora-caves.jpg",
    alt: "Ellora Caves",
    title: "Ellora Caves",
    description: "Rock-cut cave temples representing Buddhist, Hindu and Jain faiths"
  }
];


function initGallery() {
  const galleryGrid = document.getElementById('galleryGrid');
  
  galleryData.forEach((item, index) => {
    const galleryItem = document.createElement('div');
    galleryItem.className = 'gallery-item';
    galleryItem.setAttribute('data-index', index);
    
    galleryItem.innerHTML = `
      <img src="${item.src}" alt="${item.alt}" class="gallery-img">
      <div class="gallery-caption">
        <h3>${item.title}</h3>
        <p>${item.description}</p>
      </div>
    `;
    
    galleryItem.addEventListener('click', () => openModal(index));
    galleryGrid.appendChild(galleryItem);
  });
}

let currentIndex = 0;

function openModal(index) {
  currentIndex = index;
  updateModal();
  document.getElementById('imageModal').style.display = 'flex';
  document.body.style.overflow = 'hidden'; 
}

function closeModal() {
  document.getElementById('imageModal').style.display = 'none';
  document.body.style.overflow = 'auto';
}

function updateModal() {
  const item = galleryData[currentIndex];
  document.getElementById('modalImage').src = item.src;
  document.getElementById('modalImage').alt = item.alt;
  document.getElementById('modalCaption').textContent = item.title;
  document.getElementById('modalDescription').textContent = item.description;
  document.getElementById('imageCounter').textContent = `${currentIndex + 1} / ${galleryData.length}`;
}

function navigateModal(direction) {
  currentIndex += direction;
  
  
  if (currentIndex < 0) {
    currentIndex = galleryData.length - 1;
  } else if (currentIndex >= galleryData.length) {
    currentIndex = 0;
  }
  
  updateModal();
}


document.getElementById('closeModal').addEventListener('click', closeModal);
document.getElementById('prevBtn').addEventListener('click', () => navigateModal(-1));
document.getElementById('nextBtn').addEventListener('click', () => navigateModal(1));

document.getElementById('imageModal').addEventListener('click', (e) => {
  if (e.target === document.getElementById('imageModal')) {
    closeModal();
  }
});

document.addEventListener('keydown', (e) => {
  if (document.getElementById('imageModal').style.display === 'flex') {
    if (e.key === 'Escape') {
      closeModal();
    } else if (e.key === 'ArrowLeft') {
      navigateModal(-1);
    } else if (e.key === 'ArrowRight') {
      navigateModal(1);
    }
  }
});


document.addEventListener('DOMContentLoaded', initGallery);