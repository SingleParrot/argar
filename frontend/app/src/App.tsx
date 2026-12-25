import { useEffect, useState } from 'react';
import Sidebar from './components/sidebar/sidebar';
import type { AppView } from './components/sidebar/sidebar';
import FileSpace from './components/filespace/filespace';
import Chat from './pages/chat/chat';
import { applyTheme, getInitialTheme, saveTheme } from './theme';
import type { Theme } from './theme';
import './App.css';

function App() {
  const [view, setView] = useState<AppView>('chat');
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  const handleToggleTheme = () => {
    const nextTheme: Theme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    saveTheme(nextTheme);
  };

  return (
    <div className="app" id="top">
      <Sidebar
        activeView={view}
        onNavigate={setView}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      <main className="app-main">
        <div className="view" hidden={view !== 'chat'}>
          <Chat />
        </div>
        <div className="view" hidden={view !== 'filespace'}>
          <FileSpace />
        </div>
      </main>
    </div>
  );
}

export default App;
