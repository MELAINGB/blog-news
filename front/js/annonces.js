chargerEntete();

api('/api/annonces').then(({ data: annonces }) => {
  if (annonces.length === 0) document.getElementById('vide').hidden = false;
  let html = '';
  for (const a of annonces) {
    html += `
      <a class="card" href="/annonces/${a.id}">
        <h2>${escapeHtml(a.titre)}</h2>
        <p class="prix">${a.prix} €</p>
        <p class="meta">par ${escapeHtml(a.auteur)}</p>
      </a>`;
  }
  document.getElementById('liste').innerHTML = html;
});
