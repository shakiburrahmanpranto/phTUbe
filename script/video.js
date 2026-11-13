const API_URL = "https://www.googleapis.com/youtube/v3/search";

const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-btn");

const videosContainer = document.getElementById("videos-container");
const videoCount = document.getElementById("video-count");
const resultsTitle = document.getElementById("results-title");

const loadMoreBtn = document.getElementById("load-more-btn");

const videoModal = document.getElementById("video-modal");
const modalContent = document.getElementById("modal-content");
const closeModal = document.getElementById("close-modal");

let currentQuery = "";
let nextPageToken = null;
let isLoading = false;

// Escape HTML
function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[character];
  });
}

// Loading state
function showLoading() {
  videosContainer.innerHTML = `
    <div class="loading-state">
      <div class="loader"></div>
      <p>Searching YouTube videos...</p>
    </div>
  `;
}

// Error state
function showError(message) {
  videosContainer.innerHTML = `
    <div class="empty-state">
      <div class="empty-icon">!</div>
      <h3>Unable to load videos</h3>
      <p>${escapeHTML(message)}</p>
    </div>
  `;

  loadMoreBtn.classList.add("hidden");
}

// Search YouTube
async function searchVideos(query, pageToken = "") {
  if (!query.trim() || isLoading) return;

  if (!YOUTUBE_API_KEY || YOUTUBE_API_KEY === "YOUR_API_KEY_HERE") {
    showError("Please add your YouTube API key inside config.js.");
    return;
  }

  isLoading = true;

  if (!pageToken) {
    currentQuery = query;
    nextPageToken = null;

    showLoading();

    resultsTitle.textContent = `Results for "${query}"`;
    videoCount.textContent = "";
  } else {
    loadMoreBtn.textContent = "Loading...";
    loadMoreBtn.disabled = true;
  }

  try {
    const params = new URLSearchParams({
      part: "snippet",
      q: query,
      type: "video",
      maxResults: "12",
      regionCode: "BD",
      relevanceLanguage: "en",
      safeSearch: "moderate",
      pageToken: pageToken,
      key: YOUTUBE_API_KEY,
    });

    const response = await fetch(`${API_URL}?${params}`);

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error?.message || "YouTube API request failed.");
    }

    const videos = data.items || [];

    nextPageToken = data.nextPageToken || null;

    displayVideos(videos, Boolean(pageToken));

    videoCount.textContent = `${data.pageInfo?.totalResults || videos.length} approximate results`;

    loadMoreBtn.classList.toggle("hidden", !nextPageToken);
  } catch (error) {
    console.error("YouTube search error:", error);
    showError(error.message);
  } finally {
    isLoading = false;
    loadMoreBtn.disabled = false;
    loadMoreBtn.textContent = "Load more videos";
  }
}

// Display videos
function displayVideos(videos, append = false) {
  if (!append) {
    videosContainer.innerHTML = "";
  }

  if (videos.length === 0 && !append) {
    videosContainer.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">⌕</div>
        <h3>No videos found</h3>
        <p>Try searching with another keyword.</p>
      </div>
    `;

    return;
  }

  const videoHTML = videos
    .map((video) => {
      const videoId = video.id.videoId;

      const title = escapeHTML(video.snippet.title);
      const channel = escapeHTML(video.snippet.channelTitle);
      const description = escapeHTML(video.snippet.description);

      const thumbnail =
        video.snippet.thumbnails.high?.url ||
        video.snippet.thumbnails.medium?.url ||
        video.snippet.thumbnails.default?.url;

      const date = new Date(video.snippet.publishedAt).toLocaleDateString();

      return `
        <article class="video-card">

          <div
            class="thumbnail-container"
            data-video-id="${escapeHTML(videoId)}"
          >
            <img
              src="${escapeHTML(thumbnail)}"
              alt="${title}"
              class="video-thumbnail"
              loading="lazy"
            />

            <div class="play-overlay">
              <span>▶</span>
            </div>
          </div>

          <div class="video-info">

            <div class="youtube-avatar">
              ${channel.charAt(0).toUpperCase()}
            </div>

            <div class="video-text">

              <h3
                class="video-title"
                data-video-id="${escapeHTML(videoId)}"
              >
                ${title}
              </h3>

              <p class="author-name">
                ${channel}
              </p>

              <p class="video-meta">
                Published ${date}
              </p>

            </div>
          </div>

          <p class="video-description">
            ${description}
          </p>

        </article>
      `;
    })
    .join("");

  videosContainer.insertAdjacentHTML("beforeend", videoHTML);
}

// Play video
function playVideo(videoId) {
  modalContent.innerHTML = `
    <div class="player-wrapper">
      <iframe
        src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0"
        title="YouTube video player"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerpolicy="strict-origin-when-cross-origin"
        allowfullscreen
      ></iframe>
    </div>
  `;

  videoModal.showModal();
}

// Event delegation for video cards
videosContainer.addEventListener("click", (event) => {
  const videoElement = event.target.closest("[data-video-id]");

  if (!videoElement) return;

  const videoId = videoElement.dataset.videoId;

  playVideo(videoId);
});

// Search button
searchBtn.addEventListener("click", () => {
  const query = searchInput.value.trim();

  if (query) {
    searchVideos(query);
  }
});

// Enter key search
searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    const query = searchInput.value.trim();

    if (query) {
      searchVideos(query);
    }
  }
});

// Category suggestions
document.querySelectorAll(".suggestion").forEach((button) => {
  button.addEventListener("click", () => {
    document
      .querySelectorAll(".suggestion")
      .forEach((btn) => btn.classList.remove("active"));

    button.classList.add("active");

    const query = button.dataset.query;

    searchInput.value = query;

    searchVideos(query);

    document
      .getElementById("results-section")
      .scrollIntoView({ behavior: "smooth" });
  });
});

// Load more
loadMoreBtn.addEventListener("click", () => {
  if (nextPageToken && currentQuery) {
    searchVideos(currentQuery, nextPageToken);
  }
});

// Close player
closeModal.addEventListener("click", () => {
  videoModal.close();
  modalContent.innerHTML = "";
});

// Close modal by clicking outside
videoModal.addEventListener("click", (event) => {
  if (event.target === videoModal) {
    videoModal.close();
    modalContent.innerHTML = "";
  }
});
