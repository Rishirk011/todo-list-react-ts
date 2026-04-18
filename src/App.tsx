import { useState } from "react";
interface todo{
  task:string;
  id:number;
}
function App(){

  const [name,setName]=useState<string>("")
  const [todos,setTodos]=useState<todo[]>([])

  function add(){
    const val:todo={
      task:name,
      id:todos.length+1
    }
    
    setTodos((prev)=>[...prev,val]);
    setName("");
    console.log(todos);
  }

  function remove(id:number){
    setTodos(todos=>todos.filter((todo)=>todo.id!==id));
  }
  return <>
  
  <input type="text" value={name} onChange={(e)=>setName(e.target.value)}/>

  <button onClick={add}>add</button>
  {todos.map(({task,id},i)=>(
    <p key={i}>{task}
    <button onClick={()=>remove(id)}>remove</button>
    </p>
  ))}

  </>

}

export default App;