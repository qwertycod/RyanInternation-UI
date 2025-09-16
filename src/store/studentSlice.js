import {createSlice, createAsyncThunk, isRejectedWithValue } from '@reduxjs/toolkit';
import { getCookie } from '../utils/helper'; // Adjust the import path as necessary
import {makeGetCall, makePostCall, authFetch } from '../utils/gateway';

let baseUrl = process.env.REACT_APP_API_BASE_URL;
baseUrl = 'https://localhost:7195/api'  // local
//baseUrl = 'http://localhost:8080/api'   // docker
//baseUrl = 'https://homework-app-r-del-10082025-axemdcdjfeehbhad.eastus2-01.azurewebsites.net/api' // azure


// store/studentSlice.js
export const fetchStudentById = createAsyncThunk("student/fetchStudentById", async (studentId) => {
  if(studentId)
  try{
  const response = await authFetch(`Students/GetStudentByID/${studentId}`);

  if (response.status === 401) {
    throw new Error("Unauthorized");
  }

  if (!response.ok) {
    throw new Error("Failed to fetch students");
  }

  if(response.ok){
    const data = await response.json(); // should include { username }
    return data;
  }
  else{
    return 'error';
  }
  
} catch (error) {
  console.error("Fetch error:", error.message || error); // ✅ Show readable error
  return 'error';
}
});

// store/studentSlice.js
export const addStudents = createAsyncThunk("student/addStudents", async (student) => {
  // const response = await fetch(`${baseUrl}/students`, {
  //   method: "POST",
  //   credentials: "include",
  //   headers: {
  //     'X-XSRF-TOKEN': getCookie("XSRF-TOKEN"), 
  //   },
  //   body: student // JSON.stringify(student) // Replace with actual student data
  // });

  const response = await makePostCall(`Students`, student);


  if (response.status === 401) {
    throw new Error("Unauthorized");
  }

  if (!response.ok) {
    throw new Error("Failed to add students");
  }

  return true;
});


// store/studentSlice.js
export const updateStudents = createAsyncThunk("student/updateStudents", async (student,  { rejectWithValue }) => {
  const response = await fetch(`${baseUrl}/students`, {
    method: "PUT",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      'X-XSRF-TOKEN': getCookie("XSRF-TOKEN"), 
    },
    body: JSON.stringify(student) // Replace with actual student data
  });

  if (response.status === 401) {
    throw new Error("Unauthorized");
  }

  if (response.status === 409) {    // Return custom error payload
      return rejectWithValue({
          message: "Conflict - Record was modified",
          code: 409
        });
    }

  if (!response.ok) {
    throw new Error("Failed to update Students");
  }
  return true;
});


// Get all books
export const fetchBookList = createAsyncThunk("student/fetchBooks", async (dispatch) => {
  try {
      const response = await authFetch('students/GetBooks', {}, dispatch);  // test
    //  const response = await makeGetCall('auth/refresh');


    if (response.status === 401) {
      throw new Error("Unauthorized");
    }

    if (!response.ok) {
      throw new Error("Failed to fetch books");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Fetch error:", error.message || error);
    return 'error';
  }
});
 
// Call to buy the selected book
export const buyBook = createAsyncThunk("student/buyBook", async ({bookId, studentId, dispatch}, thunkAPI) => {
  const response = await fetch(`${baseUrl}/students/BuyBook/${bookId}/${studentId}`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      'X-XSRF-TOKEN': getCookie("XSRF-TOKEN"),
    },
  });

  if (response.status === 401) {
    throw new Error("Unauthorized");
  }

  if (!response.ok) {
    throw new Error("Failed to buy book");
  }

  const data = await response.json();
  return data;
});

// Call to buy the selected book
export const buyBookStatus = createAsyncThunk("student/buyBookStatus", async ({bookId, studentId, updateId}, thunkAPI) => {
  const response = await fetch(`${baseUrl}/inventory/BookPurchaseStatus?bookId=${bookId}&studentId=${studentId}&updateId=${updateId}`, {
    method: "GET",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      'X-XSRF-TOKEN': getCookie("XSRF-TOKEN"),
    },
  });

  if (response.status === 401) {
    throw new Error("Unauthorized");
  }

  if (!response.ok) {
    throw new Error("Failed to buy book");
  }

  const data = await response.json();
  return data;
});

const studentSlice = createSlice({
  name: "student",
  initialState: {
    students: [],
    allBooks: [],
    booksBought: [],
    bookBuyUpdateId: null,
    message: '',
    status: "idle", // idle | loading | succeeded | failed
    error: null,
   code: 0
  },
  reducers: {
    resetStatus: (state) => {
      state.status = 'idle'; 
      state.message = ''; 
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchStudentById.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchStudentById.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.students = [action.payload]; // Assuming action.payload is an array of students
        state.error = '';
      })
      .addCase(fetchStudentById.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })
      .addCase(addStudents.pending, (state) => {
        state.status = "loading";
      })
      .addCase(addStudents.fulfilled, (state, action) => {
        state.status = "added";
        state.students.push(action.payload);
      })
      .addCase(addStudents.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })
      .addCase(updateStudents.pending, (state) => {
        state.status = "loading";
      })
      .addCase(updateStudents.fulfilled, (state, action) => {
        state.status = "updated";
        const index = state.students.findIndex((s) => s.studentId === action.payload.studentId);
        if (index !== -1) {
          state.students[index] = action.payload;
        }
      })
      .addCase(updateStudents.rejected, (state, action) => {
        console.log("REJECTED PAYLOAD:", action.payload);
        state.status = "failed";
        if (action.payload) {
          state.error = action.payload.message;
          state.code = action.payload.code;
        } else {
          state.error = action.error.message;
          state.code = "UNKNOWN";
          }
      })
      .addCase(fetchBookList.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchBookList.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.allBooks = action.payload.$values;
      })
      .addCase(fetchBookList.rejected, (state, action) => {
        state.status = "failed to fetch books list";
        state.error = action.error.message;
        state.allBooks = [];
      })
      .addCase(buyBook.pending, (state) => {
        state.status = "loading";
      })
      .addCase(buyBook.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.booksBought.push(action.payload); // Assuming action.payload contains the purchased book details
        // Assuming action.payload contains the updated book list or confirmation
        // You can update the state accordingly
        state.message = 'Book purchase started...'
        state.bookBuyUpdateId = action.payload.updateId
        console.log("Book purchase started:", action.payload);
      })
      .addCase(buyBook.rejected, (state, action) => {
        state.status = "error";
        state.error = action.error.message;
        state.bookBuyUpdateId = null;
        console.log(state.status, state.error);
      })
      .addCase(buyBookStatus.pending, (state) => {
        state.status = "loading";
      })
      .addCase(buyBookStatus.fulfilled, (state, action) => {
        state.status = "succeeded";
     //   state.booksBought.push(action.payload);
     if(action.payload){
        state.message = 'Buy book completed successfully'
        console.log("Book purchased successfully:", action.payload);
     }
      else{
        state.message = 'Buy book failed'
      }
      })
      .addCase(buyBookStatus.rejected, (state, action) => {
        state.status = "error";
        state.error = action.error.message;
        console.log(state.status, state.error);
      });
    }
});

export const { resetStatus } = studentSlice.actions;
export default studentSlice.reducer;
