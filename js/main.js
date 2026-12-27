
async function loadMedia() {
    try {
        const response = await fetch('../data/public-media.json');

        if (!response.ok) {
            throw new Error('Medienkatalog konnte nicht geladen werden.');
        }

        return await response.json();

    } catch (error) {
        console.error(error);
        return null;
    }
}


function createMediaCard(item, type) {
    const card = document.createElement('a');

    card.className = 'media-card';

    const imageClass = type === 'video' ? 'video' : 'photo';
    const basePath = type === 'video' ? '../videos/' : '../photos/';

    card.href = `${basePath}${item.id}/`;

    const imageContainer = document.createElement('div');
    imageContainer.className = `media-card-image ${imageClass}`;

    const image = document.createElement('img');
    image.src = resolveMediaUrl(item.thumbnail);
    image.alt = item.title;
    image.loading = 'lazy';

    imageContainer.appendChild(image);

    const title = document.createElement('h2');
    title.textContent = item.title;

    const description = document.createElement('p');
    description.textContent = item.description || '';

    card.append(imageContainer, title, description);

    return card;
}


async function renderMediaOverview(type) {
    const catalog = await loadMedia();

    if (!catalog) return;

    const container = document.querySelector('.media-grid');

    if (!container) return;

    const items = type === 'video'
        ? catalog.videos
        : catalog.galleries;

    const publicItems = items.filter(
        item => item.visibility === 'public'
    );

    publicItems.forEach(item => {
        container.appendChild(createMediaCard(item, type));
    });
}


document.addEventListener('DOMContentLoaded', () => {
    const mediaType = document.body.dataset.mediaType;

    if (mediaType) {
        renderMediaOverview(mediaType);
    }
});
