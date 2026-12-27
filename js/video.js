
async function loadVideo() {
    const videoId = document.body.dataset.videoId;

    const dataElement = document.getElementById('media-data');

    if (!dataElement) {
        throw new Error('Videodaten fehlen.');
    }

    const videoData = JSON.parse(dataElement.textContent);

    if (videoData.id !== videoId) {
        throw new Error('Video-ID stimmt nicht überein.');
    }

    if (!videoData.source) {
        throw new Error('Videoquelle fehlt.');
    }

    document.title = `${videoData.title} | Dennis Wittig`;

    document.getElementById('video-title').textContent =
        videoData.title;

    document.getElementById('video-description').textContent =
        videoData.description || '';

    document.getElementById('video-meta').textContent =
        [videoData.date, videoData.location]
            .filter(Boolean)
            .join(' · ');

    const player = document.getElementById('video-player');

    player.poster = resolveMediaUrl(videoData.thumbnail);

    player.addEventListener('error', () => {
        document.getElementById('video-error').hidden = false;
    });

    const source = document.createElement('source');

    source.src = resolveMediaUrl(videoData.source);
    source.type = 'video/mp4';

    player.appendChild(source);
    player.load();
}


document.addEventListener('DOMContentLoaded', async () => {
    try {
        await loadVideo();
    } catch (error) {
        console.error(error);

        document.getElementById('video-title').textContent =
            'Video konnte nicht geladen werden.';
    }
});
