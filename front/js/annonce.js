const id = location.pathname.split('/').pop();
let user = null, annonce = null;

chargerEntete().then(u => { user = u; render(); });
api('/api/annonces/' + id).then(({ ok, data: a }) => {
  if (!ok) {
    document.getElementById('contenu').innerHTML = `<h1>Oups</h1><p class="error">${a.error}</p>`;
    return;
  }
  annonce = a; render();
});

function render() {
  if (!annonce) return;
  document.title = annonce.titre + ' - Petites annonces';
  const actions = user ? `<p class="actions"><a href="/annonces/${annonce.id}/edit" >Modifier</a></p>` : '';
  document.getElementById('contenu').innerHTML = `
    <article class="detail">
      <h1>${escapeHtml(annonce.titre)}</h1>
      <p class="prix">${annonce.prix} €</p>
      <p>${escapeHtml(annonce.description)}</p>
      <p class="meta">Annonce n°${annonce.id} — publiée par ${escapeHtml(annonce.auteur)}</p>
      ${actions}
    </article>`;
}
