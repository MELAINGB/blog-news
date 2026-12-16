// Page réservée aux utilisateurs connectés
chargerEntete().then(user => {
  if (!user) location.href = '/login';
});

document.getElementById('form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const { ok, data } = await api('/api/annonces', 'POST', lireFormulaire(e.target));
  if (ok) {
    location.href = '/annonces/' + data.id;
  } else {
    document.getElementById('erreur').textContent = data.error;
  }
});
