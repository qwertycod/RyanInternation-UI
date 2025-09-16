import {useState} from 'react';
const useCustomHook = () => {
    const [count, setCount] = useState(0);
    const [name, setName] = useState("");

    const increment = () => setCount(count + 1);
    const decrement = () => setCount(count - 1);
    const reset = () => setCount(0);

    return { count, increment, decrement, reset, name, setName };
}

export default useCustomHook;