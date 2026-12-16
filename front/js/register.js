chargerEntete();

document.getElementById('form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const { ok, data } = await api('/api/register', 'POST', lireFormulaire(e.target));
  if (ok) {
    location.href = '/annonces';
  } else {
    document.getElementById('erreur').textContent = data.error;
  }
});
