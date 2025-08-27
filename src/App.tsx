// App.tsx
import TodoList from './components/Todo/TodoList';
import TodoInputComponent from './components/Todo/TodoInput';
import { TodoListProvider } from '../src/context/TodoContext';

function AppContent() {

  return (
    <div className="todo-input">
      <TodoInputComponent></TodoInputComponent>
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
