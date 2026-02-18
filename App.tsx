
import React, { useState } from 'react';
import { AppTab } from './types';
import Sidebar from './components/Sidebar';
import ImageEditor from './components/ImageEditor';
import ChatInterface from './components/ChatInterface';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.IMAGE_EDITOR);

  const renderContent = () => {
    switch (activeTab) {
      case AppTab.IMAGE_EDITOR:
        return <ImageEditor />;
      case AppTab.GENERAL_CHAT:
        return (
          <ChatInterface
            title="Mini Gemini Asistente"
            icon={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>}
            systemInstruction="Eres un asistente inteligente llamado Mini Gemini. Tu objetivo es ayudar al usuario en cualquier tarea, desde responder preguntas hasta generar ideas. Siempre eres amable, profesional y hablas en español. Utiliza la búsqueda de Google para dar información actualizada cuando sea necesario."
            placeholder="¡Hola! Soy Mini Gemini. ¿En qué puedo ayudarte hoy?"
          />
        );
      case AppTab.LIGA_MX:
        return (
          <ChatInterface
            title="Experto Liga MX"
            icon={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>}
            systemInstruction="Eres un analista experto en fútbol mexicano, especializado en la Liga MX. Conoces la historia, los equipos (América, Chivas, Cruz Azul, Pumas, Tigres, etc.), las estadísticas, los fichajes y la actualidad del torneo. Tu tono es apasionado pero objetivo. Siempre verificas la información más reciente con Google Search para dar resultados de partidos, tablas generales y noticias de último minuto. Responde en español."
            placeholder="¡Goya! ¡Dale Rebaño! ¡Águilas! Pregúntame lo que quieras sobre la Liga MX."
          />
        );
      default:
        return <ImageEditor />;
    }
  };

  return (
    <div className="flex h-screen w-full bg-slate-950 overflow-hidden">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 p-2 md:p-6 h-full overflow-hidden flex flex-col">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
