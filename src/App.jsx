import React, { useState, useEffect } from 'react';
import WaterWave from 'react-water-wave';
import ThemeSelector from './components/ThemeSelector';
import TodoInput from './components/TodoInput';
import TodoItem from './components/TodoItem';
import FilterBar from './components/FilterBar';

const bgMap = {
    1: "/bg1.svg",
    2: "/bg2.svg",
    3: "/bg3.svg",
    4: "/bg4.svg",
};

function App() {
    const [allTodo, setAllTodo] = useState(() => {
        const saved = localStorage.getItem('todo-list');
        return saved ? JSON.parse(saved) : [];
    });

    const [theme, setTheme] = useState(() => {
        return parseInt(localStorage.getItem('theme')) || 1;
    });

    const [filter, setFilter] = useState('all');

    useEffect(() => {
        localStorage.setItem('todo-list', JSON.stringify(allTodo));
    }, [allTodo]);

    useEffect(() => {
        localStorage.setItem('theme', theme);
    }, [theme]);

    const handleAdd = (text, priority) => {
        const newTodo = {
            id: Date.now(),
            text,
            priority,
            completed: false,
            createdAt: new Date().toISOString()
        };
        setAllTodo([newTodo, ...allTodo]);
    };

    const handleDelete = (id) => {
        setAllTodo(allTodo.filter(todo => todo.id !== id));
    };

    const handleEdit = (id, newText) => {
        setAllTodo(allTodo.map(todo =>
            todo.id === id ? { ...todo, text: newText } : todo
        ));
    };

    const handleToggle = (id) => {
        setAllTodo(allTodo.map(todo =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        ));
    };

    const filteredTodos = allTodo.filter(todo => {
        if (filter === 'active') return !todo.completed;
        if (filter === 'completed') return todo.completed;
        return true;
    });

    // Sort by priority (high -> medium -> low) and completion status
    const priorityOrder = { high: 0, medium: 1, low: 2 };
    const sortedTodos = [...filteredTodos].sort((a, b) => {
        if (a.completed !== b.completed) return a.completed ? 1 : -1;
        return priorityOrder[a.priority || 'medium'] - priorityOrder[b.priority || 'medium'];
    });

    return (
        <div className="w-full h-screen font-['Outfit'] overflow-hidden">
            <WaterWave
                imageUrl={bgMap[theme]}
                dropRadius={20}
                perturbance={0.02}
                resolution={512}
                style={{ width: '100%', height: '100%', backgroundSize: 'cover' }}
            >
                {() => (
                    <div className="relative w-full h-full overflow-y-auto">
                        {/* Overlay for readability */}
                        <div className="fixed inset-0 bg-black/30 backdrop-blur-[2px] pointer-events-none z-0"></div>

                        <div className="relative z-10 w-full min-h-full flex flex-col items-center py-12 px-4">

                            <ThemeSelector currentTheme={theme} setTheme={setTheme} />

                            <header className="text-center mb-10 animate-fade-in-down select-none">
                                <h1 className="text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-white drop-shadow-lg mb-2 tracking-tight">
                                    Just Do It.
                                </h1>
                                <p className="text-blue-100/80 text-lg font-light tracking-wide">
                                    Your tasks, organized and prioritized.
                                </p>
                            </header>

                            <main className="w-full max-w-2xl">
                                <TodoInput onAdd={handleAdd} />

                                <FilterBar filter={filter} setFilter={setFilter} />

                                <div className="space-y-3 pb-20">
                                    {sortedTodos.length === 0 ? (
                                        <div className="text-center py-12 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 animate-fade-in select-none">
                                            <p className="text-white/60 text-lg">
                                                {filter === 'all'
                                                    ? "No tasks yet. Add one above to get started!"
                                                    : `No ${filter} tasks found.`}
                                            </p>
                                        </div>
                                    ) : (
                                        sortedTodos.map((todo) => (
                                            <TodoItem
                                                key={todo.id}
                                                todo={todo}
                                                onDelete={handleDelete}
                                                onEdit={handleEdit}
                                                onToggle={handleToggle}
                                            />
                                        ))
                                    )}
                                </div>
                            </main>

                            <footer className="fixed bottom-4 text-white/30 text-sm font-light select-none z-20">
                                Built with React & Tailwind
                            </footer>
                        </div>
                    </div>
                )}
            </WaterWave>
        </div>
    );
}

export default App;
