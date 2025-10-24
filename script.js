document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".like-btn");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const likesText = button.nextElementSibling;
      let currentLikes = parseInt(likesText.textContent);
      currentLikes++;
      likesText.textContent = `${currentLikes} Likes`;
    });
  });
});
