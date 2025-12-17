import React, {useState} from 'react';
import './App.css';
import {MdDeleteForever, MdEdit} from "react-icons/md";

const bgMap = {
    1: "bg-[url('/bg1.svg')]", 2: "bg-[url('/bg2.svg')]", 3: "bg-[url('/bg3.svg')]", 4: "bg-[url('/bg4.svg')]",
};


function App() {

    const handleEdit = (id) => {
        const todoToEdit = allTodo.find(todo => todo.id === id)
        setTodo(todoToEdit.text)
        setAllTodo(allTodo.filter(todo => todo.id !== id))
    }
    const handleDelete = (id) => {
        setAllTodo(allTodo.filter(todo => todo.id !== id))
    }

    const handleAdd = () => {
        setAllTodo([...allTodo, { id: Date.now(), text: Todo }])
        setTodo("")
    }
    const handleChange = (event) => {
        setTodo(event.target.value)
    }
    const handleKeyDown = (event) => {
        if (event.key === 'Enter') {
            handleAdd()
        }
    }

    const [Todo, setTodo] = useState('')
    const [allTodo, setAllTodo] = useState([])
    const [Theme, setTheme] = useState(1)

     localStorage.setItem('todo' , JSON.stringify(Todo))

    
    return (<>
        <div
            className={`w-full h-screen flex flex-col justify-center items-center ${bgMap[Theme]} bg-no-repeat bg-cover bg-center relative`}>

            {/* Theme selector buttons */}
            <section className="absolute top-2 right-2 flex gap-2">
                <button onClick={() => {
                    setTheme(1);

                }} className="theme hover:cursor-pointer bg-[url('/bg1.svg')] bg-no-repeat bg-cover bg-center"/>
                <button onClick={() => {
                    setTheme(2);

                }} className="theme hover:cursor-pointer bg-[url('/bg2.svg')] bg-no-repeat bg-cover bg-center"/>
                <button onClick={() => {
                    setTheme(3);

                }} className="theme hover:cursor-pointer bg-[url('/bg3.svg')] bg-no-repeat bg-cover bg-center"/>
                <button onClick={() => {
                    setTheme(4);

                }} className="theme hover:cursor-pointer bg-[url('/bg4.svg')] bg-no-repeat bg-cover bg-center"/>
            </section>

            {/* Heading */}
            <h1 className="text-6xl text-white mb-6">
                Just Do It.
            </h1>

            {/* Input and button */}
            <section className="flex w-full justify-center gap-2 px-4 ">
                <input
                    onChange={handleChange}
                    onKeyDown={handleKeyDown}
                    value={Todo}
                    type="text"
                    placeholder="I got this"
                    className="w-[60%] bg-blue-100 text-blue-900 px-4 h-12 rounded-lg"
                />
                <button
                    type="submit"
                    onClick={handleAdd}
                    className="bg-blue-100 h-12 w-[100px] rounded-lg hover:bg-blue-900 hover:text-white hover:cursor-pointer transition">
                    Add task
                </button>
            </section>


            {/* Todo List */}
            <section className="w-[60%] mt-6 space-y-2 max-h-96 overflow-y-auto">
                {allTodo.length === 0 ? (
                    <div className="text-center text-white text-lg opacity-75">
                        No tasks yet. Add one above!
                    </div>
                ) : (
                    allTodo.map((todo) => (
                        <div key={todo.id} className="flex w-full bg-blue-100 rounded-lg items-center px-4 py-2 gap-4">
                            <span className="flex-1 text-blue-900 text-lg">
                                {todo.text}
                            </span>
                            <button onClick={() => handleEdit(todo.id)} className="text-blue-900 hover:text-blue-700 text-2xl">
                                <MdEdit/>
                            </button>
                            <button onClick={() => handleDelete(todo.id)} className="text-blue-900 hover:text-red-600 text-2xl">
                                <MdDeleteForever/>
                            </button>
                        </div>
                    ))
                )}
            </section>

        </div>
    </>);
}

export default App;


