function TodoInput()
{
    return (
        <>
            <div className="heading">
                <h2>Hello World</h2>
            </div>
            <div className="todo-input">
                <label htmlFor="todo-input">Add Todo Item</label>
                <input type="text" id="todo-input" />
            </div>
        </>
    );
}

export default TodoInput;