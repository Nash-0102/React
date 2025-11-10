import { useState } from "react";
import { v4 as uuidv4 } from 'uuid';

export default function ToDoList() {
    let [todos, setTodos] = useState([{ task: "sample task", id: uuidv4() }]);
    let [newTodo, setNewTodo] = useState("");

    let addNewTask = () => {
        setTodos([...todos, { task: newTodo, id: uuidv4() }]);
        setNewTodo("");
    };

    let upadteTodoValue = (event) => {
        setNewTodo(event.target.value);
    };

    let deleteTodo = (id) => {
        setTodos((prevTodos) =>
            todos.filter((prevTodos) => prevTodos.id != id)
        );
    };
    let upperCaseAll = () => {
        setTodos((prevTodos) => (
            prevTodos.map((todo) => {
                return { ...todo, task: todo.task.toUpperCase(), };
            })
        ))
    };

    let upperCaseOne = (id) => {
        setTodos((prevTodos) => (
            prevTodos.map((todo) => {
                if (todo.id == id) {
                    return { ...todo, task: todo.task.toUpperCase(), };
                } else {
                    return todo;
                }
            })
        ))

    };

    let markDone = (id) => {
        setTodos((prevTodos) => (
            prevTodos.map((todo) =>
                todo.id === id ? { ...todo, isDone: !todo.isDone } : todo

            )
        ))
    }

    return (
        <div>
            <input type="text" placeholder="Enter your task" value={newTodo} onChange={upadteTodoValue} />
            <br />
            <button onClick={addNewTask}>Add Task</button>
            <br />
            <br />
            <hr />
            <h4>Your To Do list : </h4>
            <ul>
                {todos.map((todo) => (
                    <li key={todo.id}> <span style={{
                        textDecoration: todo.isDone ? "line-through" : "none",
                        color: todo.isDone ? "red" : "black",
                    }}>{todo.task}</span>
                        <button onClick={() => markDone(todo.id)}>Done</button>
                        <button onClick={() => deleteTodo(todo.id)}>Delete</button>
                        <button onClick={() => upperCaseOne(todo.id)}>Update one</button></li>
                ))}
            </ul>
            <br />
            <button onClick={upperCaseAll}>Update</button>
        </div>
    )
}