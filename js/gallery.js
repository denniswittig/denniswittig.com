
let galleryPhotos = [];
let currentPhotoIndex = 0;
let allowOriginalDownloads = false;
let originalArchive = null;


async function loadGallery() {
    const galleryId = document.body.dataset.galleryId;

    const dataElement = document.getElementById('media-data');

    if (!dataElement) {
        throw new Error('Galeriedaten fehlen.');
    }

    const gallery = JSON.parse(dataElement.textContent);

    if (gallery.id !== galleryId) {
        throw new Error('Galerie-ID stimmt nicht überein.');
    }

    document.title = `${gallery.title} | Dennis Wittig`;

    document.getElementById('gallery-title').textContent =
        gallery.title;

    document.getElementById('gallery-description').textContent =
        gallery.description || '';

    document.getElementById('gallery-meta').textContent =
        [gallery.date, gallery.location]
            .filter(Boolean)
            .join(' · ');

    galleryPhotos = gallery.photos || [];
    allowOriginalDownloads = gallery.allowOriginalDownloads === true;
    originalArchive = gallery.originalArchive || null;

    renderGallery();
    setupDownloads();
}


function setupDownloads() {
    const downloadSection =
        document.getElementById('original-downloads');

    const downloadAll =
        document.getElementById('download-all');

    if (
        allowOriginalDownloads &&
        originalArchive &&
        downloadSection &&
        downloadAll
    ) {
        downloadAll.href = resolveMediaUrl(originalArchive);
        downloadAll.setAttribute('download', '');
        downloadSection.hidden = false;
    }
}


function renderGallery() {
    const container = document.getElementById('gallery-grid');

    container.replaceChildren();

    galleryPhotos.forEach((photo, index) => {
        const button = document.createElement('button');

        button.className = 'photo-grid-item';
        button.type = 'button';
        button.setAttribute('aria-label', photo.title || `Foto ${index + 1}`);

        const image = document.createElement('img');

        image.src = resolveMediaUrl(photo.thumbnail || photo.preview);
        image.alt = photo.title || '';
        image.loading = 'lazy';

        button.appendChild(image);

        button.addEventListener('click', () => {
            openLightbox(index);
        });

        container.appendChild(button);
    });
}


function openLightbox(index) {
    currentPhotoIndex = index;

    updateLightbox();

    document.getElementById('lightbox').hidden = false;
}


function closeLightbox() {
    document.getElementById('lightbox').hidden = true;
}


function updateLightbox() {
    const photo = galleryPhotos[currentPhotoIndex];

    document.getElementById('lightbox-image').src =
        resolveMediaUrl(photo.preview);

    document.getElementById('lightbox-image').alt =
        photo.title || '';

    document.getElementById('lightbox-counter').textContent =
        `${currentPhotoIndex + 1} / ${galleryPhotos.length}`;

    const downloadLink =
        document.getElementById('lightbox-download');

    if (
        allowOriginalDownloads &&
        photo.original &&
        downloadLink
    ) {
        downloadLink.href = resolveMediaUrl(photo.original);
        downloadLink.setAttribute('download', '');
        downloadLink.hidden = false;
    } else if (downloadLink) {
        downloadLink.removeAttribute('href');
        downloadLink.hidden = true;
    }
}


function nextPhoto() {
    if (!galleryPhotos.length) return;

    currentPhotoIndex =
        (currentPhotoIndex + 1) % galleryPhotos.length;

    updateLightbox();
}


function previousPhoto() {
    if (!galleryPhotos.length) return;

    currentPhotoIndex =
        (currentPhotoIndex - 1 + galleryPhotos.length)
        % galleryPhotos.length;

    updateLightbox();
}


document.addEventListener('DOMContentLoaded', async () => {
    try {
        await loadGallery();
    } catch (error) {
        console.error(error);
        document.getElementById('gallery-title').textContent =
            'Galerie konnte nicht geladen werden.';
    }

    document.getElementById('lightbox-close')
        .addEventListener('click', closeLightbox);

    document.getElementById('lightbox-next')
        .addEventListener('click', nextPhoto);

    document.getElementById('lightbox-prev')
        .addEventListener('click', previousPhoto);

    document.getElementById('lightbox')
        .addEventListener('click', event => {
            if (event.target.id === 'lightbox') {
                closeLightbox();
            }
        });

    document.addEventListener('keydown', event => {
        if (document.getElementById('lightbox').hidden) return;

        if (event.key === 'Escape') closeLightbox();
        if (event.key === 'ArrowRight') nextPhoto();
        if (event.key === 'ArrowLeft') previousPhoto();
    });
});
