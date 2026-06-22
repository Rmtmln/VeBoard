import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import axios from 'axios';
import toast from 'react-hot-toast';
import { ArrowLeftIcon, LoaderCircle, Trash2Icon } from 'lucide-react';

const NoteDetailPage = () => {
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const navigate = useNavigate();

  const {id} = useParams();


  useEffect(() => {
    const fetchNote = async() => {
      try {
          const res = await axios.get(`http://localhost:5001/api/notes/${id}`);
          setNote(res.data.data);
      } catch (error) {
        console.log("error in fetching note", error);
        toast.error("failed to fetch note");
      } finally {
        setLoading(false);
      }
    };

    fetchNote();
  },[id]);
  
  const handleDelete = async () => {
    if(!window.confirm("are you sure want to delete this note?")) return;

    try {
      await axios.delete(`http://localhost:5001/api/notes/${id}`)
      toast.success("Note deleted");
      navigate('/');
    } catch (error) {
      console.log("error deleting the note:", error);
      toast.error("failde to delete note");
    }
  };

  const HandleSave = async () => {
    if(!note.title.trim() || !note.content.trim()){
      toast.error("Please Add a title or content");
      return;
    }

    setSaving(true)

    try {
      await axios.put(`http://localhost:5001/api/notes/${id}`, note);
      toast.success("Note Updated succefully");
      setTimeout(() => {
        navigate('/');
      },1000);
    } catch (error) {
      console.log("error saving the note:", error);
      toast.error("failde to saving note");
    } finally {
      setSaving(false);
    }
  };


  if (loading) {
    return (
      <div className="flex min-h-screen gap-2 bg-base-200 items-center justify-center">
        <LoaderCircle className="animate-spin h-10 w-10" />
      <span className="text-sm font-medium">Please wait...</span>

      </div>
    );
  }

  return (
    <div className='min-h-screen bg-base-200'>
      <div className='container mx-auto px-4 py-8'>
        <div className="max-w-2xl mx-auto">
        <div className='flex items-center justify-between mb-6'>
          <Link to="/" className="btn btn-ghost">
          <ArrowLeftIcon className='h-5 w-5'/>
          back to notes
          </Link>
          <button className='btn btn-error btn-outline' onClick={handleDelete}>
            <Trash2Icon className='h-5 w-5'/>
            Delete Note
          </button>
          </div>

          <div className="card bg-base-100">
            <div className="card-body">

                  <div className="form-control mb-4">
                  <label className="label">
                  <span className="label-text">Title</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Note Title"
                    className="input input-bordered"
                    value={note.title}
                    onChange={(e) => setNote({ ...note, title: e.target.value})}/>
                  </div>


                  <div className="form-control mb-4">
                  <label className="label">
                  <span className="label-text">Title</span>
                  </label>
                  <textarea
                    type="text"
                    placeholder="Note Title"
                    className="input input-bordered"
                    value={note.content}
                    onChange={(e) => setNote({ ...note, content: e.target.value})}/>
                  </div>

                  <div className="card-actions justify-end">
                    <button className='btn btn-primary' disabled={saving} onClick={HandleSave}>
                      {saving ? "saving..." : "save changes"}
                    </button>
                  </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default NoteDetailPage
