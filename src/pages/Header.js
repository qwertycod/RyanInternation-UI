import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { logoutUser } from '../store/userSlice';
import { useNavigate } from 'react-router-dom';
import ThemeContext from "../utils/ThemeContext";
import { useContext } from 'react';
import { persistor } from '../store/store';

const Header = ({ userName }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await dispatch(logoutUser()).unwrap();
      persistor.purge();
      navigate("/login");
    } catch (err) {
      console.error("Logout error", err);
    }
  };

  const { theme, toggleTheme } = useContext(ThemeContext);

  const styles = {
      padding: "20px",
      backgroundColor: theme === "light" ? "#eee" : "#333",
      color: theme === "light" ? "#000" : "#fff",
    };

    return (
       <div style={styles}>
        
          <header style={{ padding: '1rem',  display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h1>Homework App</h1>
              <div>
                  {userName ? (
                      <span>Welcome, {userName}!</span>
                  ) : (
                      <span style={{float:'right'}}>Please log in</span>
                  )}
              </div>
              <nav style={{ padding: '10px', background: '#f0f0f0' }}>
                <Link to="/dashboard" style={{ marginRight: '10px' }}>Dashboard</Link>
                <Link to="/counter" style={{ marginRight: '10px' }}>Counter</Link>
                { !userName && <Link to="/Login" style={{marginRight: '10px'}}>Login</Link> }
                { userName &&   <button onClick={() => handleLogout()}>Logout</button> }  
                { userName && <Link to="/BuyBook" style={{marginRight: '10px'}}>Buy Book</Link>  }  
                { userName && <Link to="/allStudents" style={{marginRight: '10px'}}>All Students</Link>  }  
            </nav>
            <p>Current Theme: {theme}</p>
             <button onClick={toggleTheme}>Toggle Theme</button>
          </header>   
        </div>
    );
};

export default Header;