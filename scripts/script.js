const typeSelect = document.getElementById("type");
const distanceSelect = document.getElementById("distance");
const categorySelect = document.getElementById("category");

function toNumber(value, fallback = null) {
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

function applyEventFilters() {
  const typeVal = (typeSelect?.value || "any").toLowerCase();
  const categoryVal = (categorySelect?.value || "any").toLowerCase();
  const distanceVal = distanceSelect?.value || "any";
  const distanceNum =
    distanceVal === "any" ? null : toNumber(distanceVal, null);

  document.querySelectorAll(".divEvens2 .events-type").forEach((card) => {
    const metaEl = card.querySelector(
      "[data-type][data-distance][data-category]"
    );
    if (!metaEl) {
      card.style.display = "";
      return;
    }

    const cardType = (metaEl.dataset.type || "").toLowerCase();
    const cardCategory = (metaEl.dataset.category || "").toLowerCase();
    const cardDistanceNum = toNumber(metaEl.dataset.distance, null);

    let show = true;

    if (typeVal !== "any" && cardType !== typeVal) {
      show = false;
    }

    if (show && categoryVal !== "any" && cardCategory !== categoryVal) {
      show = false;
    }
    if (
      show &&
      distanceNum !== null &&
      cardDistanceNum !== null &&
      !(cardDistanceNum <= distanceNum)
    ) {
      show = false;
    }

    card.style.display = show ? "" : "none";
  });
}

[typeSelect, distanceSelect, categorySelect].forEach((el) => {
  if (el) el.addEventListener("change", applyEventFilters);
});

window.addEventListener("DOMContentLoaded", applyEventFilters);

const searchBtn = document.querySelector(".search-btn");
if (searchBtn) {
  searchBtn.addEventListener("click", () => {
    const query = document.querySelector(".search-input")?.value?.trim() || "";
    const location = document.querySelector(".loc-input")?.value?.trim() || "";
    if (query || location) {
      alert(`Searching for "${query}" events near ${location || "your area"}`);
    } else {
      alert("Please enter a search term.");
    }
  });
}
