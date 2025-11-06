import { useState } from "react";
import CreateForm from "./CreateForm";
import Todo from "./Todo";

function TodoWrapper() {
  const [todos, setTodos] = useState([
    {
      id: Math.random(),
      content: "晚上只喝液体",
      isCompleted: false,
      isEdit: false,
    },
    {
      id: Math.random(),
      content: "早睡早起",
      isCompleted: false,
      isEdit: false,
    },
  ]);

  const addTodo = (content) => {
    setTodos([
      ...todos,
      { content, id: Math.random(), isEdit: false, isCompleted: false },
    ]);
  };

  const deleteTodo = (id) => {
    setTodos(
      todos.filter((todo) => {
        return todo.id !== id;
      })
    );
  };

  const toggleCompleted = (id) => {
    setTodos(
      todos.map((todo) => {
        return todo.id === id
          ? { ...todo, isCompleted: !todo.isCompleted } // ...todo是浅拷贝，后面的isCompleted可以覆盖前面的isCompleted
          : todo;
      })
    );
  };

  const toggleEdit = (id) => {
    setTodos(
      todos.map((todo) => {
        return todo.id === id
          ? { ...todo, isEdit: !todo.isEdit } // ...todo是浅拷贝，后面的isEdit可以覆盖前面的isEdit
          : todo;
      })
    );
  };

  const editTodo = (id, newContent) => {
    setTodos(
      todos.map((todo) => {
        return todo.id === id
          ? { ...todo, content: newContent, isEdit: false }
          : todo;
      })
    );
  };

  return (
    <div className="wrapper">
      <h1>待办事项</h1>
      <CreateForm addTodo={addTodo} />
      {todos.map((todo) => {
        return (
          <Todo
            toggleCompleted={toggleCompleted}
            toggleEdit={toggleEdit}
            editTodo={editTodo}
            key={todo.id}
            todo={todo}
            deleteTodo={deleteTodo}
          />
        );
      })}
    </div>
  );
}
export default TodoWrapper;
