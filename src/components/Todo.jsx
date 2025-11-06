import { MdEdit, MdDelete } from "react-icons/md";
import EditForm from "./EditForm";
function Todo({ todo, deleteTodo, toggleCompleted, toggleEdit, editTodo }) {
  return todo.isEdit ? (
    <EditForm todo={todo} editTodo={editTodo} />
  ) : (
    <div className={`todo ${todo.isCompleted ? "completed" : ""}`}>
      <p
        onClick={() => {
          toggleCompleted(todo.id);
        }}
        style={{ cursor: "pointer" }}
      >
        {todo.content}
      </p>
      <div>
        <MdEdit
          onClick={() => {
            toggleEdit(todo.id);
          }}
          style={{ cursor: "pointer" }}
        />
        {/*行内样式 鼠标悬停时显示为指针 */}
        <MdDelete
          onClick={() => {
            deleteTodo(todo.id);
          }}
          style={{ cursor: "pointer", marginLeft: "5px" }}
        />
      </div>
    </div>
  );
}

export default Todo;
