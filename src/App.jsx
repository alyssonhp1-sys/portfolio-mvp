import Header from './components/Header';
import Projects from './components/MeusProjetos';
import './App.css';

function App() {
  return (
    <div className="app-wrapper">
      <Header />
      
      <main className="main-content">
        <section id="sobre" className="secao-container">
          <h1>Olá, eu sou Alysson Pinheiro</h1>
          <p>Desenvolvedor apaixonado por tecnologia, atualmente migrando meus projetos para o ecossistema React para criar interfaces mais performáticas e modulares.</p>
        </section>

        <Projects />
      </main>

      <footer className="footer">
        <p>&copy; 2026 - Desenvolvido por Alysson Pinheiro</p>
      </footer>
    </div>
  );
}

export default App;