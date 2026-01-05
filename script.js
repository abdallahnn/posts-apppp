const postsContainer = document.getElementById("posts-container");
const searchInput = document.getElementById("search");

let allPosts = [];

// Loading ///////////////////////
postsContainer.innerHTML = "<p>Loading posts...</p>";

fetch("https://dummyjson.com/posts")
  .then(res => res.json())
  .then(data => {
    allPosts = data.posts;
    renderPosts(allPosts);
  })
  .catch(() => {
    postsContainer.innerHTML = "<p>Failed to load posts</p>";
  });

function renderPosts(posts) {
  postsContainer.innerHTML = "";

  posts.forEach(post => {
    const card = document.createElement("div");
    card.className = "post";

    card.innerHTML = `
      <h3>${post.title}</h3>
      <p>${post.body}</p>
    `;

    postsContainer.appendChild(card);
  });
}

// Search /////////////////////////////////
searchInput.addEventListener("input", () => {
  const value = searchInput.value.toLowerCase();

  const filtered = allPosts.filter(post =>
    post.title.toLowerCase().includes(value) ||
    post.body.toLowerCase().includes(value)
  );

  renderPosts(filtered);
});
