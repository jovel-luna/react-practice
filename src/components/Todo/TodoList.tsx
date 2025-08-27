import { useTodoList } from '../../context/TodoContext';

const TodoList = () => {
    const { Todo } = useTodoList();

    if (Todo.length === 0) {
        return <p>No todos yet.</p>;
    }

    return (
        <ul>
            {Todo.map((todo) => (
                <li key={todo.id}>
                    <span>{todo.id}</span> - <span>{todo.text}</span> - <em>{todo.category}</em>{' '}
                    {todo.completed ? '✅' : '❌'}
                </li>
            ))}
        </ul>
    );
};

export default TodoList;
