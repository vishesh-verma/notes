import { createContext, useState, useEffect } from 'react';
import axios from 'axios';
import { GET_NOTES_URI, POST_NOTES_URI } from '../api/api';
export const NoteContext = createContext();

export const Provider = ({ children }) => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(GET_NOTES_URI)
      .then(response => {
        console.log(response.data);
        setNotes(response.data);
      })
      .catch(error => console.log(error, 'error occure'))
      .finally(() => setLoading(false));
  }, []);

  const updateNotes = (data, updatedFields) => {
    console.log(data, updatedFields);
    setLoading(true);
    if (!data) {
      const formData = new FormData();
      formData.append('title', updatedFields.title);
      formData.append('description', updatedFields.description);
      formData.append('photo', {
        uri: updatedFields.photo,
        type: 'image/jpeg',
        name: 'photo.jpg',
      });

      axios
        .post(POST_NOTES_URI, formData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        })
        .then(response => {
          console.log(response.data);
          // setNotes(response.data);
          notes.push(response.data);
        })
        .catch(error => console.log(error))
        .finally(() => setLoading(false));
    } else {
      setNotes(prev => {
        return prev.map(note => {
          return note.id === data.id ? { ...note, ...updatedFields } : note;
        });
      });
    }
  };

  return (
    <NoteContext.Provider value={{ notes, updateNotes }}>
      {children}
    </NoteContext.Provider>
  );
};
