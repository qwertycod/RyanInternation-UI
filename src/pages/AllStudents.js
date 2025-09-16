import React, { useState, useEffect } from 'react';
import { List } from 'react-virtualized';

const AllStudents = () => {

    const [students, setStudents] = useState([]);


  useEffect(() => {
    var fetchData = async () => {
      try {
         var call = await fetch('https://dummyjson.com/users')
         var data = await call.json();
        setStudents(data.users);
         console.log(data);
      } catch (err) {
        console.error("Failed to fetch students:", err);
      }
    }
    fetchData();
  }, []);

 
  const rowRenderer = ({ index, key }) => (
    <div key={key} style={{ padding: '5px', borderBottom: '1px solid #eee' }}>
      Row #{index}
    </div>
  );

 var rows = () => students.map((s, index) =>
   rowRenderer({ index, key: `row-${index}` })
 );

  return (
    <div>
      <h2>All Students</h2>
      <List
        width={300}
        height={300}
        rowCount={students.length}
        rowHeight={30}
        rowRenderer={rows}
  />
    </div>
  );
}

export default AllStudents;