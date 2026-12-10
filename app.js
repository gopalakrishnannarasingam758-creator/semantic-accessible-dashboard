
import { fetchPosts } from "./api.js";

const postsContainer = document.getElementById("posts");
const searchInput = document.getElementById("search");
const sortSelect = document.getElementById("sort");
const loading = document.getElementById("loading");
const errorBanner = document.getElementById("error");
const categoryButtons = document.querySelectorAll("[data-category]");

let posts = [];
let activeCategory = "all";

function renderPosts() {
  const query = searchInput.value.toLowerCase();

  let results = posts.filter(post => {
    const matchesSearch =
      post.title.toLowerCase().includes(query) ||
      post.body.toLowerCase().includes(query);

    const matchesCategory =
      activeCategory === "all" ||
      String(post.userId) === activeCategory;

    return matchesSearch && matchesCategory;
  });

  if (sortSelect.value === "az") {
    results.sort((a, b) => a.title.localeCompare(b.title));
  } else if (sortSelect.value === "za") {
    results.sort((a, b) => b.title.localeCompare(a.title));
  }

  postsContainer.replaceChildren();

  if (results.length === 0) {
    postsContainer.textContent = "No posts found.";
    return;
  }

  results.forEach(post => {
    const article = document.createElement("article");
    const heading = document.createElement("h3");
    const paragraph = document.createElement("p");

    heading.textContent = post.title;
    paragraph.textContent = post.body;

    article.append(heading, paragraph);
    postsContainer.appendChild(article);
  });
}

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

    renderPosts();
  } catch (error) {
    errorBanner.textContent =
      "Unable to load posts. Please refresh and try again.";
  } finally {
    loading.textContent = "";
  }
}

searchInput.addEventListener("input", renderPosts);
sortSelect.addEventListener("change", renderPosts);

categoryButtons.forEach(button => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category;
    renderPosts();
  });
});

loadPosts();
