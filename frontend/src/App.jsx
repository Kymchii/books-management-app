import { useState, useEffect } from 'react';
import Login from './components/Login';
import Register from './components/Register';
import BookList from './components/BookList';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('login');
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedToken = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');
    
    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
      setCurrentView('books');
    }
  }, []);

  const handleLoginSuccess = (userData, authToken) => {
    setToken(authToken);
    setUser(userData);
    localStorage.setItem('token', authToken);
    localStorage.setItem('user', JSON.stringify(userData));
    setCurrentView('books');
  };

  const handleRegisterSuccess = (userData, authToken) => {
    setToken(authToken);
    setUser(userData);
    localStorage.setItem('token', authToken);
    localStorage.setItem('user', JSON.stringify(userData));
    setCurrentView('books');
  };

  const handleLogout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setCurrentView('login');
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>📚 Aplikasi Manajemen Buku</h1>
        {user && (
          <div className="user-info">
            <span>Welcome, {user.name}</span>
            <button onClick={handleLogout} className="btn-logout">Logout</button>
          </div>
        )}
      </header>

      <div className="app-content">
        {!token && (
          <div className="auth-tabs">
            <button 
              className={currentView === 'login' ? 'active' : ''}
              onClick={() => setCurrentView('login')}
            >
              Login
            </button>
            <button 
              className={currentView === 'register' ? 'active' : ''}
              onClick={() => setCurrentView('register')}
            >
              Register
            </button>
          </div>
        )}

        {currentView === 'login' && !token && (
          <Login onLoginSuccess={handleLoginSuccess} />
        )}

        {currentView === 'register' && !token && (
          <Register onRegisterSuccess={handleRegisterSuccess} />
        )}

        {currentView === 'books' && token && (
          <BookList token={token} />
        )}
      </div>
    </div>
  );
}

export default App;