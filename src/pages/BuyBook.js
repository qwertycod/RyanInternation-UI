import { useEffect, useState } from "react";
import { useDispatch, useSelector  } from 'react-redux';
import { fetchBookList, buyBook, resetStatus, buyBookStatus } from '../store/studentSlice';

const  BuyBook = () => {

const dispatch = useDispatch();

const { students, allBooks, status, error, message, bookBuyUpdateId } = useSelector(state => state.student);

  const [search, setSearch] = useState('');
  const [selectedBook, setSelectedBook] = useState(null);

  const filteredBooks = (allBooks && allBooks.length > 0) ? allBooks.filter(book =>
    book.title && book.title.toLowerCase().includes(search)
  ) : [];

  const buySelectedBook = async () => {
    if(selectedBook && selectedBook.bookId && students && students[0] && students[0].studentId) {
       const studentId = students[0].studentId;
       const result = await dispatch(buyBook({ bookId: selectedBook.bookId, studentId , dispatch}));

       setTimeout(async () => {
         dispatch(buyBookStatus({ bookId: selectedBook.bookId, studentId, updateId: result.payload.updateId }));
       }, 9000);
    }
  }

const handleSelect = (book) => {
    setSelectedBook(book);
    setSearch(book.title.toLowerCase());
  };

useEffect(() => {
 var books = dispatch(fetchBookList(dispatch)).unwrap();
    console.log("Fetch books success", books);
}, [dispatch]); 

useEffect(() =>{
  dispatch(resetStatus())
}, [])
return (
  <>
    <h1>Buy Book</h1>
    <div style={{ width: '250px', margin: '20px auto', position: 'relative' }}>
      <input
        type="text"
        value={search}
        placeholder="Select a book..."
        onChange={(e) => setSearch(e.target.value.toLowerCase())}
        style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
      />
    {search && (
        <ul
          style={{
            listStyle: 'none',
            margin: 0,
            padding: 0,
            border: '1px solid #ccc',
            borderTop: 'none',
            maxHeight: '150px',
            overflowY: 'auto',
            position: 'absolute',
            width: '100%',
            backgroundColor: '#fff',
            zIndex: 1000,
          }}
        >
          {filteredBooks.map(book => (
            <li
              key={book.bookId}
              onClick={() => handleSelect(book)}
              style={{
                padding: '8px',
                cursor: 'pointer',
                borderBottom: '1px solid #eee',
              }}
            >
              {book.title}
            </li>
          ))}
          {filteredBooks.length === 0 && (
            <li style={{ padding: '8px' }}>No results found</li>
          )}
          
        </ul>
      )}
        {selectedBook && (
        <div style={{ marginTop: '100px' }}>
          <div><strong>Selected:</strong></div>
          <div>{selectedBook.title}</div>
        </div>
      )}

      <button type="button" onClick={() => buySelectedBook(selectedBook)} style={{ marginTop: '10px', padding: '8px', width: '100%' }}>
        Buy Book
      </button>

      {status === "loading" && <p>Processing ...</p>}
      {status === "succeeded" && <p style={{color: 'green'}}>{message} </p>}
      {status === "error" && <p style={{ color: "red" }}>{error}</p>}
</div>

</>
)}
export default BuyBook;