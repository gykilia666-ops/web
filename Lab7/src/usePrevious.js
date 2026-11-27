export default function usePrevious(value) {
  const previous = React.useRef();
  React.useEffect(() => { previous.current = value; }, [value]);
  return previous.current;
}
