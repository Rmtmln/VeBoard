import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import axios from 'axios';
import toast from 'react-hot-toast';

const NoteDetailPage = () => {
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const navigate = useNavigate();

  const {id} = useParams();

  console.log({ id });

  useEffect(() => {
    const fetchNote = async() => {
      try {
          const res = await axios.get(`http://localhost:5001/api/notes/${id}`);
          setNote(res.data);
      } catch (error) {
        console.log("error in fetching note", error);
        toast.error("failed to fetch note");
      } finally {
        setLoading(false);
      }
    };

    fetchNote();
  },[id]);
  
  console.log({ note });

  return (
    <div>
      Note detail page
    </div>
  )
}

export default NoteDetailPage
