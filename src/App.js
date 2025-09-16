import { Routes, Route } from 'react-router-dom';
import React, {useEffect, Suspense, lazy } from 'react';
import Counter from './pages/Counter';
import Login from './pages/login';
import Header from './pages/Header';
import { Navigate, Outlet, useLocation} from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchUser } from './store/userSlice';
import {  } from 'react-router-dom';
import './App.css';
import ErrorBoundary from './pages/ErrorBoundary';
import FallbackPage from './pages/FallbackPage';
import ThemeProvider from "./utils/ThemeProvider";

const TestComp = lazy(() => import('./pages/Test'));
const LazyDashboard = lazy(() => import('./pages/Dashboard'));
const LazyAddStudent = lazy(() => import('./pages/AddStudent'));
const LazyBuyBook = lazy(() => import('./pages/BuyBook'));
const LazyAllStudents = lazy(() => import('./pages/AllStudents'));

function App() {
  const ProtectedLayout = () => {
  const { userName, status } = useSelector((state) => state.user);
    if ((!user.loggedOut) && (status === "idle" || status === "loading" )) {
    // Don't redirect yet; wait for fetchUser to resolve
     return (
        <div className="spinner">loading...</div>
    );
  }

    console.log("ProtectedLayout userName: ", userName);
  //  return <Outlet />

   return userName ? <Outlet /> : <Navigate to="/login" />;   // for checking if user is logged in
  };

const dispatch = useDispatch(); 
const user = useSelector((state) => state.user);
// const userName = useSelector((state) => state.user.userName);

 useEffect(() => {
  console.log(user)
 }, [user]);

 const location = useLocation();
 useEffect(() => {
    const onLoginPage = location.pathname.toLocaleLowerCase() === "/login";

    if (!onLoginPage && !user.loggedOut && user.status === "idle") {
      dispatch(fetchUser());
    }
  }, [dispatch, location.pathname, user.loggedOut, user.status]);

  return (
  <>
    <ErrorBoundary>
      <Suspense fallback={<FallbackPage />}>
         <ThemeProvider>
              <Header userName={user && user.userName} />
         </ThemeProvider>
          <Routes>
            {/* Public routes */}
            <Route path="/login" element={<Login />} />

            {/* Protected routes */}
            <Route element={<ProtectedLayout />}>
              <Route path="/" element={<LazyDashboard />} />
              <Route path="/counter" element={<Counter />} />
              <Route path="/dashboard" element={<LazyDashboard />} />
              <Route path="/addStudent" element={<LazyAddStudent />} />
              <Route path='/BuyBook' element={<LazyBuyBook /> } />
               <Route path="/allStudents" element={<LazyAllStudents />} />
               <Route path="/Test" element={<TestComp />} />
            </Route>
          </Routes>  
        </Suspense>
      </ErrorBoundary> 
    </>
  );
}

export default App;
