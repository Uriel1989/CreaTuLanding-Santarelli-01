
import React from "react";

import NavBar from "./components/NavBar";

import ItemListContainer from "./components/ItemListContainer";

function App() {
  return (
    <div>

      <NavBar />


      <ItemListContainer mensaje="Hola, aqui encontraras las mejores tecnologias para todos los propositos, no dudes en hacer las consultas que quieras, tus preguntas no nos molestan!!!" />
    </div>
  );
}

export default App;
