import usePrevious from "../usePrevious";

export default function Todo({ task, editTask, toggleTask, deleteTask }) {
  const [editing, setEditing] = React.useState(false);
  const [draft, setDraft] = React.useState("");
  const field = React.useRef(null);
  const editButton = React.useRef(null);
  const wasEditing = usePrevious(editing);

  React.useEffect(() => {
    if (editing && !wasEditing) field.current.focus();
    if (!editing && wasEditing) editButton.current.focus();
  }, [editing, wasEditing]);

  function startEditing() {
    setDraft(task.name);
    setEditing(true);
  }

  function save(event) {
    event.preventDefault();
    editTask(task.id, draft.trim());
    setEditing(false);
  }

  if (editing) return <li><form onSubmit={save}>
    <label htmlFor={task.id}>Новое название задачи «{task.name}»</label>
    <input id={task.id} ref={field} value={draft} required pattern={String.raw`.*\S.*`}
      onChange={e => setDraft(e.target.value)} />
    <button type="button" aria-label={`Отменить изменение задачи «${task.name}»`}
      onClick={() => setEditing(false)}>Отмена</button>
    <button type="submit" aria-label={`Сохранить название задачи «${task.name}»`}>Сохранить</button>
  </form></li>;

  return <li>
    <label htmlFor={task.id}>
      <input id={task.id} type="checkbox" checked={task.completed} onChange={() => toggleTask(task.id)} />
      {" "}{task.completed ? <s>{task.name}</s> : task.name}
    </label>
    <button type="button" ref={editButton} aria-label={`Изменить задачу «${task.name}»`} onClick={startEditing}>Изменить</button>
    <button type="button" aria-label={`Удалить задачу «${task.name}»`} onClick={() => deleteTask(task.id)}>Удалить</button>
  </li>;
}
