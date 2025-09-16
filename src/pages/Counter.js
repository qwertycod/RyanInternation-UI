// Counter.tsx
import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement } from '../store/counterSlice';
import useCustomHook from './customHook';
const Counter = () => {
   const { count, increment, decrement, reset, name, setName } = useCustomHook();
  //  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div  style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>{count}</h1>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
    </div>
  );
};

export default Counter;
