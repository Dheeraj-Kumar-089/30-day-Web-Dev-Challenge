import { useState, useEffect } from 'react';
import axios from "axios";

function App() {

  const [notes, setNotes] = useState([]);

  console.log("hello Integration");

  function fetchNotes() {
    axios.get("http://localhost:8000/api/notes").then((res) => {
      setNotes(res.data.notes);
    });
  }

  useEffect(() => {
    fetchNotes();
  }, []);


  function handleSubmit(e) {
     e.preventDefault();
    // console.log(e.target);  // it gives the form html tag , i.e. , <form> .... </form>
    // console.log(e.target.elements); // it will contain all the input elements as index no.s and also as the label name

    const { title, description } = e.target.elements; // accessing the input of form with their label name

  //  console.log(title.value, description.value);

    axios.post("http://localhost:8000/api/notes", {
      title: title.value,
      description: description.value
    })
      .then(res => {
        console.log(res.data);

        fetchNotes();

      });

  }

  function handleDeleteNote(noteId) {
    axios.delete("http://localhost:8000/api/notes/" + noteId)
      .then(res => {
        console.log(res.data);
        fetchNotes();
      });
  }


  return (
    <>

      <form className='note-create-form' onSubmit={handleSubmit}  >
        <input name='title' type="text" placeholder='Enter title' />
        <input name='description' type="text" placeholder='Enter description' />
        <button>Create note</button>
      </form>

      <div className="notes">
        {
          notes.map(note => {
            return <div className="note">
              <h1>{note.title}</h1>
              <p>{note.description}</p>
              <button onClick={() => { handleDeleteNote(note._id); }} >delete</button>
            </div>;
          })
        }
      </div>
    </>
  );
}

export default App;
