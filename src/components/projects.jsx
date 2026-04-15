export default function Projects() {
  // Requisito: Array de objetos contendo seus projetos
  const listaProjetos = [
    {
      id: 1,
      titulo: "Calculadora de IMC",
      descricao: "Desenvolvida com foco em lógica de programação e manipulação de DOM.",
      link: "https://github.com/alyssonhp1-sys/calculadora-imc"
    },
    {
      id: 2,
      titulo: "Lista de Tarefas",
      descricao: "Aplicação para gerenciamento de atividades diárias com armazenamento local.",
      link: "https://github.com/alyssonhp1-sys/todo-list"
    },
    {
      id: 3,
      titulo: "Landing Page Responsiva",
      descricao: "Projeto focado em técnicas avançadas de CSS Grid e Flexbox.",
      link: "https://github.com/alyssonhp1-sys/landing-page"
    }
  ];

  return (
    <section id="projetos" className="secao-container">
      <h2>Meus Projetos</h2>
      <div className="grid-projetos">
        {/* Renderização dinâmica */}
        {listaProjetos.map((projeto) => (
          <div key={projeto.id} className="cartao-projeto">
            <h3>{projeto.titulo}</h3>
            <p>{projeto.descricao}</p>
            <a href={projeto.link} target="_blank" rel="noreferrer">Ver Repositório</a>
          </div>
        ))}
      </div>
    </section>
  );
}