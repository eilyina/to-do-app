import './App.css';
import { useState } from 'react';

const FILTERS = {
  ALL: { value: 'all', label: 'Все' },
  ACTIVE: { value: 'active', label: 'Не выполнено' },
  COMPLETED: { value: 'done', label: 'Выполнено' },
};

function App() {
  const [todos, setTodos] = useState([]);
  const [query, setQuery] = useState('');

  const [activeFilter, setActiveFilter] = useState(FILTERS.ALL.value);

  const handleChange = (e) => setQuery(e.target.value);

  const handleClick = () => {
    if (query.trim().length > 0) {
      setQuery('');
      setTodos([...todos, { text: query, key: Date.now(), done: false }]);
    }
  };

  const handleClickElement = (key) => {
    const updTodos = todos.map((item) => {
      if (item.key === key) {
        return { ...item, done: !item.done };
      }
      return item;
    });

    setTodos(updTodos);
  };

  const handleDelete = (key) => {
    const updTodos = todos.filter((item) => key !== item.key);

    setTodos(updTodos);
  };

  /** что дороже: рендеринг или мемоизация? */
  /** React Compiler v19 */
  const filteredTasks = () => {
    if (activeFilter === FILTERS.ACTIVE.value) return todos.filter((item) => !item.done);
    if (activeFilter === FILTERS.COMPLETED.value) return todos.filter((item) => item.done);
    return todos;
  };

  const renderList = () => {
    return (
      <ul style={{ listStyle: 'none' }}>
        {filteredTasks.map(({ key, text, done }) => (
          <li style={{ display: 'flex' }} key={key}>
            <p
              onClick={() => handleClickElement(key)}
              style={{
                textDecoration: done ? 'line-through' : 'none',
                margin: 0,
                padding: '0 5px 0 0',
              }}>
              {text}
            </p>
            <button onClick={() => handleDelete(key)}>Delete</button>
          </li>
        ))}
      </ul>
    );
  };

  const renderFilters = () =>
    Object.values(FILTERS).map((filter) => (
      <button
        key={filter.value}
        onClick={() => setActiveFilter(filter.value)}
        style={{ background: activeFilter === filter.value ? '#8895a3' : '#fff' }}>
        {filter.label}
      </button>
    ));

  return (
    <div className="App">
      <h1>Todo List</h1>
      <input onChange={handleChange} value={query} />
      <button onClick={handleClick}>Add</button>
      <div>{renderFilters()}</div>
      {filteredTasks.length === 0 ? <p>No task yet</p> : renderList()}
    </div>
  );
}

export default App;
