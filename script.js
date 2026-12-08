const btn = document.getElementById("theme-btn");
const progressBar = document.getElementById("progress-bar");
const backToTopBtn = document.getElementById("back-to-top");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
  document.body.classList.add("dark-mode");
  if (btn) btn.textContent = "☀️ Light Mode";
}

function toggleTheme() {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    localStorage.setItem("theme", "dark");
    if (btn) btn.textContent = "☀️ Light Mode";
  } else {
    localStorage.setItem("theme", "light");
    if (btn) btn.textContent = "🌙 Dark Mode";
  }
}

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  if (progressBar) progressBar.style.width = scrollPercent + "%";

  if (backToTopBtn) {
    if (scrollTop > 200) {
      backToTopBtn.classList.add("show");
    } else {
      backToTopBtn.classList.remove("show");
    }
  }
});

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}
