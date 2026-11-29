function el(html) {
  const t = document.createElement("template");
  t.innerHTML = html.trim();
  return t.content;
}

function escapeHtml(s) {
  return String(s ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function card(app) {
  const tags = (app.tags || [])
    .map((t) => `<li class="tag">${escapeHtml(t)}</li>`)
    .join("");
  const alt = app.alternateUrl
    ? `<a class="alt" href="${escapeHtml(app.alternateUrl)}">${escapeHtml(app.alternateLabel || "Alternate link")}</a>`
    : "";
  const icon = app.icon
    ? `<img class="card-icon" src="${escapeHtml(app.icon)}" alt="" width="32" height="32">`
    : "";
  return `
    <article class="card">
      <div class="card-media">
        <img src="${escapeHtml(app.image)}" alt="">
      </div>
      <div class="card-body">
        <div class="card-title-row">
          ${icon}
          <h2>${escapeHtml(app.name)}</h2>
        </div>
        <p>${escapeHtml(app.description)}</p>
        ${tags ? `<ul class="tags">${tags}</ul>` : ""}
        <div class="actions">
          <a class="open" href="${escapeHtml(app.url)}">Open</a>
          ${alt}
        </div>
      </div>
    </article>
  `;
}

async function init() {
  document.getElementById("year").textContent = String(new Date().getFullYear());
  const status = document.getElementById("status");
  const grid = document.getElementById("apps");
  try {
    const res = await fetch("apps.json", { cache: "no-cache" });
    if (!res.ok) throw new Error("Could not load apps.json (" + res.status + ")");
    const apps = await res.json();
    if (!Array.isArray(apps) || apps.length === 0) {
      status.hidden = false;
      status.textContent = "No apps listed yet. Add one in apps.json.";
      return;
    }
    grid.append(el(apps.map(card).join("")));
  } catch (err) {
    status.hidden = false;
    status.textContent = "The apps list could not be loaded. Check apps.json.";
    console.error(err);
  }
}

init();
