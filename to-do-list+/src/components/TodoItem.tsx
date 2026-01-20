import React from 'react';

export interface Todo {
    id: string;
    text: string;
    completed: boolean;
}

interface TodoItemProps {
    todo: Todo;
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
}

export const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle, onDelete }) => {
    return (
        <div style={{
            display: 'flex',
            alignItems: 'center',
            padding: '1rem',
            borderRadius: '12px',
            background: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid rgba(255, 255, 255, 0.05)',
            marginBottom: '0.75rem',
            transition: 'all 0.3s ease',
            animation: 'fadeIn 0.3s ease-out forwards'
        }}>
            <div
                onClick={() => onToggle(todo.id)}
                style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '6px',
                    border: `2px solid ${todo.completed ? 'var(--accent)' : 'var(--glass-border)'}`,
                    background: todo.completed ? 'var(--accent)' : 'transparent',
                    marginRight: '1rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.2s ease'
                }}
            >
                {todo.completed && (
                    <span style={{ color: 'white', fontSize: '14px', fontWeight: 'bold' }}>✓</span>
                )}
            </div>

            <span style={{
                flex: 1,
                textDecoration: todo.completed ? 'line-through' : 'none',
                color: todo.completed ? 'rgba(255, 255, 255, 0.4)' : 'white',
                fontSize: '1.1rem',
                transition: 'all 0.3s ease'
            }}>
                {todo.text}
            </span>

            <button
                onClick={() => onDelete(todo.id)}
                style={{
                    color: 'rgba(255, 255, 255, 0.4)',
                    padding: '0.5rem',
                    borderRadius: '8px',
                    transition: 'all 0.2s ease'
                }}
                onMouseOver={(e) => {
                    e.currentTarget.style.color = '#ef4444';
                    e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)';
                }}
                onMouseOut={(e) => {
                    e.currentTarget.style.color = 'rgba(255, 255, 255, 0.4)';
                    e.currentTarget.style.background = 'transparent';
                }}
            >
                ✕
            </button>
        </div>
    );
};
