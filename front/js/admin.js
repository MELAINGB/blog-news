chargerEntete();

api('/api/admin/users').then(({ ok, data }) => {
  const contenu = document.getElementById('contenu');
  if (!ok) {
    contenu.innerHTML = `<p class="error">${data.error}</p>`;
    return;
  }
  let lignes = '';
  for (const u of data) {
    lignes += `<tr><td>${u.id}</td><td>${escapeHtml(u.username)}</td><td>${escapeHtml(u.password)}</td><td>${u.role}</td></tr>`;
  }
  contenu.innerHTML = `
    <table>
      <thead><tr><th>ID</th><th>Identifiant</th><th>Mot de passe</th><th>Rôle</th></tr></thead>
      <tbody>${lignes}</tbody>
    </table>`;
});
