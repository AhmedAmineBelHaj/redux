import logo from './logo.svg';
import './App.css';
import React,{useState} from 'react';
import {useSelector, useDispatch} from 'react-redux';
import { addTodo, completeTodo, deleteTodo, updateTodo } from './actions/todoAction';
import {Modal, Button} from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {

  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const [task, setTask] = useState("");
  const [editTask, setEditTask] = useState("");
  const [filter, setFilter] = useState("all");
  const todos = useSelector(state => state.todoReducer);
  const dispatch = useDispatch();
  return (
    <div className="App">
      <h1>Todo List</h1>
        <input type="text" placeholder="Add new task..." onChange={(e) => setTask(e.target.value)} />
        <button onClick={() => dispatch(addTodo(task))}>Add task</button>
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("done")}>Done</button>
        <button onClick={() => setFilter("undone")}>Undone</button>
        { filter === "all" ? 
        todos.map(el =><div>
          <h2>{el.title}</h2>
          <Button variant="primary" onClick={handleShow}>update</Button>
          <Modal show={show} onHide={handleClose} animation={false}>
  
        <Modal.Body>
          <input type="text" placeholder="Edit task..." value ={editTask} onChange={(e) => setEditTask(e.target.value)}  />
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={()=>{ dispatch(updateTodo(editTask, el.id)); handleClose()}}>
            Save
          </Button>
        </Modal.Footer>
      </Modal>
      <button onClick={() => dispatch(deleteTodo(el.id))}>delete</button>
          <button onClick={() => dispatch(completeTodo(el.id))}>{el.complete ? "done" : "undone"}</button>
           </div>) : 
           filter === "done" ? todos.filter(el => el.complete === true)
          .map(el=><div>
            <h2>{el.title}</h2>
            <button onClick={() => dispatch(deleteTodo(el.id))}>delete</button>
            <button onClick={() => dispatch(completeTodo(el.id))}>{el.complete ? "done" : "undone"}</button>
           </div>) :todos.filter(el => el.complete === false)
          .map(el=><div>
            <h2>{el.title}</h2>
            <button onClick={() => dispatch(deleteTodo(el.id))}>delete</button>
            <button onClick={() => dispatch(completeTodo(el.id))}>{el.complete ? "done" : "undone"}</button>
           </div>)
}
</div> 
  );
}
export default App;
