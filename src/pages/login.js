import React, { useState, useRef, useLayoutEffect } from 'react';
import { useDispatch, useSelector  } from 'react-redux';
import { loginUser, fetchUser, antiforgerToken, refreshTokenCall } from "../store/userSlice";
import { useNavigate } from 'react-router-dom';

const Login =  () => {
    const dispatch = useDispatch();
    const { user, status, error } = useSelector(state => state.user);
    const navigate = useNavigate();

    const [userName, setUserName] = useState("string");
    const [password, setPassword] = useState("String@123");

    const handleSubmit = async (e) => {  
        e.preventDefault();
        try {
            const result = await dispatch(loginUser({ userName, password })).unwrap();
            console.log("Login success", result);
            
            const antiforgerTokenResult = await dispatch(antiforgerToken()).unwrap();
            console.log("Antiforgery token result", antiforgerTokenResult);

            var fetchUserRes =  await dispatch(fetchUser()); // 🔁 populate user in Redux
            console.log("Fetch user result", fetchUserRes);
            
            // Redirect to the homepage or dashboard after successful login
            navigate("/"); // Redirect to homepage or dashboard

           
        } catch (err) {
            console.error("Login failed", err);
        }

        // TODO: Add authentication logic here
         
    };

    const ref = useRef();   // use of useRef to get the width of the form element
    // useLayoutEffect is used to measure the width of the form element 

    useLayoutEffect(() => {
    const width = ref.current.offsetWidth;
    console.log('Width:', width);
    }, []);


    return (
            <form ref={ref} onSubmit={handleSubmit} style={{ maxWidth: 300, margin: "auto", marginTop: "100px" }}>
                <h2>Login</h2>
                <input
                    type="userName"
                    placeholder="userName"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    required
                    style={{ display: "block", marginBottom: 10, width: "100%" }}
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    style={{ display: "block", marginBottom: 10, width: "100%" }}
                />
                <button type="submit">Login</button>
                {status === "loading" && <p>Logging in...</p>}
                {status === "failed" && <p style={{ color: "red" }}>{error}</p>}
           </form>
       
    );
};

export default Login;