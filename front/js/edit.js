const id = location.pathname.split('/')[2]; // /annonces/:id/edit

chargerEntete().then(user => {
  if (!user) location.href = '/login';
});

// Pré-remplir 
api('/api/annonces/' + id).then(({ ok, data: a }) => {
  if (!ok) { document.getElementById('erreur').textContent = a.error; return; }
  const f = document.getElementById('form');
  f.titre.value = a.titre;
  f.description.value = a.description;
  f.prix.value = a.prix;
});

document.getElementById('form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const { ok, data } = await api('/api/annonces/' + id, 'PUT', lireFormulaire(e.target));
  if (ok) location.href = '/annonces/' + id;
  else document.getElementById('erreur').textContent = data.error;
});
