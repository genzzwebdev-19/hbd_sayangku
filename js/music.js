/**
 * ===================================================================
 * 🎵 SPECIAL BIRTHDAY EXPERIENCE - MUSIC PLAYER ENGINE (music.js)
 * ===================================================================
 * Manages background playback, vinyl turntable animations, tracklist,
 * progress bar scrubbing, persistent mini-player, and seamless
 * romantic ambient fallback if local MP3 files are missing.
 */

const MusicPlayer = (function () {
  let songs = [];
  let currentTrackIndex = 0;
  let isPlaying = false;
  let audio = new Audio();
  let isSynthActive = false;
  let audioContext = null;
  let synthTimer = null;

  // DOM Elements cache
  let vinylDisc, toneArm, playBtn, prevBtn, nextBtn;
  let trackTitleElem, trackArtistElem, soundWaves;
  let progressBar, progressFill, currTimeElem, totalTimeElem;
  let miniPill, miniThumb, miniTitle, miniPlayBtn;
  let songsListContainer;

  function init(configSongs) {
    songs = configSongs || [];
    cacheDOM();
    bindEvents();

    if (songs.length > 0) {
      loadTrack(0, false);
      renderTracklist();
    }
  }

  function cacheDOM() {
    vinylDisc = document.getElementById("vinyl-disc");
    toneArm = document.getElementById("tone-arm");
    playBtn = document.getElementById("ctrl-play-btn");
    prevBtn = document.getElementById("ctrl-prev-btn");
    nextBtn = document.getElementById("ctrl-next-btn");

    trackTitleElem = document.getElementById("current-track-title");
    trackArtistElem = document.getElementById("current-track-artist");
    soundWaves = document.getElementById("sound-waves");

    progressBar = document.getElementById("progress-bar-bg");
    progressFill = document.getElementById("progress-bar-fill");
    currTimeElem = document.getElementById("current-time");
    totalTimeElem = document.getElementById("total-time");

    miniPill = document.getElementById("mini-player-pill");
    miniThumb = document.getElementById("mini-thumb");
    miniTitle = document.getElementById("mini-title");
    miniPlayBtn = document.getElementById("mini-play-btn");

    songsListContainer = document.getElementById("songs-list");
  }

  function bindEvents() {
    if (playBtn) playBtn.addEventListener("click", togglePlay);
    if (prevBtn) prevBtn.addEventListener("click", prevTrack);
    if (nextBtn) nextBtn.addEventListener("click", nextTrack);

    if (miniPlayBtn) {
      miniPlayBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        togglePlay();
      });
    }

    if (miniPill) {
      miniPill.addEventListener("click", function () {
        if (typeof Navigation !== "undefined") {
          Navigation.goToSection("playlist");
        }
      });
    }

    if (progressBar) {
      progressBar.addEventListener("click", seekTrack);
    }

    // Audio native events
    audio.addEventListener("timeupdate", updateProgress);
    audio.addEventListener("ended", nextTrack);
    audio.addEventListener("error", function () {
      // If local audio file is missing or fails to decode, switch smoothly to synth ambient mode!
      console.info("Notice: MP3 not found or blocked, activating romantic Web Audio melody mode.");
      activateRomanticSynthFallback();
    });
  }

  function loadTrack(index, autoPlay = true) {
    if (!songs || songs.length === 0) return;
    currentTrackIndex = (index + songs.length) % songs.length;
    const track = songs[currentTrackIndex];

    stopSynth();

    // Update Player UI
    if (trackTitleElem) trackTitleElem.textContent = track.title;
    if (trackArtistElem) trackArtistElem.textContent = track.artist;

    // Update Vinyl cover
    const vinylImg = document.querySelector(".vinyl-label img");
    if (vinylImg && track.cover) {
      vinylImg.src = track.cover;
    }

    // Update Mini Player
    if (miniTitle) miniTitle.textContent = track.title;
    const miniImg = document.querySelector(".mini-thumb img");
    if (miniImg && track.cover) {
      miniImg.src = track.cover;
    }

    // Update tracklist highlights
    updateActiveTrackHighlight();

    // Reset progress
    if (progressFill) progressFill.style.width = "0%";
    if (currTimeElem) currTimeElem.textContent = "00:00";
    if (totalTimeElem) totalTimeElem.textContent = "03:15";

    // Set Audio Source
    audio.src = track.src;
    audio.load();

    if (autoPlay) {
      playAudio();
    }
  }

  function togglePlay() {
    if (isPlaying) {
      pauseAudio();
    } else {
      playAudio();
    }
  }

  function playAudio() {
    if (isPlaying && (isSynthActive || !audio.paused)) return;

    setPlayState(true);

    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setPlayState(true);
        })
        .catch((err) => {
          // Fallback if browser blocks or MP3 file is missing
          console.info("Audio play fallback to synth melody:", err.message);
          activateRomanticSynthFallback();
        });
    } else {
      activateRomanticSynthFallback();
    }
  }

  function pauseAudio() {
    audio.pause();
    stopSynth();
    setPlayState(false);
  }

  function prevTrack() {
    loadTrack(currentTrackIndex - 1, true);
  }

  function nextTrack() {
    loadTrack(currentTrackIndex + 1, true);
  }

  function setPlayState(playing) {
    isPlaying = playing;

    // Play button icon
    const playIcon = `<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>`;
    const pauseIcon = `<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>`;

    if (playBtn) playBtn.innerHTML = playing ? pauseIcon : playIcon;
    if (miniPlayBtn) miniPlayBtn.innerHTML = playing ? pauseIcon : playIcon;

    // Vinyl animation & Tone arm
    if (vinylDisc) {
      if (playing) {
        vinylDisc.classList.add("spinning");
        vinylDisc.classList.remove("paused");
      } else {
        vinylDisc.classList.add("paused");
      }
    }

    if (toneArm) {
      if (playing) {
        toneArm.classList.add("on-record");
      } else {
        toneArm.classList.remove("on-record");
      }
    }

    if (miniThumb) {
      if (playing) {
        miniThumb.classList.add("spinning");
      } else {
        miniThumb.classList.remove("spinning");
      }
    }

    if (soundWaves) {
      if (playing) {
        soundWaves.classList.add("playing");
      } else {
        soundWaves.classList.remove("playing");
      }
    }

    // Mini pill visibility
    if (miniPill) {
      miniPill.style.display = "flex";
    }
  }

  function updateProgress() {
    if (!audio.duration || isNaN(audio.duration)) return;
    const current = audio.currentTime;
    const duration = audio.duration;
    const percent = (current / duration) * 100;

    if (progressFill) progressFill.style.width = `${percent}%`;
    if (currTimeElem) currTimeElem.textContent = formatTime(current);
    if (totalTimeElem) totalTimeElem.textContent = formatTime(duration);
  }

  function seekTrack(e) {
    if (!progressBar) return;
    const rect = progressBar.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const percent = Math.max(0, Math.min(1, clickX / rect.width));

    if (audio.duration && !isNaN(audio.duration)) {
      audio.currentTime = percent * audio.duration;
    }
  }

  function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins < 10 ? "0" : ""}${mins}:${secs < 10 ? "0" : ""}${secs}`;
  }

  function renderTracklist() {
    if (!songsListContainer) return;
    songsListContainer.innerHTML = "";

    songs.forEach((song, idx) => {
      const row = document.createElement("div");
      row.className = `song-row ${idx === currentTrackIndex ? "active" : ""}`;
      row.setAttribute("data-index", idx);
      row.innerHTML = `
        <div class="song-left">
          <div class="song-thumb">
            <img src="${song.cover}" alt="${song.title}" loading="lazy">
          </div>
          <div class="song-meta">
            <div class="song-meta-title">${song.title}</div>
            <div class="song-meta-artist">${song.artist}</div>
          </div>
        </div>
        <div class="song-play-indicator">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polygon points="5 3 19 12 5 21 5 3"></polygon>
          </svg>
        </div>
      `;

      row.addEventListener("click", function () {
        loadTrack(idx, true);
      });

      songsListContainer.appendChild(row);
    });
  }

  function updateActiveTrackHighlight() {
    const rows = document.querySelectorAll(".song-row");
    rows.forEach((r, idx) => {
      if (idx === currentTrackIndex) {
        r.classList.add("active");
      } else {
        r.classList.remove("active");
      }
    });
  }

  /**
   * 🎶 "Shape of My Heart" - Acoustic Guitar Synthesis Engine (Fallback)
   * Plays Dominic Miller's iconic acoustic guitar fingerpicking progression:
   * F#m -> E6 -> Dmaj7 -> C#7 -> Bm -> F#m
   */
  function activateRomanticSynthFallback() {
    if (isSynthActive) return;
    try {
      stopSynth();
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!audioContext) audioContext = new AudioCtx();
      if (audioContext.state === "suspended") {
        audioContext.resume();
      }

      isSynthActive = true;
      setPlayState(true);

      // Acoustic fingerpicking arpeggios of "Shape of My Heart"
      const riffs = [
        // Bar 1: F#m [Bass, arpeggio notes]
        { bass: 185.00, notes: [277.18, 440.00, 415.30, 370.00] },
        // Bar 2: E6 / C#m
        { bass: 164.81, notes: [246.94, 415.30, 370.00, 329.63] },
        // Bar 3: Dmaj7
        { bass: 146.83, notes: [220.00, 370.00, 329.63, 293.66] },
        // Bar 4: C#7
        { bass: 138.59, notes: [207.65, 349.23, 329.63, 277.18] },
        // Bar 5: Bm
        { bass: 123.47, notes: [185.00, 293.66, 277.18, 246.94] },
        // Bar 6: F#m
        { bass: 185.00, notes: [277.18, 440.00, 370.00, 277.18] }
      ];

      let riffIdx = 0;
      let synthProgressSeconds = 0;

      function playNextRiff() {
        if (!isSynthActive || !audioContext) return;
        const currentRiff = riffs[riffIdx % riffs.length];
        riffIdx++;

        // Play bass note
        playPluckNote(currentRiff.bass, 0.12, 1.6);

        // Play arpeggio fingerstyle notes
        currentRiff.notes.forEach((freq, i) => {
          setTimeout(() => {
            if (!isSynthActive) return;
            playPluckNote(freq, 0.08, 1.2);
          }, 180 + i * 240);
        });

        synthProgressSeconds += 2.5;
        if (progressFill) {
          const fakePercent = ((synthProgressSeconds % 278) / 278) * 100;
          progressFill.style.width = `${fakePercent}%`;
        }
        if (currTimeElem) currTimeElem.textContent = formatTime(synthProgressSeconds % 278);
        if (totalTimeElem) totalTimeElem.textContent = "04:38";

        synthTimer = setTimeout(playNextRiff, 2400);
      }

      playNextRiff();
    } catch (err) {
      console.warn("Synth fallback error:", err);
    }
  }

  function playPluckNote(freq, volume = 0.08, duration = 1.2) {
    if (!audioContext) return;
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();

    // Warm guitar acoustic tone
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, audioContext.currentTime);

    const now = audioContext.currentTime;
    gain.gain.setValueAtTime(0.0001, now);
    // Instant attack, logarithmic guitar string decay
    gain.gain.linearRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(audioContext.destination);

    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  function stopSynth() {
    isSynthActive = false;
    if (synthTimer) clearTimeout(synthTimer);
  }

  return {
    init,
    togglePlay,
    play: playAudio,
    pause: pauseAudio,
    next: nextTrack,
    prev: prevTrack,
    loadTrack
  };
})();