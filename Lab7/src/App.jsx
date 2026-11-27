import { nanoid } from "nanoid";
import Form from "./components/Form";
import FilterButton from "./components/FilterButton";
import Todo from "./components/Todo";
import usePrevious from "./usePrevious";

const filters = {
  "Все": () => true,
  "Активные": task => !task.completed,
  "Готовые": task => task.completed,
};

export default function App({ tasks: initialTasks }) {
  const [tasks, setTasks] = React.useState(initialTasks);
  const [filter, setFilter] = React.useState("Все");
  const visible = tasks.filter(filters[filter]);
  const heading = React.useRef(null);
  const previousCount = usePrevious(tasks.length);

  React.useEffect(() => {
    if (tasks.length < previousCount) heading.current.focus();
  }, [tasks.length, previousCount]);

  function addTask(name) {
    const task = { id: "todo-" + nanoid(), name, completed: false };
    setTasks(current => [...current, task]);
  }

  function editTask(id, name) {
    setTasks(current => current.map(task => task.id === id ? { ...task, name } : task));
  }

  function toggleTask(id) {
    setTasks(current => current.map(task => task.id === id ? { ...task, completed: !task.completed } : task));
  }

  function deleteTask(id) {
    setTasks(current => current.filter(task => task.id !== id));
  }

  return <>
    <h1>Список задач</h1>
    <Form addTask={addTask} />
    <div role="group" aria-label="Фильтр задач">
      {Object.keys(filters).map(name => <FilterButton key={name} name={name}
        pressed={filter === name} select={setFilter} />)}
    </div>
    <h2 id="task-count" ref={heading} tabIndex={-1} aria-live="polite">Показано задач: {visible.length}</h2>
    <ul role="list" aria-labelledby="task-count">
      {visible.map(task => <Todo key={task.id} task={task}
        editTask={editTask} toggleTask={toggleTask} deleteTask={deleteTask} />)}
    </ul>
  </>;
}
