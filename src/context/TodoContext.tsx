import { useState, createContext, useContext } from 'react';
import type { TodoListProviderProps, TodoContextType, Todo } from '../types/todo';

export const TodoListContext = createContext<TodoContextType | undefined>(undefined);

export const TodoListProvider = ({ children }: TodoListProviderProps) => {
    const [Todo, addTodo] = useState<Todo[]>([]);

    const handleAddTodo = (TodoInput: string, CategoryInput: string) => {
        if (TodoInput.trim() === '') return;

        const newTodo: Todo = {
            id: Date.now(),
            text: TodoInput,
            category: CategoryInput,
            completed: false
        };

        addTodo(prev => [...prev, newTodo]);
    }; 

    return (
        <TodoListContext.Provider value={{ Todo, handleAddTodo }}>
            {children}
        </TodoListContext.Provider>
    )

};

export const useTodoList = () => {
    const context = useContext(TodoListContext);
    if (!context) {
        throw new Error('useTodoList must be used within a TodoListProvider');
    }
    return context;
};