import React from 'react';

const ThemeSelector = ({ currentTheme, setTheme }) => {
    const themes = [1, 2, 3, 4];

    return (
        <div className="fixed top-4 right-4 flex gap-3 p-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 shadow-lg transition-all duration-300 hover:bg-white/20 z-50">
            {themes.map((theme) => (
                <button
                    key={theme}
                    onClick={() => setTheme(theme)}
                    className={`w-8 h-8 rounded-full border-2 transition-all transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-white/50 bg-cover bg-center ${currentTheme === theme ? 'border-white scale-110 shadow-md' : 'border-transparent opacity-80 hover:opacity-100'
                        }`}
                    style={{ backgroundImage: `url('/bg${theme}.svg')` }}
                    aria-label={`Select theme ${theme}`}
                />
            ))}
        </div>
    );
};

export default ThemeSelector;
