import { useState } from "react";
import { v4 as uuidv4 } from 'uuid';
import "./Todolist.css";
export default function Todo()
{
let [arr,arritem]=useState([{task:"sample task",id:uuidv4(),isDone:false}]);
let[newTodo, setNewTodo]=useState("");

let Addnew=()=>{
    arritem((prevtodo)=>{
        return [...prevtodo,{task:newTodo,id:uuidv4(),isDone:false}];
    }
 
    );
     setNewTodo("");
}
 let updated=(event)=>{ 
       setNewTodo(event.target.value);
 }
 
 let deleteTodo=(id)=>{
    arritem((prevTodos)=>prevTodos.filter((prevTodos)=>prevTodos.id!=id));
 };

let uppercase = () => {
  arritem((todos) => 
    todos.map((item) => ({
      ...item,
      task: item.task.toUpperCase(),
    }))
  );
};

let uppercaseone = (id) => {
  arritem((todos) =>
    todos.map((item) => {
      if (item.id === id) {
        return {
          ...item,
          task: item.task.toUpperCase(),
        };
      } else {
        return item;
      }
    })
  );
};

let markasdone = (id) => {
  arritem((todos) =>
    todos.map((item) => {
      if (item.id === id) {
        return {
          ...item,
          isDone:true,
        };
      } else {
        return item;
      }
    })
  );
};

let markdoneall = () => {
  arritem((todos) => 
    todos.map((item) => ({
      ...item,
      isDone:true,
    }))
  );
};

 return <>
        <h1>Todo List</h1>
        <input placeholder="enter text" onChange={updated} value={newTodo}></input>
        <button onClick={Addnew} >Add task</button>
        <br></br>
        <br></br>
        <br></br>
        <hr/>   
        <h3>Tasks Todo</h3>
        <ul>
              { arr.map((item)=> (
                    <li key={item.id} ><span style={item.isDone ?{textDecorationLine:"line-through"}:{}}>
                      {item.task} 
                    </span>
                    <button onClick={()=>deleteTodo(item.id)}>del</button>
                      <button onClick={()=>uppercaseone(item.id)}>uppercaseone</button>  
                      <button onClick={()=>markasdone(item.id)}>linethrough</button>        
                    </li>
                ))}
        </ul>
        <button onClick={uppercase}>uppercase</button>
         <button onClick={markdoneall}>mark done all</button>
      
    </>
}