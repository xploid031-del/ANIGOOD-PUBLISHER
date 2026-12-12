(async function () {
  const DATA_URL = "content/site-data.json";
  const esc = (v="") => String(v).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  try {
    const response = await fetch(`${DATA_URL}?v=${Date.now()}`);
    if (!response.ok) return;
    const data = await response.json();

    const grid = document.querySelector(".projects-grid");
    if (grid && Array.isArray(data.projects)) {
      grid.innerHTML = data.projects.filter(p => p.visible !== false).map(p => `
        <article class="project-card">
          <a href="${esc(p.page || '#')}">
            <div class="poster">
              <img alt="Постер проекта ${esc(p.title)}" src="${esc(p.poster || '')}">
              <span class="project-num">${esc(p.number)} / ${esc((Array.isArray(p.genres) && p.genres.length ? p.genres.join(" · ") : (p.format || p.category || 'PROJECT')))}</span>
            </div>
            <div class="project-info">
              <small>PROJECT / ${esc(p.number)}</small>
              <h3>${esc(p.title)}</h3>
              <span>${esc(p.status || 'Подробнее')}${p.format ? ` · ${esc(p.format)}` : ""}${p.episodes ? ` · ${esc(p.episodes)} сер.` : ""} ↗</span>
            </div>
          </a>
        </article>`).join("");
    }

    const newsBox = document.querySelector(".news-empty");
    if (newsBox && Array.isArray(data.news) && data.news.some(n => n.published !== false)) {
      newsBox.className = "public-managed-grid";
      newsBox.innerHTML = data.news.filter(n => n.published !== false).map(n => `
        <article class="public-managed-card">
          ${n.image ? `<img src="${esc(n.image)}" alt="">` : ""}
          <div class="public-managed-card-body"><small>${esc(n.date || '')}</small><h2>${esc(n.title)}</h2><p>${esc(n.text)}</p></div>
        </article>`).join("");
    }

    const teamBox = document.querySelector(".people-empty");
    if (teamBox && Array.isArray(data.employees) && data.employees.length) {
      teamBox.className = "public-managed-grid team-grid";
      teamBox.innerHTML = data.employees.map(person => `
        <article class="public-managed-card team-card">
          ${person.image ? `<img src="${esc(person.image)}" alt="">` : ""}
          <div class="public-managed-card-body"><h2>${esc(person.name)}</h2><small>${esc(person.role || '')}</small><p>${esc(person.bio || '')}</p>${person.link ? `<a class="text-link" href="${esc(person.link)}" target="_blank" rel="noopener">Портфолио ↗</a>` : ""}</div>
        </article>`).join("");
    }

    const projectId = document.body.dataset.projectId;
    if (projectId && Array.isArray(data.projects)) {
      const project = data.projects.find(p => p.id === projectId);
      if (project) {
        const h1 = document.querySelector("main h1");
        if (h1) h1.textContent = project.title;
        const heroP = document.querySelector(".inner-hero p");
        if (heroP) heroP.textContent = project.description || "";
        const poster = document.querySelector("main img");
        if (poster && project.poster) { poster.src = project.poster; poster.alt = `Постер проекта ${project.title}`; }
        document.title = `${project.title} — ANIGOOD`;
      }
    }
  } catch (error) {
    console.warn("ANIGOOD content data could not be loaded:", error);
  }
})();
