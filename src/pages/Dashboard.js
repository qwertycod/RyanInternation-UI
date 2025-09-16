import React, { useEffect, useMemo } from 'react';
import StudentPage from './StudentPage';
import useCounter from "../customHook/useCounter";
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector  } from 'react-redux';
import { fetchStudentById, fetchBookList } from '../store/studentSlice';


const Dashboard = () => {
const navigate = useNavigate();
const [testData, setTestData] = React.useState('');
const { count, increment, decrement, reset } = useCounter();
 
const dispatch = useDispatch();

const user = useSelector((state) => state.user);
const { students, allBooks, status, error } = useSelector(state => state.student);

useEffect(() => {
const result = dispatch(fetchStudentById(user.studentId)).unwrap();
console.log("Fetch students success", result);

}, [dispatch]);


const memoizedStudent = useMemo(() => students[0], [students]); // Memoizing the first student profile to avoid unnecessary re-renders
// const { data, loading1 } = useFetch("https://jsonplaceholder.typicode.com/posts");  // for testing custom hook(useFetch)
//  if (loading1) return <p>Loading from customHook!</p>;

    return (
        <div style={{ padding: '2rem' }}>
             {status === "loading" && <p>Logging in...</p>}
             {status === "failed" && <p style={{ color: "red" }}>{error}</p>}

            <h1>Dashboard</h1>
            <p>Welcome to your dashboard!</p>
            {/* <input type='text' value= {testData} onChange={(e) => setTestData(e.target.value)} /> */}

            {/* <div>
               <p>Count: {count}</p>
              <button onClick={increment}>+</button>
              <button onClick={decrement}>−</button>
              <button onClick={reset}>Reset</button>
            </div> */}
            <button onClick={() => navigate("/AddStudent")}>Add Student</button>

            {memoizedStudent && <StudentPage initialData={memoizedStudent} /> }
           
        </div>
    );
};

export default Dashboard;