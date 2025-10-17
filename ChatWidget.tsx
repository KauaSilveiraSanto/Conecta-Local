
import React, { useState, useEffect, useRef } from 'react';

// --- Tipagem (TypeScript) ---
// Definimos a estrutura de cada objeto de mensagem para garantir a consistência dos dados.
type Message = {
  id: number;
  text: string;
  sender: 'user' | 'agent'; // 'user' para o cliente, 'agent' para o comerciante
  timestamp: string;
};

// Definimos as propriedades que o nosso componente irá receber.
// Isso torna o componente reutilizável para diferentes comércios.
interface ChatWidgetProps {
  companyName: string;
  mainColor?: string; // Cor opcional para customização
}

// --- Componente Principal ---
const ChatWidget: React.FC<ChatWidgetProps> = ({ 
  companyName,
  mainColor = 'bg-blue-600' // Cor padrão baseada na sua landing page
}) => {
  // --- Hooks de Estado (useState) ---
  // Controla se a janela de chat está aberta ou fechada.
  const [isOpen, setIsOpen] = useState(false);
  
  // Armazena a lista de mensagens da conversa.
  const [messages, setMessages] = useState<Message[]>([
    // Mensagens de exemplo para visualização
    { id: 1, text: `Olá! Bem-vindo(a) à ${companyName}. Como posso ajudar?`, sender: 'agent', timestamp: '10:30' },
    { id: 2, text: 'Gostaria de saber o horário de funcionamento amanhã.', sender: 'user', timestamp: '10:31' },
    { id: 3, text: 'Claro! Amanhã abriremos das 9h às 18h.', sender: 'agent', timestamp: '10:32' },
  ]);

  // Armazena o texto que o usuário está digitando no input.
  const [newMessage, setNewMessage] = useState('');

  // --- Hooks de Referência e Efeito (useRef, useEffect) ---
  // Criamos uma referência para a área de mensagens para podermos controlar o scroll.
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Função para rolar a área de mensagens para o final.
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Este efeito é executado sempre que a lista de mensagens muda.
  // Ele garante que a conversa sempre mostre a última mensagem.
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // --- Funções de Manipulação de Eventos ---
  // Alterna o estado de 'isOpen' para abrir/fechar o chat.
  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  // Lida com o envio de uma nova mensagem.
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault(); // Previne o recarregamento da página ao submeter o formulário.
    if (newMessage.trim() === '') return; // Não envia mensagens vazias.

    const userMessage: Message = {
      id: Date.now(),
      text: newMessage,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
    };

    // Adiciona a nova mensagem à lista e limpa o campo de input.
    setMessages([...messages, userMessage]);
    setNewMessage('');
  };

  // --- Renderização do Componente (JSX com Tailwind CSS) ---
  return (
    <>
      {/* Container Fixo para o Widget */}
      <div className="fixed bottom-5 right-5 z-50">
        
        {/* Janela de Chat */}
        {/* A visibilidade e animação são controladas pelo estado 'isOpen' */}
        <div
          className={`
            w-[calc(100vw-40px)] sm:w-96 h-[70vh] max-h-[500px] 
            bg-white rounded-lg shadow-2xl flex flex-col
            transition-all duration-300 ease-in-out
            ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}
          `}
        >
          {/* Cabeçalho */}
          <header className={`
            ${mainColor} text-white p-4 flex justify-between items-center rounded-t-lg
          `}>
            <h3 className="font-bold text-lg">{companyName}</h3>
            <button onClick={toggleChat} aria-label="Fechar chat">
              {/* Ícone de Fechar (X) */}
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </header>

          {/* Área de Mensagens */}
          <main className="flex-1 p-4 overflow-y-auto bg-gray-50">
            <div className="flex flex-col space-y-3">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex items-end ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`
                      max-w-[80%] p-3 rounded-xl
                      ${msg.sender === 'user' 
                        ? `${mainColor} text-white` 
                        : 'bg-gray-200 text-gray-800'}
                    `}
                  >
                    <p className="text-sm">{msg.text}</p>
                    <p className={`text-xs mt-1 ${msg.sender === 'user' ? 'text-blue-100' : 'text-gray-500'} text-right`}>
                      {msg.timestamp}
                    </p>
                  </div>
                </div>
              ))}
              {/* Elemento invisível para marcar o final da conversa e ajudar no scroll */}
              <div ref={messagesEndRef} />
            </div>
          </main>

          {/* Área de Input */}
          <footer className="p-4 bg-white border-t border-gray-200">
            <form onSubmit={handleSendMessage} className="flex items-center space-x-2">
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Digite sua mensagem..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="submit"
                aria-label="Enviar mensagem"
                className={`
                  ${mainColor} text-white rounded-full p-3 flex-shrink-0
                  hover:opacity-90 transition-opacity
                `}
              >
                {/* Ícone de Enviar */}
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </form>
          </footer>
        </div>

        {/* Botão Flutuante (Chat Bubble) */}
        <button
          onClick={toggleChat}
          aria-label="Abrir chat"
          className={`
            ${mainColor} text-white rounded-full w-16 h-16 
            flex items-center justify-center shadow-lg
            absolute bottom-0 right-0
            hover:opacity-95 transition-transform transform hover:scale-110
          `}
        >
          {/* O ícone muda dependendo se o chat está aberto ou fechado */}
          {isOpen ? (
            // Ícone de Fechar (X) - para quando o chat está aberto
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            // Ícone de Chat - para quando o chat está fechado
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          )}
        </button>
      </div>
    </>
  );
};

export default ChatWidget;
