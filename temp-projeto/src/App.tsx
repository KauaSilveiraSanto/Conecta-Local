import ChatWidget from '../../ChatWidget'; // Ajuste o caminho se necessário
import './App.css';

function App() {
  return (
    <div className="App">
      {/* Seu conteúdo atual da landing page pode ficar aqui */}
      <header className="App-header">
        <h1>Bem-vindo ao Conecta Local</h1>
        <p>Esta é a sua landing page.</p>
      </header>
      
      {/* Adicione o ChatWidget aqui */}
      <ChatWidget companyName="Barbearia do Zé" />
    </div>
  );
}

export default App;
