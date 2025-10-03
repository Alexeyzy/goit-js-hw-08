const images = [
  {
    preview:
      'https://cdn.pixabay.com/photo/2019/05/14/16/43/rchids-4202820__480.jpg',
    original:
      'https://cdn.pixabay.com/photo/2019/05/14/16/43/rchids-4202820_1280.jpg',
    description: 'Hokkaido Flower',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2019/05/14/22/05/container-4203677__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2019/05/14/22/05/container-4203677_1280.jpg',
    description: 'Container Haulage Freight',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2019/05/16/09/47/beach-4206785__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2019/05/16/09/47/beach-4206785_1280.jpg',
    description: 'Aerial Beach View',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2016/11/18/16/19/flowers-1835619__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2016/11/18/16/19/flowers-1835619_1280.jpg',
    description: 'Flower Blooms',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2018/09/13/10/36/mountains-3674334__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2018/09/13/10/36/mountains-3674334_1280.jpg',
    description: 'Alpine Mountains',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2019/05/16/23/04/landscape-4208571__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2019/05/16/23/04/landscape-4208571_1280.jpg',
    description: 'Mountain Lake Sailing',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2019/05/17/09/27/the-alps-4209272__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2019/05/17/09/27/the-alps-4209272_1280.jpg',
    description: 'Alpine Spring Meadows',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2019/05/16/21/10/landscape-4208255__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2019/05/16/21/10/landscape-4208255_1280.jpg',
    description: 'Nature Landscape',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2019/05/17/04/35/lighthouse-4208843__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2019/05/17/04/35/lighthouse-4208843_1280.jpg',
    description: 'Lighthouse Coast Sea',
  },
];


const galleryEl = document.querySelector(".gallery");

// Розмітка
const markup = images.map(({ preview, original, description }, index) => `
  <li class="gallery-item">
    <a class="gallery-link" href="${original}">
      <img
        class="gallery-image"
        src="${preview}"
        data-source="${original}"
        data-index="${index}"
        alt="${description}"
      />
    </a>
  </li>
`).join("");

galleryEl.innerHTML = markup;

// модалка
galleryEl.addEventListener("click", onGalleryClick);

let instance = null;
let currentIndex = 0;

function onGalleryClick(e) {
  e.preventDefault();

  const img = e.target.closest(".gallery-image");
  if (!img) return;

  currentIndex = Number(img.dataset.index);
  showModal(currentIndex);
}

function showModal(index) {
  const { original, description } = images[index];

  instance = basicLightbox.create(`
    <div class="modal">
      <button class="modal-close">×</button>
      <img src="${original}" alt="${description}" class="modal-image" />
      <div class="modal-controls">
        <button class="prev">&lt</button>
        <span class="counter">${index + 1} / ${images.length}</span>
        <button class="next">&gt</button>
      </div>
    </div>
  `, {
    onShow: (instance) => {
      document.addEventListener('keydown', onKeyDown);

      // Закриття
      const modalEl = instance.element().querySelector('.modal');
      modalEl.addEventListener('click', event => {
        const isClickOutside = !event.target.closest('.modal-image') &&
          !event.target.closest('.modal-controls') &&
          !event.target.closest('.modal-close');
        if (isClickOutside) {
          instance.close();
        }
      });
      instance.element().querySelector('.modal-close').onclick = () => instance.close();

      // Кнопки
      instance.element().querySelector('.prev').onclick = () => changeImage(-1);
      instance.element().querySelector('.next').onclick = () => changeImage(1);
    },
    onClose: () => {
      document.removeEventListener('keydown', onKeyDown);
    }
  });

  instance.show();
}

function changeImage(step) {
  currentIndex = (currentIndex + step + images.length) % images.length;
  instance.close();
  showModal(currentIndex);
}

function onKeyDown(e) {
  if (e.key === "ArrowLeft") changeImage(-1);
  if (e.key === "ArrowRight") changeImage(1);
  if (e.key === "Escape" || e.code === "Space") instance.close();
}