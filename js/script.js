// Categories Data
const categories = [
  {
    id: "tapetes-square",
    name: "Tapetes com Square",
    description: "Tapetes com padrão square decorativo",
    image: "Tapete Retangular com square 2.jpg",
    type: "tapetes",
  },
  {
    id: "tapetes-coracao",
    name: "Tapetes de Coração",
    description: "Tapetes com motivos de coração",
    image: "Tapete Retangular de coração.jpg",
    type: "tapetes",
  },
  {
    id: "tapetes-classicos",
    name: "Tapetes Clássicos",
    description: "Tapetes tradicionais e decorativos",
    image: "Tapete simples.jpg",
    type: "tapetes",
  },
  {
    id: "amigurumi",
    name: "Amigurumi",
    description: "Bonecos e personagens em crochê",
    image: "Amigurumi.jpeg",
    type: "modelos",
  },
  {
    id: "short-saia",
    name: "Roupas de crochê",
    description: "Peças de vestuário em crochê",
    image: "short saia.jpeg",
    type: "modelos",
  },
  {
    id: "modelos-diversos",
    name: "Modelos Diversos",
    description: "Coleção variada de peças em crochê",
    image: "Modelo 1.jpg",
    type: "modelos",
  },
  {
    id: "cata-vento",
    name: "Cata Vento",
    description: "Cata ventos decorativos em crochê",
    image: "cata vento.jpeg",
    type: "modelos",
  },
  {
    id: "tapetes-aspiral",
    name: "Tapetes Aspiral",
    description: "Tapetes com padrão espiral único",
    image: "tapete Aspiral.jpeg",
    type: "tapetes",
  },
];

// Image Data
const images = [
  { src: "Modelo 1.jpg", title: "Modelo Exclusivo 1", category: "modelos-diversos" },
  { src: "Modelo 2.jpg", title: "Modelo Exclusivo 2", category: "modelos-diversos" },
  { src: "Modelo 3.jpg", title: "Modelo Exclusivo 3", category: "modelos-diversos" },
  { src: "Modelo 4.jpg", title: "Modelo Exclusivo 4", category: "modelos-diversos" },
  { src: "Modelo 5.jpg", title: "Modelo Exclusivo 5", category: "modelos-diversos" },
  { src: "Modelo 6.jpg", title: "Modelo Exclusivo 6", category: "modelos-diversos" },
  {
    src: "Tapete Retangular com square.jpg",
    title: "Tapete Square Floral",
    category: "tapetes-square",
  },
  {
    src: "Tapete Retangular com square 2.jpg",
    title: "Tapete Square",
    category: "tapetes-square",
  },
  {
    src: "Tapete Retangular de coração.jpg",
    title: "Tapete Coração",
    category: "tapetes-coracao",
  },
  {
    src: "Tapete Retangular de coração 2.jpg",
    title: "Tapete Coração Duplo",
    category: "tapetes-coracao",
  },
  {
    src: "Tapete simples.jpg",
    title: "Tapete Clássico",
    category: "tapetes-classicos",
  },
  {
    src: "tapete 1.jpg",
    title: "Tapete Decorativo",
    category: "tapetes-classicos",
  },
  {
    src: "Tapete 2.jpg",
    title: "Tapete Artesanal",
    category: "tapetes-classicos",
  },
  {
    src: "Amigurumi.jpeg",
    title: "Amigurumi",
    category: "amigurumi",
  },
  {
    src: "short saia.jpeg",
    title: "Roupas de crochê",
    category: "short-saia",
  },
  {
    src: "cata vento.jpeg",
    title: "Cata Vento",
    category: "cata-vento",
  },
  {
    src: "cata vento 2.jpeg",
    title: "Cata Vento - Detalhe",
    category: "cata-vento",
  },
  {
    src: "cata vento video.mp4",
    title: "Cata Vento - Vídeo Demonstrativo",
    category: "cata-vento",
    type: "video",
  },
  {
    src: "tapete Aspiral.jpeg",
    title: "Tapete Aspiral",
    category: "tapetes-aspiral",
  },
  {
    src: "Tapete Aspiral 2.jpeg",
    title: "Tapete Aspiral - Variação",
    category: "tapetes-aspiral",
  },
];

const gridContainer = document.getElementById("grid-container");
const filterBtns = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("search-input");
const emptyState = document.getElementById("empty-state");
let currentView = "categories"; // 'categories' or 'images'
let currentCategoryFilter = null;
let currentImageIndex = 0;
let currentImages = [];
let searchQuery = "";

// --- Render Logic ---

function createCategoryCard(category) {
  const card = document.createElement("div");
  card.classList.add("card", "category-card", "fade-in");
  card.setAttribute("data-category-id", category.id);
  card.setAttribute("tabindex", "0");
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", `Ver categoria ${category.name}`);

  const categoryImages = images.filter((img) => img.category === category.id);
  const imageCount = categoryImages.length;
  const videoCount = categoryImages.filter(img => img.type === "video" || img.src.endsWith(".mp4") || img.src.endsWith(".webm")).length;
  const photoCount = imageCount - videoCount;
  
  let countText = "";
  if (videoCount > 0 && photoCount > 0) {
    countText = `${photoCount} ${photoCount === 1 ? 'foto' : 'fotos'} e ${videoCount} ${videoCount === 1 ? 'vídeo' : 'vídeos'}`;
  } else if (videoCount > 0) {
    countText = `${videoCount} ${videoCount === 1 ? 'vídeo' : 'vídeos'}`;
  } else {
    countText = `${imageCount} ${imageCount === 1 ? 'foto' : 'fotos'}`;
  }

  card.innerHTML = `
        <div class="card-image-wrapper">
            <img src="assets/images/${category.image}" alt="${
    category.name
  } - ${category.description}" loading="lazy" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=\\'http://www.w3.org/2000/svg\\' width=\\'400\\' height=\\'300\\'%3E%3Crect fill=\\'%23ddd\\' width=\\'400\\' height=\\'300\\'/%3E%3Ctext fill=\\'%23999\\' font-family=\\'sans-serif\\' font-size=\\'20\\' dy=\\'10.5\\' font-weight=\\'bold\\' x=\\'50%25\\' y=\\'50%25\\' text-anchor=\\'middle\\'%3EImagem não disponível%3C/text%3E%3C/svg%3E'">
            <div class="category-overlay">
              <span class="image-count">${countText}</span>
            </div>
        </div>
        <div class="card-content">
            <span class="card-category">${category.type === "tapetes" ? "Tapetes" : "Modelos"}</span>
            <h3 class="card-title">${category.name}</h3>
            <p class="card-description">${category.description}</p>
        </div>
    `;

  const handleClick = () => {
    currentView = "images";
    currentCategoryFilter = category.id;
    renderGrid();
  };

  card.addEventListener("click", handleClick);
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleClick();
    }
  });

  return card;
}

function createCard(image) {
  const card = document.createElement("div");
  card.classList.add("card", "fade-in");
  card.setAttribute("data-category", image.category);
  card.setAttribute("tabindex", "0");
  card.setAttribute("role", "button");
  
  const isVideo = image.type === "video" || image.src.endsWith(".mp4") || image.src.endsWith(".webm");
  card.setAttribute("aria-label", isVideo ? `Ver vídeo ${image.title}` : `Ver imagem ${image.title}`);

  const categoryName = image.category.includes("tapetes")
    ? image.category === "tapetes-aspiral"
      ? "Tapetes Aspiral"
      : "Tapetes"
    : image.category === "amigurumi"
    ? "Amigurumi"
    : image.category === "short-saia"
    ? "Roupas de crochê"
    : image.category === "cata-vento"
    ? "Cata Vento"
    : "Modelos";

  if (isVideo) {
    card.innerHTML = `
        <div class="card-image-wrapper card-video-wrapper">
            <video src="assets/images/${image.src}" preload="metadata" muted>
              Seu navegador não suporta vídeos.
            </video>
            <div class="video-play-overlay">
              <i data-lucide="play-circle" class="play-icon"></i>
            </div>
        </div>
        <div class="card-content">
            <span class="card-category">${categoryName}</span>
            <h3 class="card-title">${image.title}</h3>
        </div>
    `;
  } else {
    card.innerHTML = `
        <div class="card-image-wrapper">
            <img src="assets/images/${image.src}" alt="${
      image.title
    } - ${categoryName}" loading="lazy" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=\\'http://www.w3.org/2000/svg\\' width=\\'400\\' height=\\'300\\'%3E%3Crect fill=\\'%23ddd\\' width=\\'400\\' height=\\'300\\'/%3E%3Ctext fill=\\'%23999\\' font-family=\\'sans-serif\\' font-size=\\'20\\' dy=\\'10.5\\' font-weight=\\'bold\\' x=\\'50%25\\' y=\\'50%25\\' text-anchor=\\'middle\\'%3EImagem não disponível%3C/text%3E%3C/svg%3E'">
        </div>
        <div class="card-content">
            <span class="card-category">${categoryName}</span>
            <h3 class="card-title">${image.title}</h3>
        </div>
    `;
  }

  const handleClick = () => {
    if (isVideo) {
      openVideoModal(`assets/images/${image.src}`, image.title);
    } else {
      const imageIndex = currentImages.findIndex(img => img.src === image.src);
      openModal(`assets/images/${image.src}`, image.title, imageIndex);
    }
  };

  card.addEventListener("click", handleClick);
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleClick();
    }
  });

  // Initialize icons for video cards
  if (isVideo) {
    setTimeout(() => lucide.createIcons(), 100);
  }

  return card;
}

function createBackButton() {
  const backBtn = document.createElement("button");
  backBtn.classList.add("back-to-categories");
  backBtn.innerHTML = '<i data-lucide="arrow-left"></i> Voltar para Categorias';
  backBtn.addEventListener("click", () => {
    currentView = "categories";
    currentCategoryFilter = null;
    renderGrid();
  });
  return backBtn;
}

function renderGrid(filter = "all") {
  gridContainer.style.opacity = "0";
  showLoading();

  setTimeout(() => {
    gridContainer.innerHTML = "";
    hideLoading();

    // Add back button if viewing images
    if (currentView === "images" && currentCategoryFilter) {
      const backBtn = createBackButton();
      gridContainer.parentElement.insertBefore(backBtn, gridContainer);
      lucide.createIcons();
    } else {
      // Remove back button if exists
      const existingBackBtn = document.querySelector(".back-to-categories");
      if (existingBackBtn) {
        existingBackBtn.remove();
      }
    }

    if (currentView === "categories") {
      // Show category cards
      let filteredCategories = categories;

      if (filter === "tapetes") {
        filteredCategories = categories.filter((cat) => cat.type === "tapetes");
      } else if (filter === "modelos") {
        filteredCategories = categories.filter((cat) => cat.type === "modelos");
      }

      // Apply search filter
      if (searchQuery) {
        filteredCategories = filteredCategories.filter((cat) =>
          cat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          cat.description.toLowerCase().includes(searchQuery.toLowerCase())
        );
      }

      if (filteredCategories.length === 0) {
        showEmptyState();
      } else {
        hideEmptyState();
        filteredCategories.forEach((category) => {
          const card = createCategoryCard(category);
          gridContainer.appendChild(card);
        });
      }
    } else {
      // Show images
      let filteredImages = images;

      if (currentCategoryFilter) {
        filteredImages = images.filter(
          (img) => img.category === currentCategoryFilter
        );
      } else if (filter === "tapetes") {
        filteredImages = images.filter((img) =>
          img.category.includes("tapetes")
        );
      } else if (filter === "modelos") {
        filteredImages = images.filter(
          (img) => !img.category.includes("tapetes")
        );
      }

      // Apply search filter
      if (searchQuery) {
        filteredImages = filteredImages.filter((img) =>
          img.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          img.category.toLowerCase().includes(searchQuery.toLowerCase())
        );
      }

      // Store current images for modal navigation (only if viewing images)
      if (currentView === "images") {
        currentImages = filteredImages;
      }

      if (filteredImages.length === 0) {
        showEmptyState();
      } else {
        hideEmptyState();
        filteredImages.forEach((image) => {
          const card = createCard(image);
          gridContainer.appendChild(card);
        });
      }
    }

    // Trigger reveal for new items
    gridContainer.style.opacity = "1";
    observeElements();
  }, 200);
}

// --- Search Functionality ---

function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

if (searchInput) {
  searchInput.addEventListener("input", debounce((e) => {
    searchQuery = e.target.value.trim();
    renderGrid();
  }, 300));
}

function clearSearch() {
  if (searchInput) {
    searchInput.value = "";
    searchQuery = "";
    renderGrid();
  }
}

// Make clearSearch available globally
window.clearSearch = clearSearch;

// --- Filter Interactions ---

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    const filterValue = btn.getAttribute("data-filter");
    currentView = "categories";
    currentCategoryFilter = null;
    searchQuery = "";
    if (searchInput) searchInput.value = "";
    renderGrid(filterValue);
  });
});

// --- Modal ---

const modal = document.getElementById("imageModal");
const modalImg = document.getElementById("modalImage");
const modalCaption = document.getElementById("caption");
const closeModal = document.getElementsByClassName("close-modal")[0];
const modalPrev = document.querySelector(".modal-prev");
const modalNext = document.querySelector(".modal-next");

function openModal(src, title, imageIndex = 0) {
  currentImageIndex = imageIndex >= 0 ? imageIndex : currentImages.findIndex(img => `assets/images/${img.src}` === src);
  if (currentImageIndex < 0) currentImageIndex = 0;
  
  modal.style.display = "block";
  document.body.style.overflow = "hidden";
  updateModalImage();
  
  // Initialize icons for modal navigation
  lucide.createIcons();
  
  // Focus management for accessibility
  if (closeModal) {
    closeModal.focus();
  }
}

function updateModalImage() {
  if (currentImages.length === 0) return;
  
  const currentImage = currentImages[currentImageIndex];
  modalImg.src = `assets/images/${currentImage.src}`;
  modalImg.alt = currentImage.title;
  modalCaption.textContent = currentImage.title;
  
  // Update navigation buttons visibility
  if (modalPrev) {
    modalPrev.style.display = currentImages.length > 1 ? "flex" : "none";
  }
  if (modalNext) {
    modalNext.style.display = currentImages.length > 1 ? "flex" : "none";
  }
}

function nextImage() {
  if (currentImages.length === 0) return;
  currentImageIndex = (currentImageIndex + 1) % currentImages.length;
  updateModalImage();
}

function prevImage() {
  if (currentImages.length === 0) return;
  currentImageIndex = (currentImageIndex - 1 + currentImages.length) % currentImages.length;
  updateModalImage();
}

function closeModalFunc() {
  modal.style.display = "none";
  document.body.style.overflow = "";
}

// Store original close function
const originalCloseModalFunc = function() {
  modal.style.display = "none";
  document.body.style.overflow = "";
};

// Enhanced close function that handles videos
function closeModalFunc() {
  // Pause video if playing
  const modalVideo = modal.querySelector(".modal-video");
  if (modalVideo) {
    modalVideo.pause();
    modalVideo.src = "";
    modalVideo.style.display = "none";
  }
  
  // Show image again
  modalImg.style.display = "block";
  
  // Restore navigation buttons if there are multiple images
  if (modalPrev && currentImages.length > 1 && !currentImages.some(img => img.type === "video" || img.src.endsWith(".mp4"))) {
    modalPrev.style.display = "flex";
  }
  if (modalNext && currentImages.length > 1 && !currentImages.some(img => img.type === "video" || img.src.endsWith(".mp4"))) {
    modalNext.style.display = "flex";
  }
  
  originalCloseModalFunc();
}

closeModal.onclick = closeModalFunc;

if (modalPrev) {
  modalPrev.addEventListener("click", prevImage);
}

if (modalNext) {
  modalNext.addEventListener("click", nextImage);
}

window.onclick = function (event) {
  if (event.target == modal) {
    closeModalFunc();
  }
};

// Keyboard navigation
document.addEventListener("keydown", function(event) {
  if (modal.style.display === "block") {
    if (event.key === "Escape") {
      closeModalFunc();
    } else if (event.key === "ArrowLeft") {
      prevImage();
    } else if (event.key === "ArrowRight") {
      nextImage();
    }
  }
});

// Error handling for images
modalImg.addEventListener("error", function() {
  this.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect fill='%23ddd' width='400' height='300'/%3E%3Ctext fill='%23999' font-family='sans-serif' font-size='20' dy='10.5' font-weight='bold' x='50%25' y='50%25' text-anchor='middle'%3EImagem não disponível%3C/text%3E%3C/svg%3E";
  this.alt = "Imagem não disponível";
});

// --- Video Modal ---

function openVideoModal(src, title) {
  // Hide image and show video
  modalImg.style.display = "none";
  
  // Check if video element already exists
  let modalVideo = modal.querySelector(".modal-video");
  if (!modalVideo) {
    modalVideo = document.createElement("video");
    modalVideo.classList.add("modal-video");
    modalVideo.controls = true;
    modalVideo.autoplay = true;
    modalVideo.setAttribute("aria-label", title);
    modal.insertBefore(modalVideo, modalImg);
  }
  
  modalVideo.style.display = "block";
  modalVideo.src = src;
  modalVideo.load(); // Reload video to ensure it plays
  modalCaption.textContent = title;
  
  // Hide navigation buttons for videos
  if (modalPrev) modalPrev.style.display = "none";
  if (modalNext) modalNext.style.display = "none";
  
  modal.style.display = "block";
  document.body.style.overflow = "hidden";
  
  // Focus management
  if (closeModal) {
    closeModal.focus();
  }
}


// --- Scroll Reveal Animation ---

function observeElements() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));
}

// --- Back to Top ---

function createBackToTop() {
  const btn = document.createElement("div");
  btn.classList.add("back-to-top");
  btn.innerHTML = `<i data-lucide="arrow-up"></i>`;
  document.body.appendChild(btn);

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      btn.classList.add("visible");
    } else {
      btn.classList.remove("visible");
    }
  });
}

// --- Loading and Empty States ---

function showLoading() {
  const skeleton = document.getElementById("loading-skeleton");
  if (skeleton) {
    skeleton.style.display = "grid";
  }
}

function hideLoading() {
  const skeleton = document.getElementById("loading-skeleton");
  if (skeleton) {
    skeleton.style.display = "none";
  }
}

function showEmptyState() {
  if (emptyState) {
    emptyState.style.display = "flex";
    lucide.createIcons();
  }
}

function hideEmptyState() {
  if (emptyState) {
    emptyState.style.display = "none";
  }
}

// --- Initialization ---

document.addEventListener("DOMContentLoaded", () => {
  currentView = "categories";
  renderGrid();
  createBackToTop();
  observeElements();
  
  // Initialize search icon
  if (searchInput) {
    lucide.createIcons();
  }

  // Theme Switcher Init
  const themeToggle = document.getElementById("theme-toggle");

  // Check local storage
  const currentTheme = localStorage.getItem("theme");

  // Apply initial theme
  if (currentTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.innerHTML = '<i data-lucide="sun"></i>';
  } else {
    themeToggle.innerHTML = '<i data-lucide="moon"></i>';
  }

  // Toggle Action
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    let theme = "light";
    if (document.body.classList.contains("dark-mode")) {
      theme = "dark";
      themeToggle.innerHTML = '<i data-lucide="sun"></i>';
    } else {
      themeToggle.innerHTML = '<i data-lucide="moon"></i>';
    }

    localStorage.setItem("theme", theme);
    lucide.createIcons(); // Refresh icons specifically for the button
  });

  lucide.createIcons();
  
  // Initialize modal navigation icons
  if (modalPrev || modalNext) {
    lucide.createIcons();
  }
});
