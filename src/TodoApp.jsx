import React, { useState } from "react";
// import "./TodoApp.css";  // import css file

const TodoApp = () => {
  const [todos, setTodos] = useState([]);
  const [form, setForm] = useState({ sname: "", smno: "", address: "" });
  const [editIndex, setEditIndex] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editIndex !== null) {
      const updated = [...todos];
      updated[editIndex] = form;
      setTodos(updated);
      setEditIndex(null);
    } else {
      setTodos([...todos, form]);
    }
    setForm({ sname: "", smno: "", address: "" });
  };

  const handleDelete = (index) => {
    const updated = todos.filter((_, i) => i !== index);
    setTodos(updated);
  };

  const handleEdit = (index) => {
    setForm(todos[index]);
    setEditIndex(index);
  };

  return (
    <div className="todo-container">
      <h2 className="todo-title">Todo List with CRUD</h2>

      {/* Form */}
      <form onSubmit={handleSubmit} className="todo-form">
        <input
          type="text"
          name="sname"
          placeholder="Enter Name"
          value={form.sname}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="smno"
          placeholder="Enter Mobile No"
          value={form.smno}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="address"
          placeholder="Enter Address"
          value={form.address}
          onChange={handleChange}
          required
        />
        <button type="submit">{editIndex !== null ? "Update" : "Add"}</button>
      </form>

      {/* Table */}
      <table className="todo-table">
        <thead>
          <tr>
            <th>S.No</th>
            <th>Name</th>
            <th>Mobile No</th>
            <th>Address</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {todos.length === 0 ? (
            <tr>
              <td colSpan="5" className="todo-empty">
                No Records Found
              </td>
            </tr>
          ) : (
            todos.map((todo, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{todo.sname}</td>
                <td>{todo.smno}</td>
                <td>{todo.address}</td>
                <td>
                  <button onClick={() => handleEdit(index)}>Edit</button>
                  <button onClick={() => handleDelete(index)}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default TodoApp;
