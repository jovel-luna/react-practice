import { useTodoList } from '../../context/TodoContext';
import { useState } from 'react';

function TodoInputComponent() {
    const [TodoInput, setTodoInput] = useState('');
    const [CategoryInput, setCategoryInput] = useState('');
    const { handleAddTodo } = useTodoList();

    function handleTodoAdding() {
        if (!TodoInput.trim()) return; // Optionally prevent empty todos
        handleAddTodo(TodoInput, CategoryInput);
        setTodoInput('');
        setCategoryInput('');
    }

    return (
        <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Add Todo</h2>

            <div className="mb-4">
                <label htmlFor="todo-input" className="block text-sm font-medium text-gray-700 mb-1">
                    Todo
                </label>
                <input
                    type="text"
                    id="todo-input"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={TodoInput}
                    onChange={(e) => setTodoInput(e.target.value)}
                />
            </div>

            <div className="mb-4">
                <label htmlFor="category-input" className="block text-sm font-medium text-gray-700 mb-1">
                    Category
                </label>
                <input
                    type="text"
                    id="category-input"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={CategoryInput}
                    onChange={(e) => setCategoryInput(e.target.value)}
                />
            </div>

            <button
                type="button"
                onClick={handleTodoAdding}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md transition-colors"
            >
                Add
            </button>
        </div>
    );
}

export default TodoInputComponent;
