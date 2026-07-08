const params = new URLSearchParams(window.location.search);
const entries = Array.from(params.entries());

const colorThemes = {
  indigo: ["#2b6cb0", "#e7f0fb", "#17426e"],
  teal: ["#087f8c", "#e3f6f5", "#075b63"],
  rose: ["#be3455", "#fde8ee", "#8f233c"],
  amber: ["#a66100", "#fff1d6", "#724400"],
  violet: ["#6f42c1", "#f0e8ff", "#4d2f87"],
  graphite: ["#344054", "#edf0f3", "#1f2937"]
};

const elements = {
  eyebrow: document.querySelector("#eyebrow"),
  pageTitle: document.querySelector("#page-title"),
  pageSubtitle: document.querySelector("#page-subtitle"),
  greeting: document.querySelector("#greeting"),
  greetingDetail: document.querySelector("#greeting-detail"),
  statusValue: document.querySelector("#status-value"),
  statusDetail: document.querySelector("#status-detail"),
  itemCount: document.querySelector("#item-count"),
  itemList: document.querySelector("#item-list"),
  emptyState: document.querySelector("#empty-state"),
  paramsTableWrap: document.querySelector("#params-table-wrap"),
  paramsBody: document.querySelector("#params-body"),
  copyLink: document.querySelector("#copy-link")
};

function getParam(...keys) {
  for (const key of keys) {
    const value = params.get(key);
    if (value && value.trim()) {
      return value.trim();
    }
  }

  return "";
}

function setTheme() {
  const requestedColor = getParam("color", "theme").toLowerCase();
  const theme = colorThemes[requestedColor] || colorThemes.indigo;

  document.documentElement.style.setProperty("--accent", theme[0]);
  document.documentElement.style.setProperty("--accent-soft", theme[1]);
  document.documentElement.style.setProperty("--accent-strong", theme[2]);
}

function renderHero() {
  const title = getParam("title", "heading");
  const subtitle = getParam("subtitle", "message", "description");
  const eyebrow = getParam("eyebrow", "label");

  elements.pageTitle.textContent = title || "URL Param Viewer";
  elements.pageSubtitle.textContent = subtitle || "Add query parameters to the URL and this page will display them here.";
  elements.eyebrow.textContent = eyebrow || "GitHub Pages demo";
  document.title = title ? `${title} | URL Param Viewer` : "URL Param Viewer";
}

function renderSummary() {
  const name = getParam("name", "user", "visitor");
  const status = getParam("status", "state");
  const items = getParam("items", "list", "tags")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

  elements.greeting.textContent = name ? `Hello, ${name}` : "Hello there";
  elements.greetingDetail.textContent = name
    ? "This greeting came from the URL."
    : "Pass ?name=YourName to personalize this.";

  elements.statusValue.textContent = status || (entries.length ? "Params loaded" : "Waiting for params");
  elements.statusDetail.textContent = status
    ? "The status value came from the URL."
    : "Use ?status=Ready or any value you want.";

  elements.itemList.replaceChildren();
  elements.itemCount.textContent = `${items.length} listed`;

  const listItems = items.length ? items : ["Add ?items=one,two,three"];
  for (const item of listItems) {
    const listItem = document.createElement("li");
    listItem.textContent = item;
    elements.itemList.append(listItem);
  }
}

function renderTable() {
  elements.paramsBody.replaceChildren();

  if (!entries.length) {
    elements.emptyState.hidden = false;
    elements.paramsTableWrap.hidden = true;
    return;
  }

  elements.emptyState.hidden = true;
  elements.paramsTableWrap.hidden = false;

  for (const [key, value] of entries) {
    const row = document.createElement("tr");
    const keyCell = document.createElement("td");
    const valueCell = document.createElement("td");

    keyCell.textContent = key;
    valueCell.textContent = value || "(empty)";

    row.append(keyCell, valueCell);
    elements.paramsBody.append(row);
  }
}

async function copyCurrentLink() {
  const originalLabel = elements.copyLink.textContent;

  try {
    await navigator.clipboard.writeText(window.location.href);
    elements.copyLink.textContent = "Copied";
  } catch {
    elements.copyLink.textContent = "Copy failed";
  }

  window.setTimeout(() => {
    elements.copyLink.textContent = originalLabel;
  }, 1600);
}

setTheme();
renderHero();
renderSummary();
renderTable();

elements.copyLink.addEventListener("click", copyCurrentLink);
