import { useState } from "react";
function CreateForm({ addTodo }) {
  const [content, setContent] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault(); // 阻止表单提交的默认行为
    addTodo(content);
    setContent("");
  };

  return (
    <form className="create-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="输入待办事项"
        value={content} // 双向绑定
        onChange={(e) => {
          setContent(e.target.value);
        }}
      />
      <button type="submit">加入</button>
    </form>
  );
}

export default CreateForm;
