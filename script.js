const API_URL = "https://rickandmortyapi.com/api/character";

async function ObtenerPersonaje() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error(`Error HTTP: ${response.status}`);
        
        const data = await response.json();
        TarPersonajes(data.results);

    } catch (error) {
        console.error("Error al obtener personajes:", error);
        document.getElementById("characters").innerHTML = `
            <div class="col-12 text-center">
                <p class="text-danger">No se pudieron cargar los personajes.</p>
            </div>
        `;
    }
}

function TarPersonajes(characters) {
    const container = document.getElementById("characters");
    container.innerHTML = "";

    characters.slice(0, 6).forEach(character => {
        const col = document.createElement("div");
        col.className = "col-12 col-md-4 col-lg-3";

        col.innerHTML = `
            <div class="card h-100 shadow custom-card">
                <img src="${character.image}" class="card-img-top" alt="${character.name}">
                <div class="card-body">
                    <h5 class="card-title">${character.name}</h5>
                    <p class="card-text">
                        Estado: ${character.status} <br>
                        Especie: ${character.species}
                    </p>
                </div>
            </div>
        `;

        container.appendChild(col);
    });
}

ObtenerPersonaje();


