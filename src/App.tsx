
import React from "react";
import PasswordField from "./components/PasswordField"; // Importamos nuestro componente
import Button from "./components/Button"; // Si quieres probar también tu botón

function App() {
  return (
    <div className="App p-4">
      <h1 className="mb-4">Prueba de PasswordField</h1>
      <PasswordField /> {/* Aquí usamos el componente */}
      <Button label="Botón de prueba" rounded /> {/* Opcional */}
    </div>
  );
}

export default App;
