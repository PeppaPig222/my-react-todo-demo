import { useState } from "react";
function EditForm({todo, editTodo}) {  // 接收todo和editTodo函数
    const [content, setContent]=useState(todo.content);
    const handleSubmit = (e) => {
        e.preventDefault(); // 阻止表单提交的默认行为
        editTodo(todo.id, content);
    }

    return (
        <form className="create-form" onSubmit={handleSubmit}>
            <input type="text" placeholder="输入待办事项"
            value={content}   // 双向绑定
            onChange={(e)=>{setContent(e.target.value)}} 
            />
            <button type='submit'>更新</button>       
        </form>
    );
}

export default EditForm;