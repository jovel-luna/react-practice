import type { ReactNode } from 'react';

export type Todo = {
    id: number,
    text: string,
    category: string,
    completed: boolean
}


export type TodoListProps = {
    todos: Todo[];
};

export type TodoContextType = {
    Todo: Todo[];
    handleAddTodo: (Todo: string, Category: string) => void;
};

export type TodoListProviderProps = {
    children: ReactNode;
};