const photos = [
  {
    id: 101,
    imageURL: "https://picsum.photos/id/1015/900/600",
    title: "Pine Valley",
    category: "Nature",
    description: "Cloudy weather over a pine valley trail."
  },
  {
    id: 102,
    imageURL: "https://picsum.photos/id/1020/900/600",
    title: "Mallard Duck",
    category: "Animals",
    description: "Duck gliding in a still water surface."
  },
  {
    id: 103,
    imageURL: "https://picsum.photos/id/1040/900/600",
    title: "Old Stone Bridge",
    category: "Architecture",
    description: "Stone bridge showing old urban architecture."
  },
  {
    id: 104,
    imageURL: "https://picsum.photos/id/1056/900/600",
    title: "Canyon Light",
    category: "Nature",
    description: "Sunlight cutting through canyon walls."
  },
  {
    id: 105,
    imageURL: "https://picsum.photos/id/1074/900/600",
    title: "Urban Blocks",
    category: "Architecture",
    description: "Straight lines and windows in city blocks."
  },
  {
    id: 106,
    imageURL: "https://picsum.photos/id/593/900/600",
    title: "Brown Horse",
    category: "Animals",
    description: "Close portrait of a horse in daylight."
  }
];

const filterBar = document.querySelector("#filterBar");
const galleryRoot = document.querySelector("#galleryRoot");
const modalOverlay = document.querySelector("#modalOverlay");
const modalPhoto = document.querySelector("#modalPhoto");
const modalHeading = document.querySelector("#modalHeading");
const modalText = document.querySelector("#modalText");
const modalClose = document.querySelector("#modalClose");

let chosenCategory = "All";

function getCategories() {
  return ["All", ...new Set(photos.map((photo) => photo.category))];
}

function drawFilterButtons() {
  const categories = getCategories();
  filterBar.innerHTML = "";
  categories.forEach((label) => {
    const btn = document.createElement("button");
    btn.textContent = label;
    btn.dataset.category = label;
    if (label === chosenCategory) {
      btn.classList.add("active-filter");
    }
    filterBar.appendChild(btn);
  });
}

function buildTile(photo) {
  const item = document.createElement("article");
  item.className = "tile";
  item.dataset.id = String(photo.id);
  item.dataset.category = photo.category;
  item.innerHTML = `
    <img src="${photo.imageURL}" alt="${photo.title}" />
    <div class="content">
      <h3>${photo.title}</h3>
      <span class="chip">${photo.category}</span>
    </div>
  `;
  return item;
}

function drawGallery() {
  const visible =
    chosenCategory === "All"
      ? photos
      : photos.filter((photo) => photo.category === chosenCategory);

  galleryRoot.innerHTML = "";
  const frag = document.createDocumentFragment();
  visible.forEach((photo) => frag.appendChild(buildTile(photo)));
  galleryRoot.appendChild(frag);
}

function runFilterAnimation(nextCategory) {
  galleryRoot.classList.add("fade");
  setTimeout(() => {
    chosenCategory = nextCategory;
    drawFilterButtons();
    drawGallery();
    galleryRoot.classList.remove("fade");
  }, 180);
}

function openPhotoModal(photo) {
  modalPhoto.src = photo.imageURL;
  modalPhoto.alt = photo.title;
  modalHeading.textContent = photo.title;
  modalText.textContent = photo.description;
  modalOverlay.classList.add("open");
}

function closePhotoModal() {
  modalOverlay.classList.remove("open");
}

filterBar.addEventListener("click", (event) => {
  const btn = event.target.closest("button[data-category]");
  if (!btn) {
    return;
  }
  const nextCategory = btn.dataset.category;
  if (!nextCategory || nextCategory === chosenCategory) {
    return;
  }
  runFilterAnimation(nextCategory);
});

galleryRoot.addEventListener("click", (event) => {
  const tile = event.target.closest(".tile");
  if (!tile) {
    return;
  }

  const selected = photos.find((photo) => String(photo.id) === tile.dataset.id);
  if (selected) {
    openPhotoModal(selected);
  }
});

modalClose.addEventListener("click", closePhotoModal);

modalOverlay.addEventListener("click", (event) => {
  if (event.target === modalOverlay) {
    closePhotoModal();
  }
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closePhotoModal();
  }
});

drawFilterButtons();
drawGallery();
