/*
  PUBLIC CONFIGURATION
  Replace these placeholders. No credentials or private API keys are used.
*/
const GITHUB_USERNAME = "lucky1kodi";
const LINKEDIN_REVIEWS_URL = "https://www.linkedin.com/feed/update/urn:li:activity:7518677201987391488/"; // Replace with your public reviews post/profile URL.

document.getElementById("year").textContent = new Date().getFullYear();

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

async function loadRepositories() {
  const grid = document.getElementById("repo-grid");
  const githubUrl = `https://github.com/${encodeURIComponent(GITHUB_USERNAME)}`;
  document.getElementById("github-nav").href = githubUrl;
  document.getElementById("github-all").href = githubUrl;

  if (!GITHUB_USERNAME || GITHUB_USERNAME === "YOUR_GITHUB_USERNAME") {
    grid.innerHTML = '<p class="loading">SET YOUR GITHUB USERNAME IN script.js TO DISPLAY YOUR WORK.</p>';
    return;
  }

  try {
    const response = await fetch(
      `https://api.github.com/users/${encodeURIComponent(GITHUB_USERNAME)}/repos?sort=updated&per_page=6&type=owner`,
      { headers: { Accept: "application/vnd.github+json" } }
    );
    if (!response.ok) throw new Error(`GitHub API: ${response.status}`);
    const repos = await response.json();
    if (!repos.length) {
      grid.innerHTML = '<p class="loading">NO PUBLIC REPOSITORIES FOUND.</p>';
      return;
    }
    grid.innerHTML = repos.map((repo, index) => `
      <a class="repo-card" href="${escapeHTML(repo.html_url)}" target="_blank" rel="noopener noreferrer">
        <span class="repo-number">PROJECT / ${String(index + 1).padStart(2, "0")}</span>
        <h3>${escapeHTML(repo.name)}</h3>
        <p>${escapeHTML(repo.description || "No description added yet.")}</p>
        <div class="repo-meta">
          <span>${escapeHTML(repo.language || "MIXED")}</span>
          <span>★ ${Number(repo.stargazers_count) || 0}</span>
          <span>⑂ ${Number(repo.forks_count) || 0}</span>
        </div>
      </a>
    `).join("");
  } catch (error) {
    grid.innerHTML = '<p class="loading">COULD NOT LOAD GITHUB RIGHT NOW. USE THE GITHUB LINK ABOVE TO VIEW PROJECTS.</p>';
    console.warn(error);
  }
}

const reviewsLink = document.getElementById("linkedin-reviews");
if (LINKEDIN_REVIEWS_URL && LINKEDIN_REVIEWS_URL !== "https://www.linkedin.com/") {
  reviewsLink.href = LINKEDIN_REVIEWS_URL;
}

loadRepositories();
