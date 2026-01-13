import React, { useState } from 'react';
import { MdAdd } from "react-icons/md";

const TodoInput = ({ onAdd }) => {
    const [text, setText] = useState('');
    const [priority, setPriority] = useState('medium');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (text.trim()) {
            onAdd(text, priority);
            setText('');
            setPriority('medium');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto mb-8 relative z-10">
            <div className="flex flex-col md:flex-row gap-3 bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/20 shadow-xl">
                <input
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="What needs to be done?"
                    className="flex-1 bg-transparent text-white placeholder-white/60 text-lg px-4 py-2 outline-none border-b md:border-b-0 md:border-r border-white/10 focus:border-white/30 transition-colors"
                />

                <div className="flex gap-2 items-center">
                    <select
                        value={priority}
                        onChange={(e) => setPriority(e.target.value)}
                        className="bg-white/10 text-white border border-white/10 rounded-lg px-3 py-2 text-sm outline-none focus:bg-white/20 cursor-pointer appearance-none hover:bg-white/20 transition-colors"
                    >
                        <option value="low" className="text-gray-800">Low Priority</option>
                        <option value="medium" className="text-gray-800">Medium Priority</option>
                        <option value="high" className="text-gray-800">High Priority</option>
                    </select>

                    <button
                        type="submit"
                        className="bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white w-10 md:w-12 h-10 md:h-12 rounded-xl flex items-center justify-center transition-all duration-200 shadow-lg transform hover:-translate-y-0.5"
                        disabled={!text.trim()}
                    >
                        <MdAdd size={24} />
                    </button>
                </div>
            </div>
        </form>
    );
};

export default TodoInput;
