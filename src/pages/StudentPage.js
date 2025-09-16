import React, { useEffect, useState } from "react";
import { useDispatch, useSelector  } from 'react-redux';
import { updateStudents } from '../store/studentSlice';
import { refreshTokenCall } from '../store/userSlice';

const StudentDetails = (props) => {
  const [isEditMode, setIsEditMode] = useState(false);
  const [student, setStudent] = useState(props.initialData);
  const [crash, setCrash] = useState(false);
  const dispatch = useDispatch();
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setStudent((prev) => ({ ...prev, [name]: value }));
//   };
// useEffect(()=>{
//      setTimeout(async () => {
//                  const result1 = await dispatch(refreshTokenCall());
//             }, 2000);
// },[dispatch])


const { students, status, error, code } = useSelector(state => state.student);

  const handleChange = (e) =>{
    const {name, value } = e.target;
    setStudent((prev) => ({...prev, [name]: value}));
  }
 
  const toggleEditMode = () => {
    setIsEditMode((previousState) => !previousState );
  }

  const handleSave = async () => {
    console.log("Saved student:", student);
     const resultAction = await dispatch(updateStudents(student));

     if(updateStudents.fulfilled.match(resultAction)) {
        console.log("Student updated successfully:", resultAction.payload);
        setStudent(resultAction.meta.arg);
        var updatedStudent = students.filter(s => s.studentId === student.studentId);
        console.log("Updated students:", updatedStudent);
     }
     else if (updateStudents.rejected.match(resultAction)){
            console.error(`Failed to update student: ${resultAction.payload.message} ; code: ${code}`);
     }
     else{
         console.error(`Failed to update student: ${resultAction.error.message}`);
     }
    // if (result) {
    //     console.log("Student updated successfully:", result);
    //     var updatedStudents = students.filter((s) => {
    //         s.studentId === student.studentId;
    //     });
    //     console.log("Updated students:", updatedStudents);
    //   setStudent(updatedStudents);
    // }

    setIsEditMode(false);
  };

  const testMethod = () => {
    setCrash(true);
  }

 if (crash) throw new Error("Crashed!");
  return (
    <div>
        <input type='button' onClick={() =>  testMethod()} value={'Crash!'}/>
        <br />
      <h2>Student Details</h2>
      <table>
        <tbody>
          <tr>
            <td><strong>Student ID:</strong></td>
            <td>
              {isEditMode ? (
                <input name="studentId" value={student.studentId} onChange={handleChange} />
              ) : (
                student.studentId
              )}
            </td>
          </tr>
          <tr>
            <td><strong>Name:</strong></td>
            <td>
              {isEditMode ? (
                <input name="name" value={student.name} onChange={handleChange} />
              ) : (
                student.name
              )}
            </td>
          </tr>
          <tr>
            <td><strong>Photo:</strong></td>
            <td>
                <img src={student.photoUrl} alt={student.name} />
            </td>
          </tr>
          <tr>
            <td><strong>Age:</strong></td>
            <td>
              {isEditMode ? (
                <input name="age" type='number' value={student.age} onChange={handleChange} />
              ) : (
                student.age
              )}
            </td>
          </tr>
          <tr>
            <td><strong>Gender:</strong></td>
            <td>
              {isEditMode ? (
                <input name="gender" value={student.gender} onChange={handleChange} />
              ) : (
                student.gender
              )}
            </td>
          </tr>
          <tr>
            <td><strong>Course:</strong></td>
            <td>
              {isEditMode ? (
                <input name="course" value={student.course} onChange={handleChange} />
              ) : (
                student.course
              )}
            </td>
          </tr>
          <tr>
            <td><strong>Year:</strong></td>
            <td>
              {isEditMode ? (
                <input name="year" type='number' value={student.year} onChange={handleChange} />
              ) : (
                student.year
              )}
            </td>
          </tr>
          <tr>
            <td><strong>GPA:</strong></td>
            <td>
              {isEditMode ? (
                <input name="gpa" type='decimal' value={student.gpa} onChange={handleChange} />
              ) : (
                student.gpa
              )}
            </td>
          </tr>
        </tbody>
      </table>

      <div style={{ marginTop: "10px" }}>
        {isEditMode ? (
          <>
            <button onClick={handleSave}>Save</button>{" "}
            <button onClick={toggleEditMode}>Cancel</button>
          </>
        ) : (
          <button onClick={toggleEditMode}>Edit</button>
        )}
      </div>
      <div>
        {status && status !== "succeeded" && <p>Status: {status}</p>}
        {error && <p style={{ color: "red" }}>Error: {error}</p>}
       {code && code !== 0 && <p style={{ color: "blue" }}>Error code: {code}</p>}
      </div>
    </div>
  );
};

export default StudentDetails;
