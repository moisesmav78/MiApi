import MiApi from "./components/MiApi";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <header className="header">
        <h1>Buscador de Pokemon</h1>
        <p>Explora a todos los pokemon</p>
      </header>

      <MiApi />
    </div>
  );
}

export default App;
