
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Header from "./components/cabecalho";
import Footer from "./components/rodape";
import HomePage from "./pages/HomePage";
import CadastrarPage from "./pages/CadastrarPage";
import UsuariosPage from "./pages/UsuariosPage";
import PaginaNaoEncontrada from "./pages/PaginaNaoEncontrada";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/cadastrar" element={<CadastrarPage />} />
          <Route path="/clientes" element={<UsuariosPage />} />
          <Route path="*" element={<PaginaNaoEncontrada />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}

export default App;