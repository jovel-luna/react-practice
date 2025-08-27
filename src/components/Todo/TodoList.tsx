import { useTodoList } from '../../context/TodoContext';

const TodoList = () => {
    const { Todo } = useTodoList();

    if (Todo.length === 0) {
        return (
            <p className="text-center text-gray-500 mt-6">No todos yet.</p>
        );
    }

    return (
        <div className="max-w-xl mx-auto mt-8">
            <ul className="space-y-4">
                {Todo.map((todo) => (
                    <li
                        key={todo.id}
                        className="flex items-center justify-between bg-white p-4 rounded-md shadow-sm border border-gray-200"
                    >
                        <div>
                            <p className="font-medium text-gray-800">{todo.text}</p>
                            <p className="text-sm text-gray-500">Category: <em>{todo.category}</em></p>
                        </div>
                        <div className="text-2xl">
                            {todo.completed ? '✅' : '❌'}
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default TodoList;
