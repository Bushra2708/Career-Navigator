import React, { useState } from 'react';
import Routes from './Routes';
import AICareerChatbot from './components/AICareerChatbot';

function App() {
  const [showChatbot, setShowChatbot] = useState(false);

  return (
    <>
      <Routes />
      <AICareerChatbot isOpen={showChatbot} onToggle={() => setShowChatbot(!showChatbot)} />
    </>
  );
}

export default App;