import React, { useState, useEffect } from 'react';
import { TodoItem, type Todo } from './TodoItem';
import { TodoInput } from './TodoInput';

export const TodoApp: React.FC = () => {
    const [todos, setTodos] = useState<Todo[]>(() => {
        // Load from local storage if available
        const saved = localStorage.getItem('todos');
        if (saved) {
            try {
                return JSON.parse(saved);
            } catch (e) {
                return [];
            }
        }
        return [
            { id: '1', text: 'Learn React', completed: true },
            { id: '2', text: 'Build a cool app', completed: false },
        ];
    });

    useEffect(() => {
        localStorage.setItem('todos', JSON.stringify(todos));
    }, [todos]);

    const addTodo = (text: string) => {
        const newTodo: Todo = {
            id: crypto.randomUUID(),
            text,
            completed: false,
        };
        setTodos([newTodo, ...todos]);
    };

    const deleteTodo = (id: string) => {
        setTodos(todos.filter((todo) => todo.id !== id));
    };

    const toggleTodo = (id: string) => {
        setTodos(
            todos.map((todo) =>
                todo.id === id ? { ...todo, completed: !todo.completed } : todo
            )
        );
    };

    return (
        <div style={{
            width: '100%',
            maxWidth: '600px',
            margin: '2rem',
            padding: '2.5rem',
            borderRadius: '24px',
            background: 'rgba(255, 255, 255, 0.05)',
            backdropFilter: 'blur(20px)',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
        }}>
            <h1 style={{
                textAlign: 'center',
                background: 'linear-gradient(to right, var(--primary), var(--secondary))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontSize: '3rem',
                fontWeight: '800',
                marginBottom: '2rem',
                letterSpacing: '-2px'
            }}>
                Todos
            </h1>

            <TodoInput onAdd={addTodo} />

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {todos.length === 0 ? (
                    <div style={{ textAlign: 'center', color: 'rgba(255,255,255,0.4)', padding: '2rem' }}>
                        No tasks yet. Add one above!
                    </div>
                ) : (
                    todos.map((todo) => (
                        <TodoItem
                            key={todo.id}
                            todo={todo}
                            onDelete={deleteTodo}
                            onToggle={toggleTodo}
                        />
                    ))
                )}
            </div>

            <div style={{
                marginTop: '2rem',
                textAlign: 'center',
                color: 'rgba(255, 255, 255, 0.3)',
                fontSize: '0.875rem'
            }}>
                {todos.filter(t => !t.completed).length} tasks remaining
            </div>
        </div>
    );
};
