import React from 'react';

const FilterBar = ({ filter, setFilter }) => {
    const filters = ['all', 'active', 'completed'];

    return (
        <div className="flex justify-center gap-2 mb-6">
            <div className="flex bg-white/10 backdrop-blur-md rounded-full p-1 border border-white/20 shadow-sm">
                {filters.map((f) => (
                    <button
                        key={f}
                        onClick={() => setFilter(f)}
                        className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 capitalize ${filter === f
                                ? 'bg-white text-blue-900 shadow-sm'
                                : 'text-white/80 hover:text-white hover:bg-white/10'
                            }`}
                    >
                        {f}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default FilterBar;
