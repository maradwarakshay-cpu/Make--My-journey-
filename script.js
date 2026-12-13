const tabs = document.querySelectorAll(".search-tab");
const searchForm = document.querySelector("#searchForm");
const destination = document.querySelector("#destination");
const toast = document.querySelector("#toast");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");
  });
});

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const activeTab = document.querySelector(".search-tab.active");
  const place = destination.value.trim() || "your destination";
  toast.textContent = `Searching ${activeTab.dataset.type.toLowerCase()} in ${place}`;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2600);
});
