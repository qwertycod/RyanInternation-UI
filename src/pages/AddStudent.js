import React from 'react';
import { useForm } from 'react-hook-form';
import { useSelector, useDispatch } from 'react-redux';
import { addStudents } from '../store/studentSlice';

const AddStudent = ({ onSubmit }) => {
  const dispatch = useDispatch();
  const { students, status, error } = useSelector(state => state.student);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm();

// remaining works
// show image of student on load
// make SA url visible

  const submitForm = (data) => {
       const formData = new FormData();
      // formData.append("studentId", data.studentId);
      formData.append("name", data.name);
      formData.append("age", data.age);
      formData.append("gender", data.gender);
      formData.append("course", data.course);
      formData.append("year", data.year);
      formData.append("gpa", data.gpa);

  // Handle file (Image)
      if (data.Image && data.Image[0]) {
        formData.append("Image", data.Image[0]); // Only first file
      }

    dispatch(addStudents(formData)); // Assuming addStudent is an action creator imported from your store
    reset();
  };


  return (
    <form onSubmit={handleSubmit(submitForm)}>
      <table>
        <tbody>
          <tr>
            <td><strong>Student ID:</strong></td>
            {/* <td>
              <input type="number"  {...register('studentId', { required: true })}  />
              {errors.studentId && <span style={{ color: 'red' }}>Required</span>}
            </td> */}
          </tr>
          <tr>
            <td><strong>Name:</strong></td>
            <td>
              <input {...register('name', { required: true })}  />
              {errors.name && <span style={{ color: 'red' }}>Required</span>}
            </td>
          </tr>
          <tr>
            <td><strong>Age:</strong></td>
            <td>
              <input type="number" {...register('age', { required: true, min: 1 })} value={22} />
              {errors.age && <span style={{ color: 'red' }}>Valid age required</span>}
            </td>
          </tr>
          <tr>
            <td><strong>Gender:</strong></td>
            <td>
              <select {...register('gender', { required: true })} value={'Male'}>
                <option value="">Select</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
              {errors.gender && <span style={{ color: 'red' }}>Required</span>}
            </td>
          </tr>
          <tr>
            <td><strong>Course:</strong></td>
            <td>
              <input {...register('course', { required: true })} value={"Computer Science"}/>
              {errors.course && <span style={{ color: 'red' }}>Required</span>}
            </td>
          </tr>
          <tr>
            <td><strong>Year:</strong></td>
            <td>
              <input type="number"  {...register('year', { required: true })} value={2021}/>
              {errors.year && <span style={{ color: 'red' }}>Required</span>}
            </td>
          </tr>
          <tr>
            <td><strong>GPA:</strong></td>
            <td>
              <input type="number" step="0.01" {...register('gpa', { required: true, min: 0, max: 4 })} value={4} />
              {errors.gpa && <span style={{ color: 'red' }}>0–4 range</span>}
            </td>
          </tr>
           <tr>
            <td><strong>Profile Picture:</strong></td>
            <td>
              <label>Image:</label>
              <input type="file" {...register("Image", { required: true })} />
              {errors.Image && <span style={{ color: "red" }}>Required</span>}
            </td>
          </tr>
          <tr>
            <td colSpan="2" style={{ textAlign: 'center' }}>
              <button type="submit">Add Student</button>
            </td>
          </tr>
        </tbody>
      </table>
      {status === "added" && <p>Student added successfully!</p>}
      {status === "loading" && <p>Adding student...</p>}
      {status === "failed" && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
};

export default AddStudent;