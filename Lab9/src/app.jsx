import React, { useSyncExternalStore } from 'react';
import { createRoot } from 'react-dom/client';
import Shopping from './components/Shopping.jsx';
import AppComponent from './components/AppComponent.jsx';

function subscribe(listener) {
  window.addEventListener('hashchange', listener);
  return () => window.removeEventListener('hashchange', listener);
}
function App() {
  const route = useSyncExternalStore(subscribe, () => location.hash.slice(1));
  if (route === 'shopping') return <Shopping />;
  if (route === 'feed' || route === 'posts' || route.startsWith('posts/')) {
    return <AppComponent route={route} />;
  }
  return <>
    <h1>Покупки и публикации</h1>
    <nav>
      <a href="#shopping">Список покупок</a>
      <a href="#feed">Лента постов</a>
      <a href="#posts">Журнал публикаций</a>
    </nav>
  </>;
}
createRoot(document.getElementById('root')).render(<App />);
