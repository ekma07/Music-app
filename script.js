// 🎵 Données des chansons
const songs = [
    {
        title: "Bohemian Rhapsody",
        artist: "Queen",
        cover: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
    },
    {
        title: "Hotel California",
        artist: "Eagles",
        cover: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
    },
    {
        title: "Sweet Child O' Mine",
        artist: "Guns N' Roses",
        cover: "https://images.unsplash.com/photo-1494232410401-ad00d5433cfa?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
    },
    {
        title: "Imagine",
        artist: "John Lennon",
        cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"
    },
    {
        title: "Billie Jean",
        artist: "Michael Jackson",
        cover: "https://images.unsplash.com/photo-1508700929628-666bc8bd84ea?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3"
    }
];

// 🎛️ Éléments DOM
const coverImage = document.getElementById('coverImage');
const songTitle = document.getElementById('songTitle');
const songArtist = document.getElementById('songArtist');
const audio = new Audio();
const progressContainer = document.getElementById('progressContainer');
const progress = document.getElementById('progress');
const currentTimeEl = document.getElementById('currentTime');
const durationEl = document.getElementById('duration');
const playPauseBtn = document.getElementById('playPauseBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const playlistEl = document.getElementById('playlist');
const volumeSlider = document.getElementById('volumeSlider');
const albumCover = document.getElementById('albumCover');
const coverCaption = document.getElementById('coverCaption');

// 🔄 Variables d'état
let currentSongIndex = 0;
let isPlaying = false;
let progressRafId = null;

// ⚙️ Init helpers
function formatTime(seconds) {
    if (isNaN(seconds) || seconds === Infinity) return '0:00';
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
}

function setActivePlaylistItem(index) {
    const items = playlistEl.querySelectorAll('.playlist-item');
    items.forEach((el, i) => {
        if (i === index) el.classList.add('active');
        else el.classList.remove('active');
    });
}

function loadSong(index) {
    const song = songs[index];
    if (!song) return;
    currentSongIndex = index;
    audio.src = song.audio;
    coverImage.src = song.cover;
    songTitle.textContent = song.title;
    songArtist.textContent = song.artist;
    if (coverCaption) coverCaption.textContent = `${song.title} — ${song.artist}`;
    setActivePlaylistItem(index);
    // Reset ARIA progress until metadata arrives
    progressContainer.setAttribute('aria-valuemax', '0');
    progressContainer.setAttribute('aria-valuenow', '0');
    progressContainer.setAttribute('aria-valuetext', '0:00 sur 0:00');
}

function playSong() {
    audio.play().then(() => {
        isPlaying = true;
        playPauseBtn.textContent = '⏸';
        playPauseBtn.setAttribute('aria-label', 'Pause');
        playPauseBtn.setAttribute('aria-pressed', 'true');
        albumCover.classList.add('playing');
        startProgressLoop();
    }).catch(() => {
        // Ignore autoplay errors; will play on user gesture
    });
}

function pauseSong() {
    audio.pause();
    isPlaying = false;
    playPauseBtn.textContent = '▶';
    playPauseBtn.setAttribute('aria-label', 'Lire');
    playPauseBtn.setAttribute('aria-pressed', 'false');
    albumCover.classList.remove('playing');
    stopProgressLoop(true);
}

function togglePlay() {
    if (isPlaying) pauseSong();
    else playSong();
}

function nextSong() {
    const nextIndex = (currentSongIndex + 1) % songs.length;
    loadSong(nextIndex);
    playSong();
}

function prevSong() {
    const prevIndex = (currentSongIndex - 1 + songs.length) % songs.length;
    loadSong(prevIndex);
    playSong();
}

function updateProgress() {
    const { currentTime, duration } = audio;
    if (!duration || duration === Infinity) return;
    const percent = (currentTime / duration) * 100;
    progress.style.width = `${percent}%`;
    currentTimeEl.textContent = formatTime(currentTime);
    durationEl.textContent = formatTime(duration);
    // ARIA sync
    progressContainer.setAttribute('aria-valuemin', '0');
    progressContainer.setAttribute('aria-valuemax', String(Math.floor(duration)));
    progressContainer.setAttribute('aria-valuenow', String(Math.floor(currentTime)));
    progressContainer.setAttribute('aria-valuetext', `${formatTime(currentTime)} sur ${formatTime(duration)}`);
}

function startProgressLoop() {
    if (progressRafId) cancelAnimationFrame(progressRafId);
    const loop = () => {
        updateProgress();
        progressRafId = requestAnimationFrame(loop);
    };
    progressRafId = requestAnimationFrame(loop);
}

function stopProgressLoop(updateOnce) {
    if (progressRafId) {
        cancelAnimationFrame(progressRafId);
        progressRafId = null;
    }
    if (updateOnce) updateProgress();
}

function seek(e) {
    const rect = progressContainer.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const ratio = Math.min(Math.max(clickX / rect.width, 0), 1);
    if (audio.duration && audio.duration !== Infinity) {
        audio.currentTime = ratio * audio.duration;
    }
}

function buildPlaylist() {
    playlistEl.innerHTML = '';
    songs.forEach((song, index) => {
        const item = document.createElement('div');
        item.className = 'playlist-item';
        item.innerHTML = `
            <img src="${song.cover}" alt="${song.title}">
            <div class="playlist-info">
                <div class="playlist-title">${song.title}</div>
                <div class="playlist-artist">${song.artist}</div>
            </div>
        `;
        item.addEventListener('click', () => {
            loadSong(index);
            playSong();
        });
        playlistEl.appendChild(item);
    });
}

// 🔗 Event bindings
playPauseBtn.addEventListener('click', togglePlay);
nextBtn.addEventListener('click', nextSong);
prevBtn.addEventListener('click', prevSong);
progressContainer.addEventListener('click', seek);
volumeSlider.addEventListener('input', () => {
    audio.volume = Number(volumeSlider.value);
});

audio.addEventListener('timeupdate', updateProgress);
audio.addEventListener('loadedmetadata', updateProgress);
audio.addEventListener('ended', nextSong);

// ⌨️ Keyboard controls
function handleKeydown(e) {
    const target = e.target;
    if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) {
        return;
    }
    switch (e.key) {
        case ' ': // Space
            e.preventDefault();
            togglePlay();
            break;
        case 'ArrowRight':
            e.preventDefault();
            if (audio.duration && audio.duration !== Infinity) {
                audio.currentTime = Math.min(audio.currentTime + 5, audio.duration - 0.01);
            }
            break;
        case 'ArrowLeft':
            e.preventDefault();
            if (audio.duration && audio.duration !== Infinity) {
                audio.currentTime = Math.max(audio.currentTime - 5, 0);
            }
            break;
        case 'ArrowUp':
            e.preventDefault();
            audio.volume = Math.min(1, (audio.volume || 0) + 0.05);
            volumeSlider.value = String(audio.volume);
            break;
        case 'ArrowDown':
            e.preventDefault();
            audio.volume = Math.max(0, (audio.volume || 0) - 0.05);
            volumeSlider.value = String(audio.volume);
            break;
        case 'm':
        case 'M':
            audio.muted = !audio.muted;
            break;
        case 'n':
        case 'N':
            nextSong();
            break;
        case 'p':
        case 'P':
            prevSong();
            break;
        case 'Home':
            if (audio.duration && audio.duration !== Infinity) {
                audio.currentTime = 0;
            }
            break;
        case 'End':
            if (audio.duration && audio.duration !== Infinity) {
                audio.currentTime = Math.max(audio.duration - 0.01, 0);
            }
            break;
        default:
            break;
    }
}
document.addEventListener('keydown', handleKeydown);

// 🚀 Initialize
buildPlaylist();
loadSong(currentSongIndex);
// Set initial volume from slider
audio.volume = Number(volumeSlider.value);
