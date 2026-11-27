export default function FilterButton({ name, pressed, select }) {
  return <button type="button" aria-pressed={pressed} aria-label={`Фильтр задач: ${name}`}
    onClick={() => select(name)}>{name}</button>;
}
