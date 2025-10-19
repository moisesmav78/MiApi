function Buscador({ setBusqueda }) {
  return (
    <div className="buscador">
      <input
        type="text"
        placeholder="Buscar Pokémon..."
        onChange={(e) => setBusqueda(e.target.value)}
      />
    </div>
  );
}

export default Buscador;
