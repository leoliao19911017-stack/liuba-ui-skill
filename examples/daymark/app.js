const eventsSection = document.querySelector("#events");
const heading = document.querySelector("#events-title");
const opening = document.querySelector("#opening");
const filters = document.querySelector("#filters");
const edition = document.querySelector(".edition");
const list = document.querySelector("#event-list");
const empty = document.querySelector("#empty");
const notice = document.querySelector("#notice");
const savedLink = document.querySelector("#saved-link");
const template = document.querySelector("#bookmark");
const storageKey = "daymark-bookmarks-v1";
const rows = [...list.querySelectorAll(".event")];
const eventIds = new Set(rows.map(row => row.dataset.id));
const filterButtons = [...filters.querySelectorAll("button")];

function readSaved() {
  try {
    const value = JSON.parse(localStorage.getItem(storageKey) || "[]");
    return new Set(Array.isArray(value) ? value.filter(id => eventIds.has(id)) : []);
  } catch {
    return new Set();
  }
}

const saved = readSaved();
let category = "All";
let showingSaved = false;

function paint() {
  heading.textContent = showingSaved ? "Saved events" : "What’s on";
  savedLink.textContent = showingSaved ? "Back to events" : `Saved (${saved.size})`;
  savedLink.setAttribute("href", showingSaved ? "#events" : "#saved");
  opening.hidden = showingSaved;
  edition.hidden = showingSaved;
  filters.hidden = showingSaved;

  for (const filter of filterButtons) {
    filter.setAttribute("aria-pressed", String(filter.dataset.category === category));
  }

  for (const row of rows) {
    const isSaved = saved.has(row.dataset.id);
    row.hidden = showingSaved ? !isSaved : category !== "All" && row.dataset.category !== category;
    row.querySelector(".bookmark").setAttribute("aria-pressed", String(isSaved));
  }

  empty.hidden = !showingSaved || saved.size !== 0;
}

for (const row of rows) {
  const id = row.dataset.id;
  const title = row.querySelector("h3").textContent;
  const button = template.content.firstElementChild.cloneNode(true);
  button.setAttribute("aria-label", `Bookmark ${title}`);
  button.addEventListener("click", () => {
    const removing = saved.delete(id);
    if (!removing) saved.add(id);
    try {
      localStorage.setItem(storageKey, JSON.stringify([...saved]));
    } catch {
      // Keep the in-memory selection if this browser blocks site storage.
    }
    paint();
    notice.textContent = removing ? `${title} removed from saved events.` : `${title} saved.`;
    if (showingSaved && removing) {
      (list.querySelector(".event:not([hidden]) .bookmark") || savedLink).focus();
    }
  });
  row.append(button);
}

filters.addEventListener("click", event => {
  const filter = event.target.closest("button[data-category]");
  if (!filter) return;
  category = filter.dataset.category;
  paint();
  const count = rows.filter(row => !row.hidden).length;
  notice.textContent = `${count} ${category === "All" ? "" : category.toLowerCase() + " "}${count === 1 ? "event" : "events"} shown.`;
});

function updateRoute(moveFocus = false) {
  const wasShowingSaved = showingSaved;
  showingSaved = location.hash === "#saved";
  paint();
  if (showingSaved) {
    window.scrollTo(0, 0);
    if (moveFocus) heading.focus({ preventScroll: true });
  } else if (moveFocus && (wasShowingSaved || location.hash === "#events")) {
    eventsSection.scrollIntoView({ block: "start" });
    (filterButtons.find(filter => filter.dataset.category === category) || heading).focus({ preventScroll: true });
  }
}

window.addEventListener("hashchange", () => updateRoute(true));
updateRoute();
