
import React, { useEffect, useState } from "react";
import { api, getToken, saveToken, clearToken } from "./api";

export default function App() {
  const [user, setUser] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({ title: "", description: "", dueDate: "" });
  const [edit, setEdit] = useState(null);
  const [mode, setMode] = useState("login");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    if (getToken()) api("/auth/me").then(d => setUser(d.user)).catch(clearToken);
  }, []);

  useEffect(() => {
    if (user) api("/tasks").then(d => setTasks(d.tasks));
  }, [user]);

  async function auth(e) {
    e.preventDefault();
    const d = await api(`/auth/${mode}`, {
      method: "POST", body: JSON.stringify(form)
    });
    saveToken(d.token);
    setUser(d.user);
  }

  async function save(e) {
    e.preventDefault();
    const d = await api(edit ? `/tasks/${edit}` : "/tasks", {
      method: edit ? "PUT" : "POST",
      body: JSON.stringify(form)
    });
    setTasks(edit ? tasks.map(t => t._id === edit ? d.task : t) : [d.task, ...tasks]);
    setEdit(null);
    setForm({ title: "", description: "", dueDate: "" });
  }

  async function remove(id) {
    await api(`/tasks/${id}`, { method: "DELETE" });
    setTasks(tasks.filter(t => t._id !== id));
  }

  async function toggle(t) {
    const d = await api(`/tasks/${t._id}`, {
      method: "PATCH",
      body: JSON.stringify({ isCompleted: !t.isCompleted })
    });
    setTasks(tasks.map(x => x._id === t._id ? d.task : x));
  }

  if (!user) return <main className="auth-shell">
    <section className="auth-card">
      <h1>TaskFlow</h1>
      <button onClick={() => setMode("login")}>Login</button>
      <button onClick={() => setMode("signup")}>Signup</button>
      <form onSubmit={auth} className="form-stack">
        {mode === "signup" && <input placeholder="Name" onChange={e => setForm({ ...form, name: e.target.value })} required />}
        <input type="email" placeholder="Email" onChange={e => setForm({ ...form, email: e.target.value })} required />
        <input type="password" placeholder="Password" onChange={e => setForm({ ...form, password: e.target.value })} required />
        <button className="primary">Continue</button>
      </form>
    </section>
  </main>;

  const completed = tasks.filter(t => t.isCompleted).length;

  return <div className="app-shell">
    <aside className="sidebar">
      <h2>TaskFlow</h2>
      <p>{user.name}</p>
      <button onClick={() => { clearToken(); setUser(null); }}>Logout</button>
    </aside>

    <main className="main-content">
      <header className="topbar">
        <h1>My Tasks</h1>
        <span>{tasks.length} Total | {completed} Completed</span>
      </header>

      <form onSubmit={save} className="task-form">
        <input placeholder="Task title" value={form.title}
          onChange={e => setForm({ ...form, title: e.target.value })} required />
        <input placeholder="Description" value={form.description}
          onChange={e => setForm({ ...form, description: e.target.value })} />
        <input type="date" value={form.dueDate}
          onChange={e => setForm({ ...form, dueDate: e.target.value })} />
        <button className="primary">{edit ? "Update" : "Add Task"}</button>
      </form>

      <div className="filters">
        {["all", "pending", "completed"].map(f =>
          <button key={f} onClick={() => setFilter(f)}>{f}</button>
        )}
      </div>

      <section className="task-grid">
        {tasks.filter(t => filter === "all" ||
          (filter === "completed" ? t.isCompleted : !t.isCompleted)
        ).map(t => <article className="task-card" key={t._id}>
          <h3>{t.title}</h3>
          <p>{t.description}</p>
          <button onClick={() => toggle(t)}>✓</button>
          <button onClick={() => {
            setEdit(t._id);
            setForm({ title: t.title, description: t.description || "", dueDate: t.dueDate?.slice(0, 10) || "" });
          }}>Edit</button>
          <button onClick={() => remove(t._id)}>Delete</button>
        </article>)}
      </section>
    </main>
  </div>;
}
