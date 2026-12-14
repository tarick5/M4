import { useState } from "react";
function Field({ label, id, ...props }) {
  return (
    <label htmlFor={id}>
      {label}
      <input id={id} {...props} />
    </label>
  );
}
export default function App() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  function change(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setSent(false);
  }
  function submit(e) {
    e.preventDefault();
    const next = {};
    if (form.name.trim().length < 2) next.name = "Indica o teu nome.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = "Indica um email válido.";
    if (form.password.length < 8)
      next.password = "Usa pelo menos 8 caracteres.";
    setErrors(next);
    setSent(Object.keys(next).length === 0);
  }
  return (
    <main>
      <p>Módulo 4 · Exercício 05</p>
      <h1>Formulário de registo</h1>
      <form onSubmit={submit} noValidate>
        <Field
          label="Nome"
          id="name"
          name="name"
          value={form.name}
          onChange={change}
        />
        {errors.name && <small>{errors.name}</small>}
        <Field
          label="Email"
          id="email"
          name="email"
          type="email"
          value={form.email}
          onChange={change}
        />
        {errors.email && <small>{errors.email}</small>}
        <Field
          label="Palavra-passe"
          id="password"
          name="password"
          type="password"
          value={form.password}
          onChange={change}
        />
        {errors.password && <small>{errors.password}</small>}
        <button type="submit">Criar conta</button>
      </form>
      {sent && <p role="status">Registo validado com sucesso.</p>}
    </main>
  );
}
