import { useState, useEffect } from "react";
const NoteForm = ({onSubmit, initialDate}) => {
  const [note, setNotes]= useState(initialDate);


  useEffect(()=>{
    setNotes(initialDate);

  },[initialDate]);

  const handleChange = (e)=>{
    setNotes({ 
      ...note,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e)=>{
    e.preventDefault();
    onSubmit(note);
  }

  return <form onSubmit={handleSubmit} className="bg-base-300 w-full max-w-md mx-auto mt-16 p-8 rounded-lg shadow-md">
    <input className="block w-full mb-8 input lg:input-lg focus:outline-0 focus:ring-0 focus:outline-amber-300 border-0" 
    placeholder="Titulo" 
    type="text" 
    id="title" 
    name="title" 
    value={note.title}
    onChange={handleChange}
    required/>
    <textarea 
    className="block w-full mb-8 textarea lg:textarea-lg focus:outline-0 focus:ring-0 focus:outline-amber-300 border-0" 
    placeholder="Descripción" 
    id="description" 
    name="description" 
    value={note.description}
    onChange={handleChange}
    required></textarea>
    <button  className="btn btn-soft btn-primary">Guardar</button>
  </form>;
};

export default NoteForm
