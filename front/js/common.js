// Code partagé par toutes les pages du front

// Appel à l'API : renvoie { ok, status, data }
async function api(url, method = 'GET', body = null) {
  const options = { method, headers: {} };
  if (body) {
    options.headers['Content-Type'] = 'application/json';
    options.body = JSON.stringify(body);
  }
  const res = await fetch(url, options);
  const data = await res.json().catch(() => null);
  return { ok: res.ok, status: res.status, data };
}

// Neutralise les caractères spéciaux HTML (protection XSS)
function escapeHtml(valeur) {
  return String(valeur)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Affiche l'en-tête + menu, et renvoie l'utilisateur connecté (ou null)
async function chargerEntete() {
  const { data: user } = await api('/api/me');

  let menu = '<a href="/annonces">Annonces</a>';
  if (user) {
    menu += '<a href="/annonces/new">Publier</a>';
    if (user.role === 'admin') menu += '<a href="/admin">Admin</a>';
    menu += `<span class="who">Connecté : ${escapeHtml(user.username)}</span>`;
    menu += '<a href="#" id="logout">Déconnexion</a>';
  } else {
    menu += '<a href="/login">Connexion</a><a href="/register">Inscription</a>';
  }

  document.querySelector('header').innerHTML =
    `<a class="logo" href="/annonces">Petites annonces</a><nav>${menu}</nav>`;

  const logout = document.getElementById('logout');
  if (logout) {
    logout.addEventListener('click', async (e) => {
      e.preventDefault();
      await api('/api/logout', 'POST');
      location.href = '/annonces';
    });
  }
  return user;
}

// Récupère les champs d'un formulaire sous forme d'objet
function lireFormulaire(form) {
  return Object.fromEntries(new FormData(form));
}
