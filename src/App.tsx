// App.tsx
import TodoList from './components/Todo/TodoList';
import { useState } from 'react';
import { TodoListProvider, useTodoList } from '../src/context/TodoContext';

function AppContent() {
  const [TodoInput, setTodoInput] = useState('');
  const { handleAddTodo } = useTodoList();

  function handleTodoAdding()
  {
    handleAddTodo(TodoInput);
    setTodoInput('');

  }

  return (
    <div className="todo-input">
      <label htmlFor="todo-input">Add Todo Item</label>
      <input
        type="text"
        id="todo-input"
        value={TodoInput}
        onChange={(e) => setTodoInput(e.target.value)}
      />
      <button type="button" onClick={handleTodoAdding}>
        Add
      </button>
      <TodoList />
    </div>
  );
}

function App() {
  return (
    <TodoListProvider>
      <AppContent />
    </TodoListProvider>
  );
}

export default App;
