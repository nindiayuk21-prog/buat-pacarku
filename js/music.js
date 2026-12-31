// lagu: Stephen Sanchez - Until I Found You
const YOUTUBE_VIDEO_ID = 'GxldQ9eX2wo';

// kalau mau pakai file mp3 sendiri biar jalan offline:
// taruh di assest/music/until-i-found-you.mp3 lalu ubah jadi true
const USE_LOCAL_MP3 = false;
const LOCAL_MP3_PATH = 'assest/music/until-i-found-you.mp3';

let ytPlayer = null;
let ytReady = false;
let localAudio = null;
let isPlaying = false;
let pendingPlay = false;

function setMusicUI(playing, customText) {
    const btn = document.getElementById('musicBtn');
    const icon = document.getElementById('musicIcon');
    const status = document.getElementById('musicStatus');
    isPlaying = playing;

    if (btn) btn.classList.toggle('playing', playing);
    if (icon) icon.textContent = playing ? '❚❚' : '▶';
    if (status) {
        status.textContent = customText || (playing ? 'sedang diputar · Stephen Sanchez' : 'tap buat putar · Stephen Sanchez');
    }
}

function playMusic() {
    if (USE_LOCAL_MP3 && localAudio) {
        localAudio.play().then(function () {
            setMusicUI(true);
        }).catch(function () {
            setMusicUI(false, 'tap buat putar · Stephen Sanchez');
        });
        return;
    }

    if (ytReady && ytPlayer && typeof ytPlayer.playVideo === 'function') {
        try {
            ytPlayer.unMute();
            ytPlayer.setVolume(80);
            ytPlayer.playVideo();
        } catch (err) {
            setMusicUI(false, 'tap buat putar · Stephen Sanchez');
        }
    } else {
        pendingPlay = true;
        setMusicUI(false, 'lagi nyiapin lagu...');
    }
}

function pauseMusic() {
    pendingPlay = false;
    if (USE_LOCAL_MP3 && localAudio) {
        localAudio.pause();
        setMusicUI(false);
        return;
    }

    if (ytReady && ytPlayer && typeof ytPlayer.pauseVideo === 'function') {
        ytPlayer.pauseVideo();
    }
    setMusicUI(false);
}

function toggleMusic() {
    if (isPlaying) {
        pauseMusic();
    } else {
        playMusic();
    }
}

function loadYouTubeAPI() {
    if (window.YT && window.YT.Player) {
        setupYouTubePlayer();
        return;
    }

    const tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    tag.async = true;
    tag.onerror = function () {
        setMusicUI(false, 'butuh internet / mp3 lokal');
    };
    document.head.appendChild(tag);

    window.onYouTubeIframeAPIReady = setupYouTubePlayer;
}

function setupYouTubePlayer() {
    if (ytPlayer) return;
    const playerVars = {
        autoplay: 0,
        controls: 0,
        loop: 1,
        playlist: YOUTUBE_VIDEO_ID,
        rel: 0,
        playsinline: 1,
        modestbranding: 1,
        start: 0
    };
    if (window.location && window.location.protocol && window.location.protocol.indexOf('http') === 0) {
        playerVars.origin = window.location.origin;
    }

    ytPlayer = new YT.Player('ytPlayer', {
        height: '200',
        width: '200',
        videoId: YOUTUBE_VIDEO_ID,
        playerVars: playerVars,
        events: {
            onReady: function () {
                ytReady = true;
                if (pendingPlay) {
                    pendingPlay = false;
                    playMusic();
                } else {
                    setMusicUI(false);
                }
            },
            onStateChange: function (e) {
                if (e.data === YT.PlayerState.PLAYING) {
                    setMusicUI(true);
                } else if (e.data === YT.PlayerState.PAUSED) {
                    setMusicUI(false);
                } else if (e.data === YT.PlayerState.ENDED) {
                    ytPlayer.seekTo(0);
                    ytPlayer.playVideo();
                }
            },
            onError: function () {
                setMusicUI(false, 'buka lewat link Netlify / Live Server');
            }
        }
    });
}

function initMusic() {
    const btn = document.getElementById('musicBtn');
    if (btn) {
        btn.addEventListener('click', function (e) {
            e.stopPropagation();
            toggleMusic();
        });
    }

    if (USE_LOCAL_MP3) {
        localAudio = new Audio(LOCAL_MP3_PATH);
        localAudio.loop = true;
        localAudio.volume = 0.7;
        setMusicUI(false);
    } else {
        loadYouTubeAPI();
    }

    // auto mulai pas sentuhan/klik pertama (biar gak keblok browser)
    let autoStarted = false;
    function startOnFirstGesture(e) {
        if (autoStarted) return;
        if (e.target.closest && e.target.closest('#musicBtn')) {
            autoStarted = true;
            return;
        }
        autoStarted = true;
        playMusic();
        document.removeEventListener('pointerdown', startOnFirstGesture);
    }
    document.addEventListener('pointerdown', startOnFirstGesture);
}
