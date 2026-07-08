import { PenSquareIcon, Trash2Icon } from "lucide-react";
import { Link } from "react-router";
import formatDate from "../lib/dateFormat.js";
import api from "../lib/axios";
import toast from "react-hot-toast";

const NoteCard = ({note,setNotes}) => {

    const handleDelete = async (e, id) => {

        e.preventDefault();
        if(!window.confirm("Are you sure to delete this note")) return;

        try {
            await api.delete(`/api/notes/${id}`);
            setNotes((prevState) => prevState.filter(historinote => historinote._id !==  id));
            // const res = await axios.get(`http://localhost:5001/api/notes`);
            // setNotes(res.data);

            //nah di sini kita bisa lihat histori data yang sebelum di hapus dengan 
            //mengasij parameter penampung di variabel saklar note yaitu setnotes
            //lalu setlaj itu misal prve itu kita pakein method filter guannya untuk menyaring
            //data dengan cara yaitu di cocolam 
            toast.success("Note deleted sucefully");
        } catch (error) {
            console.log("error ind handleDelete",error);
            toast.error("Failde to delete note");
        }

    }


  return <Link to={`/NoteDetail/${note._id}`}
    className="card card-bordered hover:shadow-lg transition-all duration-200 
    border-t-4 border-solid border-primary"
    >

        <div className="card-body ">
                <h3 className="card-title text-base-content">{note.title}</h3>
                <p className="text-base-content/70 line-clamp-3">{note.content}</p>
                <div className="card-actions justify-between items-center mt-4">
                    <span className="text-sm text-base-content/60">{formatDate(new Date(note.createdAt))}</span>
                <div className="flex items-center gap-1">
                    <PenSquareIcon className="size-4"/>
                    <button className="btn btn-ghost btn-xs text-error" onClick={(e) => handleDelete(e,note._id)}>
                        <Trash2Icon className="size-4"/>
                    </button>
                </div>
                </div>
        </div>

    </Link>
  
}

export default NoteCard

