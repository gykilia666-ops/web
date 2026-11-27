(() => {
  // ../../../../AppData/Local/Packages/openai.codex_2p2nqsd0c76g0/AC/#!sandbox.{8fed8150-20e8-4fa3-b0ca-4768fdbbabf1}/Temp/todo-31c99996-1681-4c42-8fd8-98508d0da7b8/node_modules/nanoid/index.browser.js
  var nanoid = (size = 21) => crypto.getRandomValues(new Uint8Array(size)).reduce((id, byte) => {
    byte &= 63;
    if (byte < 36) {
      id += byte.toString(36);
    } else if (byte < 62) {
      id += (byte - 26).toString(36).toUpperCase();
    } else if (byte > 62) {
      id += "-";
    } else {
      id += "_";
    }
    return id;
  }, "");

  // webSFU/Lab7/src/components/Form.jsx
  function Form({ addTask }) {
    const [name, setName] = React.useState("");
    const input = React.useRef(null);
    function submit(event) {
      event.preventDefault();
      addTask(name.trim());
      setName("");
      input.current.focus();
    }
    return /* @__PURE__ */ React.createElement("form", { onSubmit: submit }, /* @__PURE__ */ React.createElement("label", { htmlFor: "new-task" }, "\u041D\u043E\u0432\u0430\u044F \u0437\u0430\u0434\u0430\u0447\u0430"), /* @__PURE__ */ React.createElement(
      "input",
      {
        id: "new-task",
        ref: input,
        required: true,
        pattern: String.raw`.*\S.*`,
        title: "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0437\u0430\u0434\u0430\u0447\u0438",
        value: name,
        onChange: (e) => setName(e.target.value)
      }
    ), /* @__PURE__ */ React.createElement("button", { type: "submit" }, "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C"));
  }

  // webSFU/Lab7/src/components/FilterButton.jsx
  function FilterButton({ name, pressed, select }) {
    return /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        "aria-pressed": pressed,
        "aria-label": `\u0424\u0438\u043B\u044C\u0442\u0440 \u0437\u0430\u0434\u0430\u0447: ${name}`,
        onClick: () => select(name)
      },
      name
    );
  }

  // webSFU/Lab7/src/usePrevious.js
  function usePrevious(value) {
    const previous = React.useRef();
    React.useEffect(() => {
      previous.current = value;
    }, [value]);
    return previous.current;
  }

  // webSFU/Lab7/src/components/Todo.jsx
  function Todo({ task, editTask, toggleTask, deleteTask }) {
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
    if (editing) return /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("form", { onSubmit: save }, /* @__PURE__ */ React.createElement("label", { htmlFor: task.id }, "\u041D\u043E\u0432\u043E\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0437\u0430\u0434\u0430\u0447\u0438 \xAB", task.name, "\xBB"), /* @__PURE__ */ React.createElement(
      "input",
      {
        id: task.id,
        ref: field,
        value: draft,
        required: true,
        pattern: String.raw`.*\S.*`,
        onChange: (e) => setDraft(e.target.value)
      }
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        "aria-label": `\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435 \u0437\u0430\u0434\u0430\u0447\u0438 \xAB${task.name}\xBB`,
        onClick: () => setEditing(false)
      },
      "\u041E\u0442\u043C\u0435\u043D\u0430"
    ), /* @__PURE__ */ React.createElement("button", { type: "submit", "aria-label": `\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0437\u0430\u0434\u0430\u0447\u0438 \xAB${task.name}\xBB` }, "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C")));
    return /* @__PURE__ */ React.createElement("li", null, /* @__PURE__ */ React.createElement("label", { htmlFor: task.id }, /* @__PURE__ */ React.createElement("input", { id: task.id, type: "checkbox", checked: task.completed, onChange: () => toggleTask(task.id) }), " ", task.completed ? /* @__PURE__ */ React.createElement("s", null, task.name) : task.name), /* @__PURE__ */ React.createElement("button", { type: "button", ref: editButton, "aria-label": `\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u0437\u0430\u0434\u0430\u0447\u0443 \xAB${task.name}\xBB`, onClick: startEditing }, "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C"), /* @__PURE__ */ React.createElement("button", { type: "button", "aria-label": `\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0437\u0430\u0434\u0430\u0447\u0443 \xAB${task.name}\xBB`, onClick: () => deleteTask(task.id) }, "\u0423\u0434\u0430\u043B\u0438\u0442\u044C"));
  }

  // webSFU/Lab7/src/App.jsx
  var filters = {
    "\u0412\u0441\u0435": () => true,
    "\u0410\u043A\u0442\u0438\u0432\u043D\u044B\u0435": (task) => !task.completed,
    "\u0413\u043E\u0442\u043E\u0432\u044B\u0435": (task) => task.completed
  };
  function App({ tasks: initialTasks2 }) {
    const [tasks, setTasks] = React.useState(initialTasks2);
    const [filter, setFilter] = React.useState("\u0412\u0441\u0435");
    const visible = tasks.filter(filters[filter]);
    const heading = React.useRef(null);
    const previousCount = usePrevious(tasks.length);
    React.useEffect(() => {
      if (tasks.length < previousCount) heading.current.focus();
    }, [tasks.length, previousCount]);
    function addTask(name) {
      const task = { id: "todo-" + nanoid(), name, completed: false };
      setTasks((current) => [...current, task]);
    }
    function editTask(id, name) {
      setTasks((current) => current.map((task) => task.id === id ? { ...task, name } : task));
    }
    function toggleTask(id) {
      setTasks((current) => current.map((task) => task.id === id ? { ...task, completed: !task.completed } : task));
    }
    function deleteTask(id) {
      setTasks((current) => current.filter((task) => task.id !== id));
    }
    return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("h1", null, "\u0421\u043F\u0438\u0441\u043E\u043A \u0437\u0430\u0434\u0430\u0447"), /* @__PURE__ */ React.createElement(Form, { addTask }), /* @__PURE__ */ React.createElement("div", { role: "group", "aria-label": "\u0424\u0438\u043B\u044C\u0442\u0440 \u0437\u0430\u0434\u0430\u0447" }, Object.keys(filters).map((name) => /* @__PURE__ */ React.createElement(
      FilterButton,
      {
        key: name,
        name,
        pressed: filter === name,
        select: setFilter
      }
    ))), /* @__PURE__ */ React.createElement("h2", { id: "task-count", ref: heading, tabIndex: -1, "aria-live": "polite" }, "\u041F\u043E\u043A\u0430\u0437\u0430\u043D\u043E \u0437\u0430\u0434\u0430\u0447: ", visible.length), /* @__PURE__ */ React.createElement("ul", { role: "list", "aria-labelledby": "task-count" }, visible.map((task) => /* @__PURE__ */ React.createElement(
      Todo,
      {
        key: task.id,
        task,
        editTask,
        toggleTask,
        deleteTask
      }
    ))));
  }

  // webSFU/Lab7/src/main.jsx
  var initialTasks = [];
  ReactDOM.createRoot(document.getElementById("root")).render(/* @__PURE__ */ React.createElement(App, { tasks: initialTasks }));
})();
