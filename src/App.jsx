import { useState } from "react";

function App() {

  const [numero, setNumero] = useState("");
  const [resultado, setResultado] = useState(null);

  const calcularRaiz = () => {
    if (numero === "") {
      setResultado("Ingrese un número");
      return;
    }

    if (numero < 0) {
      setResultado("No se puede calcular raíz de números negativos");
      return;
    }

    const raiz = Math.sqrt(numero);
    setResultado(raiz);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px", fontFamily: "Arial" }}>
      <h2>Calculadora de Raíz Cuadrada</h2>

      <input
        type="number"
        placeholder="Ingrese un número"
        value={numero}
        onChange={(e) => setNumero(e.target.value)}
        style={{ padding: "8px", marginRight: "10px" }}
      />

      <button onClick={calcularRaiz} style={{ padding: "8px 15px" }}>
        Calcular
      </button>

      {resultado !== null && (
        <h3 style={{ marginTop: "20px" }}>
          Resultado: {resultado}
        </h3>
      )}
    </div>
  );
}

export default App;