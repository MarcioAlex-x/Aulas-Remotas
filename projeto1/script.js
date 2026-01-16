// ================================
// CONFIGURAÇÕES DO APP
// ================================

const CLIENT_ID = '55a4154e42e248e694882383a09fa802';
const CLIENT_SECRET = 'd025322461d74e5b99c9504f4a9d93b1';

const TOKEN_URL = 'https://accounts.spotify.com/api/token';
const SEARCH_URL = 'https://api.spotify.com/v1/search';

let accessToken = null;

// ================================
// ELEMENTOS DO DOM
// ================================

const searchInput = document.getElementById('searchInput');
const searchButton = document.getElementById('searchButton');
const resultsArea = document.getElementById('results');
const statusMessage = document.getElementById('statusMessage');

// ================================
// INICIALIZAÇÃO DO APP
// ================================

document.addEventListener('DOMContentLoaded', () => {
  setStatus('Conectando ao Spotify...');
  getAccessToken();
});

// ================================
// AUTENTICAÇÃO
// ================================

async function getAccessToken() {
  const credentials = btoa(`${CLIENT_ID}:${CLIENT_SECRET}`);

  try {
    const response = await fetch(TOKEN_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${credentials}`,
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: 'grant_type=client_credentials'
    });

    const data = await response.json();
    accessToken = data.access_token;

    setStatus('Digite o nome de um artista para começar');

  } catch (error) {
    setStatus('Erro ao conectar com o Spotify');
    console.error(error);
  }
}

// ================================
// BUSCA DE ARTISTAS
// ================================

async function searchArtists(query) {
  if (!query) {
    setStatus('Digite algo para buscar');
    return;
  }

  setStatus('Buscando artistas...');
  clearResults();

  try {
    const response = await fetch(
      `${SEARCH_URL}?q=${encodeURIComponent(query)}&type=artist&limit=10`,
      {
        headers: {
          'Authorization': `Bearer ${accessToken}`
        }
      }
    );

    const data = await response.json();
    const artists = data.artists.items;

    if (artists.length === 0) {
      setStatus('Nenhum artista encontrado');
      return;
    }

    setStatus('');
    renderArtists(artists);

  } catch (error) {
    setStatus('Erro ao buscar artistas');
    console.error(error);
  }
}

// ================================
// RENDERIZAÇÃO
// ================================

function renderArtists(artists) {
  artists
    .filter(artist => artist.images.length > 0)
    .sort((a, b) => b.popularity - a.popularity)
    .forEach(artist => {
      const card = document.createElement('div');
      card.classList.add('artist-card');

      const image = document.createElement('img');
      image.src = artist.images[0].url;
      image.alt = artist.name;
      image.classList.add('artist-image');

      const name = document.createElement('h3');
      name.textContent = artist.name;
      name.classList.add('artist-name');

      const popularity = document.createElement('p');
      popularity.textContent = `Popularidade: ${artist.popularity}`;
      popularity.classList.add('artist-popularity');

      const link = document.createElement('a');
      link.href = artist.external_urls.spotify;
      link.target = '_blank';
      link.textContent = 'Abrir no Spotify';
      link.classList.add('artist-link');

      card.appendChild(image);
      card.appendChild(name);
      card.appendChild(popularity);
      card.appendChild(link);

      resultsArea.appendChild(card);
    });
}

// ================================
// ESTADOS E UTILIDADES
// ================================

function setStatus(message) {
  statusMessage.textContent = message;
}

function clearResults() {
  resultsArea.innerHTML = '';
}

// ================================
// EVENTOS
// ================================

searchButton.addEventListener('click', () => {
  searchArtists(searchInput.value.trim());
});

searchInput.addEventListener('keydown', event => {
  if (event.key === 'Enter') {
    searchArtists(searchInput.value.trim());
  }
});
