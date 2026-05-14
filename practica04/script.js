async function buscarMusica() {

    let termino = document.getElementById("songInput").value;

    let resultado = document.getElementById("resultado");

    resultado.innerHTML = "Buscando...";

    try {

        let response = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(termino)}&entity=song&limit=1`);

        let data = await response.json();

        let canción = data.results[0];

        resultado.innerHTML = `
    <h2>${canción.trackName}</h2>
    <img src="${canción.artworkUrl100}">
    <p><strong>Artista:</strong> ${canción.artistName}</p>
    <p><strong>Álbum:</strong> ${canción.collectionName}</p>
    <audio controls src="${canción.previewUrl}"></audio>
`;

    } catch(error) {

        resultado.innerHTML = `
            <p>No se encontró la cancion.</p>
        `;
    }
}