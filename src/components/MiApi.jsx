import { useEffect, useState } from "react";
import Buscador from "./Buscador";

function MiApi() {
  const [pokemons, setPokemons] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [ordenAscendente, setOrdenAscendente] = useState(true);

  useEffect(() => {
    obtenerDatos();
  }, []);

  const obtenerDatos = async () => {
    try {
      const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=50");
      const data = await res.json();

      // Ahora obtenemos más detalles (imagen, tipo, etc.)
      const detalles = await Promise.all(
        data.results.map(async (p) => {
          const resDetalle = await fetch(p.url);
          const dataDetalle = await resDetalle.json();
          return {
            id: dataDetalle.id,
            nombre: dataDetalle.name,
            imagen: dataDetalle.sprites.front_default,
            tipo: dataDetalle.types.map((t) => t.type.name).join(", "),
            peso: dataDetalle.weight,
          };
        })
      );

      setPokemons(detalles);
    } catch (error) {
      console.error("Error al obtener datos:", error);
    }
  };

  // Filtrar según la búsqueda
  const pokemonsFiltrados = pokemons.filter((p) =>
    p.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  // Ordenar alfabéticamente
  const pokemonsOrdenados = [...pokemonsFiltrados].sort((a, b) => {
    if (ordenAscendente) {
      return a.nombre.localeCompare(b.nombre);
    } else {
      return b.nombre.localeCompare(a.nombre);
    }
  });

  return (
    <div className="contenedor-api">
      <Buscador setBusqueda={setBusqueda} />

      <button
        className="boton-ordenar"
        onClick={() => setOrdenAscendente(!ordenAscendente)}
      >
        Ordenar {ordenAscendente ? "Z → A" : "A → Z"}
      </button>

      <div className="grid-personajes">
        {pokemonsOrdenados.map((p) => (
          <div key={p.id} className="card">
            <img src={p.imagen} alt={p.nombre} />
            <h3>{p.nombre.toUpperCase()}</h3>
            <p><strong>Tipo:</strong> {p.tipo}</p>
            <p><strong>Peso:</strong> {p.peso}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MiApi;
