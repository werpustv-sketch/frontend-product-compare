import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types'; // Импортируем PropTypes

export default function Categories({ serverUrl }) {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState('');
  const [criteria, setCriteria] = useState([{ name: '', weight: 1 }]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch(`${serverUrl}/categories`);
        if (res.ok) setCategories(await res.json());
      } catch (error) { // Заменили e на error, теперь он используется
        console.error("Ошибка подключения", error);
      }
    };
    fetchCategories();
  }, [serverUrl]);

  const createCategory = async () => {
    const res = await fetch(`${serverUrl}/categories`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, criteria })
    });
    if (res.ok) {
      setName('');
      setCriteria([{ name: '', weight: 1 }]);
      window.location.reload(); 
    } else {
      alert('Ошибка создания категории');
    }
  };

  return (
    <div>
      <h3>Все категории</h3>
      <ul>
        {categories.map(c => (
          <li key={c.id} style={{ margin: '10px 0' }}>
            <Link to={`/category/${c.id}`}>{c.name}</Link> 
            <span style={{ fontSize: '0.8em', color: '#666', marginLeft: '10px' }}>
              (Критерии: {c.criteria.map(cr => `${cr.name} [вес ${cr.weight}]`).join(', ')})
            </span>
          </li>
        ))}
      </ul>

      <h3>Создать новую категорию</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '400px' }}>
        <input placeholder="Название категории" value={name} onChange={e => setName(e.target.value)} style={{ padding: '8px' }} />
        {criteria.map((cr, i) => (
          <div key={i} style={{ display: 'flex', gap: '10px' }}>
            <input placeholder="Критерий" value={cr.name} onChange={e => {
              const newCr = [...criteria]; newCr[i].name = e.target.value; setCriteria(newCr);
            }} style={{ padding: '8px', flex: 1 }} />
            <input type="number" placeholder="Вес" value={cr.weight} onChange={e => {
              const newCr = [...criteria]; newCr[i].weight = Number(e.target.value); setCriteria(newCr);
            }} style={{ padding: '8px', width: '80px' }} />
          </div>
        ))}
        <button onClick={() => setCriteria([...criteria, { name: '', weight: 1 }])} style={{ padding: '8px' }}>Добавить критерий</button>
        <button onClick={createCategory} style={{ padding: '8px', background: 'green', color: 'white' }}>Создать категорию</button>
      </div>
    </div>
  );
}

// Описываем типы пропсов, чтобы линтер не ругался
Categories.propTypes = {
  serverUrl: PropTypes.string.isRequired,
};