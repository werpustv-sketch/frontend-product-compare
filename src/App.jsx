import { useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Categories from './Categories';
import CategoryView from './CategoryView';

function App() {
  const [serverUrl, setServerUrl] = useState(localStorage.getItem('serverUrl') || '');
  const [inputUrl, setInputUrl] = useState(serverUrl);

  const saveUrl = () => {
    localStorage.setItem('serverUrl', inputUrl);
    setServerUrl(inputUrl);
  };

  if (!serverUrl) {
    return (
      <div className="container" style={{ padding: '20px', fontFamily: 'sans-serif' }}>
        <h1>Сравнение товаров</h1>
        <p>Введите адрес сервера (например, http://localhost:8000):</p>
        <input 
          type="text" 
          value={inputUrl} 
          onChange={(e) => setInputUrl(e.target.value)} 
          placeholder="http://localhost:8000"
          style={{ padding: '8px', marginRight: '10px' }}
        />
        <button onClick={saveUrl} style={{ padding: '8px 16px' }}>Подключиться</button>
      </div>
    );
  }

  return (
    <BrowserRouter basename="/frontend-product-compare">
      <div className="container" style={{ padding: '20px', fontFamily: 'sans-serif' }}>
        <header style={{ marginBottom: '20px', borderBottom: '1px solid #ccc', paddingBottom: '10px' }}>
          <h2>Сервер: {serverUrl}</h2>
          <button onClick={() => { localStorage.removeItem('serverUrl'); setServerUrl(''); }}>Сменить сервер</button>
        </header>
        <nav style={{ marginBottom: '20px' }}>
          <Link to="/">Главная (Категории)</Link>
        </nav>
        <Routes>
          <Route path="/" element={<Categories serverUrl={serverUrl} />} />
          <Route path="/category/:id" element={<CategoryView serverUrl={serverUrl} />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;