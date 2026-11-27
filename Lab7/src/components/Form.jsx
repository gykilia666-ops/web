export default function Form({ addTask }) {
  const [name, setName] = React.useState("");
  const input = React.useRef(null);

  function submit(event) {
    event.preventDefault();
    addTask(name.trim());
    setName("");
    input.current.focus();
  }

  return <form onSubmit={submit}>
    <label htmlFor="new-task">Новая задача</label>
    <input id="new-task" ref={input} required pattern={String.raw`.*\S.*`}
      title="Введите название задачи" value={name} onChange={e => setName(e.target.value)} />
    <button type="submit">Добавить</button>
  </form>;
}
