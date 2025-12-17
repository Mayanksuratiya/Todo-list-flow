import React, {useState} from 'react';

const AppNew = (props) => {
  const [tasks, setTasks] = useState([])
  const [input, setInput] = useState('')
  const clickHandler = () => {
    if (input.length > 0) {
      setTasks((prevState) => [...prevState, input])
      setInput('')
    }
  }
  return <div className={'h-screen w-screen flex items-center justify-center flex-col bg-blue-400'}>
    <div className={'flex flex-row'}>
      <input onChange={(e)=>{
        e.preventDefault()
        setInput(e.target.value)
      }} className={'p-4 border-[1px] border-blue-950 rounded-xl text-xl'} placeholder={'Add' +
        ' todo'}/>
      <button onClick={clickHandler} className={'bg-white p-2 rounded-xl ml-4'}>Add task</button>
    </div>
    <div className="flex items-center justify-center flex-col ">
      {
        tasks.map((task, index) => (
          <div>{task}</div>
        ))
      }
    </div>
  </div>
}

export default AppNew;