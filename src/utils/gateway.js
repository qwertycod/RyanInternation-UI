import { getCookie } from '../utils/helper'; // Adjust the import path as necessary
import { useDispatch, useSelector } from 'react-redux';
import {logoutUser} from '../store/userSlice';
let baseUrl = 'https://localhost:7195/api' // local using VS
// baseUrl = 'http://localhost:8080/api'   // docker
//baseUrl = 'https://homework-app-r-del-10082025-axemdcdjfeehbhad.eastus2-01.azurewebsites.net/api' // azure

   export const makeGetCall = async (url) => {
       try{
        const response = await fetch(`${baseUrl}/${url}`, {
            method: "GET",
            credentials: "include", // Ensures cookies (like refresh tokens) are sent
            headers: {
            "Content-Type": "application/json",
            'X-XSRF-TOKEN': getCookie("XSRF-TOKEN"), // If needed for CSRF
            },
        });

        return response;
    }
    catch(e){
        console.log(e); 
         throw e; 
    }
};

   export const makePostCall = async (url, body) => {
       try{
        const response = await fetch(`${baseUrl}/${url}`, {
            method: "POST",
            credentials: "include", // Ensures cookies (like refresh tokens) are sent
            headers: {
            "Content-Type": "application/json",
            'X-XSRF-TOKEN': getCookie("XSRF-TOKEN"), // If needed for CSRF
            },
            body : JSON.stringify(body)
        });

        return response;
    }
    catch(e){
        console.log(e); 
         throw e; 
    }
};

   export const makePutCall = async (url, body) => {
       try{
        const response = await fetch(`${baseUrl}/${url}`, {
            method: "PUT",
            credentials: "include", // Ensures cookies (like refresh tokens) are sent
            headers: {
            "Content-Type": "application/json",
            'X-XSRF-TOKEN': getCookie("XSRF-TOKEN"), // If needed for CSRF
            },
            body : JSON.stringify(body)
        });

        return response;
    }
    catch(e){
        console.log(e); 
         throw e; 
    }
};

   export const makeDeleteCall = async (url) => {
       try{
        const response = await fetch(`${baseUrl}/${url}`, {
            method: "Delete",
            credentials: "include", // Ensures cookies (like refresh tokens) are sent
            headers: {
            "Content-Type": "application/json",
            'X-XSRF-TOKEN': getCookie("XSRF-TOKEN"), // If needed for CSRF
            },
        });

        return response;
    }
    catch(e){
        console.log(e); 
         throw e; 
    }
};


// authFetch.js
 
async function refreshToken() {
  const response = await fetch(`${baseUrl}/auth/refresh`, {
    method: 'POST',
    credentials: 'include', // ensures cookies are sent and received
  });

  if (!response.ok) throw new Error('Refresh failed');

  var data = await response.json();
  return data;
}

 
let isRefreshing = false;
let refreshSubscribers = [];

function subscribeTokenRefresh(cb) {
  refreshSubscribers.push(cb);
}

function onRefreshed() {
  // ✅ Delay to ensure subscribers have registered
  setTimeout(() => {
    refreshSubscribers.forEach(cb => cb());
    refreshSubscribers = [];
  }, 0);
}

export async function authFetch(input, init = {}, dispatch) {
  init.method = init.method || 'GET';
  init.credentials = 'include'; // 👈 required for cookies
  init.headers = {
    'Content-Type': 'application/json',
    'X-XSRF-TOKEN': getCookie('XSRF-TOKEN'), // optional, only if you implement CSRF protection
    ...(init.headers || {})
  };

   let response = await fetch(`${baseUrl}/${input}`, init);

  if (response.status === 401 && !init._retry) {
    if (!isRefreshing) {
      isRefreshing = true;
      try {
       const res =  await refreshToken(); // ✅ server refreshes cookies
       if(res){
        onRefreshed();
       }
       else{
        LogoutUserNow(dispatch)
       }
      } catch (e) {
        isRefreshing = false;
        LogoutUserNow(dispatch)
        throw e;
      }
      isRefreshing = false;
    }

    return new Promise(resolve => {
      subscribeTokenRefresh(async () => {
        init._retry = true;
        const retryResponse = await fetch(`${baseUrl}/${input}`, init);
        resolve(retryResponse);
      });
    });
  }

  return response;
} 

//  export async function authFetch(input, init = {}) {
//   let response = await fetch(`${baseUrl}/${input}`, {
//         method: 'GET',
//         credentials: 'include',
//         headers: {
//             'Content-Type': 'application/json',
//             'X-XSRF-TOKEN': getCookie("XSRF-TOKEN"),
//             ...(init).headers // Preserve other headers
//         },
//         ...init
//     });

//   if (response.status === 401 && !init._retry) {
//     if (!isRefreshing) {
//       isRefreshing = true;
//       try {
//         const newToken = await refreshToken();
//         onRefreshed(newToken);
//       } catch (e) {
//         isRefreshing = false;
//         throw e; // or redirect to login
//       }
//       isRefreshing = false;
//     }

//     return new Promise(resolve => {
//       subscribeTokenRefresh(async newToken => {
//         init.headers['Authorization'] = `Bearer ${newToken}`;
//         init._retry = true;
//         const retryResponse = await fetch(input, init);
//         resolve(retryResponse);
//       });
//     });
//   }

//   return response;
// }
async function LogoutUserNow(dispatch){
  try{
   // const dispatch  = useDispatch();
          await dispatch(logoutUser()).unwrap();
    
  }
  catch(e){
    console.log(`error in LogoutUser : ${e.message}`);
  }

}

