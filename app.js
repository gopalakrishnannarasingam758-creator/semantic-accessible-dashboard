
import { fetchPosts } from "./api.js";

const postsContainer = document.getElementById("posts");
const searchInput = document.getElementById("search");
const loading = document.getElementById("loading");
const errorBanner = document.getElementById("error");

let posts = [];
let filteredPosts = [];

async function loadPosts() {
  loading.textContent = "Loading posts...";
  errorBanner.textContent = "";

  try {
    const cached = localStorage.getItem("dashboardPosts");

    if (cached) {
      posts = JSON.parse(cached);
    } else {
      posts = await fetchPosts();
      localStorage.setItem("dashboardPosts", JSON.stringify(posts));
    }

    filteredPosts = [...posts];
    renderPosts();
  } catch (error) {
    errorBanner.textContent =
      "Unable to load data. Please try again.";
  } finally {
    loading.textContent = "";
  }
}

function renderPosts() {
  postsContainer.innerHTML = "";

  filteredPosts.forEach(post => {
    const article = document.createElement("article");
    const heading = document.createElement("h3");
    const paragraph = document.createElement("p");

    heading.textContent = post.title;
    paragraph.textContent = post.body;

    article.append(heading, paragraph);
    postsContainer.appendChild(article);
  });
}

searchInput.addEventListener("input", event => {
  const query = event.target.value.toLowerCase();

  filteredPosts = posts.filter(post =>
    post.title.toLowerCase().includes(query)
  );

  renderPosts();
});

loadPosts();
