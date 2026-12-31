document$.subscribe(() => {
  const logo = document.querySelector(".md-header__button.md-logo");
  if (!logo) return;

  logo.href = "https://github.com/voxhugh/lotus";
  logo.target = "_blank";
  logo.rel = "noopener noreferrer";
  logo.setAttribute("aria-label", "Open Lotus on GitHub");
  logo.setAttribute("title", "GitHub repository");
});
