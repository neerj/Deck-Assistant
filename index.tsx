import React, { useState, useCallback } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import AdminApp from './AdminApp';

const Main = () => {
    const [currentView, setCurrentView] = useState(() => {
        const urlParams = new URLSearchParams(window.location.search);
        return urlParams.get('admin') === 'true' ? 'admin' : 'app';
    });

    const navigateToAdmin = useCallback(() => {
        const url = new URL(window.location.href);
        url.searchParams.set('admin', 'true');
        window.history.pushState({}, '', url);
        setCurrentView('admin');
    }, []);
    
    const navigateToApp = useCallback(() => {
        const url = new URL(window.location.href);
        url.searchParams.delete('admin');
        window.history.pushState({}, '', url);
        setCurrentView('app');
    }, []);

    // Listen to back/forward button clicks
    window.onpopstate = () => {
        const urlParams = new URLSearchParams(window.location.search);
        setCurrentView(urlParams.get('admin') === 'true' ? 'admin' : 'app');
    };

    if (currentView === 'admin') {
        return <AdminApp onNavigateToApp={navigateToApp} />;
    }
    
    return <App onNavigateToAdmin={navigateToAdmin} />;
};


const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);

root.render(
  <React.StrictMode>
    <Main />
  </React.StrictMode>
);
