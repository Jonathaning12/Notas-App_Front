import NoteForm from "../components/NoteForm";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router";
const CreateNotePage = () => {
    const navigate = useNavigate();
    const handleCreate= async(note)=>{
        try {
            await axios.post(`${import.meta.env.VITE_API_URL}/api/notas`, note)
            .then(res=>{
              if(res.status != 201){
                throw new Error("Error creating note");
              }

              toast.success("Note created successfully", {
                position: "bottom-center",
                autoClose: 3000,
                theme: "colored"
              });

              navigate("/");

            })
        } catch (error) {
            console.error("Error creating note:", error);
        }
    }

  return (
    <div>
     
      <NoteForm onSubmit={handleCreate} 
      initialDate={{title: "", description:""}}></NoteForm>
    </div>
  )
}

export default CreateNotePage
