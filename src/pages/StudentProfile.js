import React , {useState} from 'react';

const StudentProfile = React.memo(({ student }) => {
  const [crash, setCrash] = useState(false);
  if (!student) return <div>No student data available</div>;

   console.log('StudentProfile rendered');
  if (crash) throw new Error("Crashed!");
  
  const {
    studentId,
    name,
    age,
    gender,
    course,
    year,
    gpa,
  } = student || {};

  console.log(studentId);

  const testMethod = () => {
    setCrash(true);
  }

  return (
    <div style={styles.card}>
      <h2>Student Profile</h2>
      <input type='button' onClick={() =>  testMethod()} value={'Crash!'}/>
      <table style={styles.table}>
        <tbody>
          <tr><td><strong>Student ID:</strong></td><td>{studentId}</td></tr>
          <tr><td><strong>Name:</strong></td><td>{name}</td></tr>
          <tr><td><strong>Age:</strong></td><td>{age}</td></tr>
          <tr><td><strong>Gender:</strong></td><td>{gender}</td></tr>
          <tr><td><strong>Course:</strong></td><td>{course}</td></tr>
          <tr><td><strong>Year:</strong></td><td>{year}</td></tr>
          <tr><td><strong>GPA:</strong></td><td>{gpa}</td></tr>
        </tbody>
      </table>
    </div>
  );
})

const styles = {
  card: {
    maxWidth: "500px",
    margin: "2rem auto",
    padding: "1.5rem",
    border: "1px solid #ccc",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    backgroundColor: "#f9f9f9",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: "16px",
  },
};

export default StudentProfile;