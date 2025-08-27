import { useTodoList } from '../../context/TodoContext';
import { useState } from 'react';

function TodoInputComponent()
{

    const [TodoInput, setTodoInput] = useState('');
    const [CategoryInput, setCategoryInput] = useState('');
    const { handleAddTodo } = useTodoList();

    function handleTodoAdding() {
        handleAddTodo(TodoInput, CategoryInput);
        setTodoInput('');
        setCategoryInput('');
    }

    return (
        <>
            <div className="heading">
                <h2>Add Todo</h2>
            </div>
            <div className="todo-input">
                <label htmlFor="todo-input"> Todo</label>
                <input
                    type="text"
                    id="todo-input"
                    value={TodoInput}
                    onChange={(e) => setTodoInput(e.target.value)}
                />
                <label htmlFor="category-input"> Category</label>
                <input
                    type="text"
                    id="category-input"
                    value={CategoryInput}
                    onChange={(e) => setCategoryInput(e.target.value)}
                />
                <button type="button" onClick={handleTodoAdding}>
                    Add
                </button>
            </div>
        </>
    );
}

export default TodoInputComponent;