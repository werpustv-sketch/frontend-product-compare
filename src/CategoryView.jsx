import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import PropTypes from 'prop-types'; // Импортируем PropTypes

export default function CategoryView({ serverUrl }) {
  const { id } = useParams();
  const [ranking, setRanking] = useState([]);
  const [category, setCategory] = useState(null);
  
  const [productName, setProductName] = useState('');
  const [scores, setScores] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      const resCat = await fetch(`${serverUrl}/categories/${id}`);
      setCategory(await resCat.json());
      
      const resRank = await fetch(`${serverUrl}/categories/${id}/ranking`);
      const dataRank = await resRank.json();
      setRanking(dataRank.ranking);
    };
    fetchData();
  }, [id, serverUrl]); 

  const addProduct = async () => {
    const res = await fetch(`${serverUrl}/categories/${id}/products`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: productName, scores })
    });
    if (res.ok) {
      setProductName('');
      setScores({});
      window.location.reload(); 
    } else {
      alert('Ошибка добавления товара (проверьте оценки)');
    }
  };

  if (!category) return <div>Загрузка...</div>;

  return (
    <div>
      <Link to="/">← Назад к категориям</Link>
      <h3>Категория: {category.name}</h3>
      
      <h4>Рейтинг товаров</h4>
      {ranking.length === 0 ? <p>Товаров пока нет.</p> : (
        <ol>
          {ranking.map(p => (
            <li key={p.id} style={{ marginBottom: '15px' }}>
              <strong>{p.name}</strong> — Рейтинг: {p.rating.toFixed(2)}
              <ul style={{ fontSize: '0.9em', color: '#555' }}>
                {Object.entries(p.scores).map(([k, v]) => <li key={k}>{k}: {v}</li>)}
              </ul>
            </li>
          ))}
        </ol>
      )}

      <h4>Добавить товар</h4>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '400px', background: '#f0f0f0', padding: '15px', borderRadius: '5px' }}>
        <input placeholder="Название товара" value={productName} onChange={e => setProductName(e.target.value)} style={{ padding: '8px' }} />
        {category.criteria.map(cr => (
          <div key={cr.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <label>{cr.name} (0-10): </label>
            <input type="number" min="0" max="10" value={scores[cr.name] || ''} 
                   onChange={e => setScores({...scores, [cr.name]: Number(e.target.value)})} style={{ padding: '8px', width: '80px' }} />
          </div>
        ))}
        <button onClick={addProduct} style={{ padding: '8px', background: 'green', color: 'white' }}>Добавить товар</button>
      </div>
    </div>
  );
}

// Описываем типы пропсов
CategoryView.propTypes = {
  serverUrl: PropTypes.string.isRequired,
};