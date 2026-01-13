import React, { useState } from 'react';
import { MdDeleteForever, MdEdit, MdCheck, MdClose } from "react-icons/md";

const TodoItem = ({ todo, onDelete, onEdit, onToggle }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(todo.text);

    const handleSave = () => {
        if (editText.trim()) {
            onEdit(todo.id, editText);
            setIsEditing(false);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') handleSave();
        if (e.key === 'Escape') {
            setEditText(todo.text);
            setIsEditing(false);
        }
    };

    const priorityColors = {
        low: 'bg-green-500/20 border-green-500/40 text-green-100',
        medium: 'bg-yellow-500/20 border-yellow-500/40 text-yellow-100',
        high: 'bg-red-500/20 border-red-500/40 text-red-100'
    };

    return (
        <div className={`group relative w-full bg-white/10 backdrop-blur-sm rounded-xl border border-white/10 px-4 py-3 transition-all duration-300 hover:bg-white/15 hover:border-white/20 hover:shadow-lg hover:-translate-y-0.5 ${todo.completed ? 'opacity-60 grayscale-[0.5]' : ''}`}>

            <div className={`absolute top-0 right-0 w-full h-full rounded-xl -z-10 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />

            <div className="flex items-center gap-3">
                {/* Checkbox */}
                <button
                    onClick={() => onToggle(todo.id)}
                    className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${todo.completed
                            ? 'bg-green-500 border-green-500 text-white'
                            : 'border-white/40 hover:border-white text-transparent hover:bg-white/10'
                        }`}
                >
                    <MdCheck size={14} className={todo.completed ? 'opacity-100' : 'opacity-0'} />
                </button>

                {/* Content */}
                <div className="flex-1 min-w-0">
                    {isEditing ? (
                        <input
                            type="text"
                            value={editText}
                            onChange={(e) => setEditText(e.target.value)}
                            onKeyDown={handleKeyDown}
                            autoFocus
                            className="w-full bg-transparent text-white border-b border-white/50 focus:border-white outline-none px-1 py-0.5"
                        />
                    ) : (
                        <div className="flex flex-col">
                            <span className={`text-lg text-white truncate transition-all duration-300 ${todo.completed ? 'line-through text-white/50' : ''}`}>
                                {todo.text}
                            </span>
                            <span className={`text-xs px-2 py-0.5 rounded-full border w-fit mt-1 capitalize ${priorityColors[todo.priority || 'medium']}`}>
                                {todo.priority || 'medium'}
                            </span>
                        </div>
                    )}
                </div>

                {/* Actions */}
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    {isEditing ? (
                        <>
                            <button onClick={handleSave} className="p-2 text-green-400 hover:text-green-300 hover:bg-white/10 rounded-lg transition-colors">
                                <MdCheck size={20} />
                            </button>
                            <button onClick={() => { setIsEditing(false); setEditText(todo.text); }} className="p-2 text-red-400 hover:text-red-300 hover:bg-white/10 rounded-lg transition-colors">
                                <MdClose size={20} />
                            </button>
                        </>
                    ) : (
                        <>
                            <button onClick={() => setIsEditing(true)} className="p-2 text-blue-300 hover:text-blue-200 hover:bg-white/10 rounded-lg transition-colors" disabled={todo.completed}>
                                <MdEdit size={20} />
                            </button>
                            <button onClick={() => onDelete(todo.id)} className="p-2 text-red-300 hover:text-red-200 hover:bg-white/10 rounded-lg transition-colors">
                                <MdDeleteForever size={20} />
                            </button>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TodoItem;
