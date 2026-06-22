import axios from "axios"
import { useEffect, useState } from "react";
import toast from "react-hot-toast"

import Navbar from "../components/Navbar";
import RateLimitedUI from "../components/RateLimitedUI"
import NoteCard from "../components/NoteCard";
import NotesNotFound from "../components/NoteNotFound";

//pertama seperti bisa import import dulu ada import fungsi/method dr lib dan ada dr 
// kode file lain misal UI ratelimit dr component atau noteCardnya 

const HomePage = ({appsTheme, setAppTheme}) => {
//seperti biasa buat variabel function 
  
  const [isRateLimited, setIsRateLimited] = useState(false)
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true)
//  nah lalu kita buat sebuah varibel menggunakan array destructing 
// kenapa karena variabel ini akan di isi oleh nilai nilai method/fungsi dr useState 
// yang dimana useState memerlukan dua variabel sebagai penampung data dan saklar
//sebenarnya bisa aja di bikin terpisah cuma ini biar ringkas jd pake array destructing 
// jd gaperlu assignt pake indek indekann gaperlu 
//lalu saat memanggil methodnya kita bisa isi nilai awalnya misal loadingnya true dulu 
// nanti kalau misal ada aksi misal dapet data dr backend baru di false kan atau note yang kita isi menggunakan [] artinya array kosong dulu jadi object object note yg di dapat dr db di masukan ke dalam notes dalam bentuk array krn kan note gak cuma satu pasti banyak  
//lalu ratelimit false dulu krn ya kan belum di limit kalau user nanti melanggar baru 
// di truekan nanti ada caranya 

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const res = await axios.get("http://localhost:5001/api/notes");
        setNotes(res.data);
        setIsRateLimited(false);
      } catch (error) {
        console.error("error fetching data", error);

        if (error.response?.status === 429) {
          setIsRateLimited(true);
        } else {
          toast.error("failed to load notes")
        }
      } finally {
        setLoading(false);
      }
    };

    fetchNotes();
  }, []);



  return <div className="min-h-screen">
    <Navbar appsTheme={appsTheme} setAppTheme={setAppTheme} />

    {isRateLimited && <RateLimitedUI />}

    <div className="max-w-7xl mx-auto p-4 mt-6">
      {loading && <div className="text-center text-primary py-10">Loading notes....</div>}

      {notes.length === 0 && !isRateLimited && <NotesNotFound/>}


      {notes.length > 0 && !isRateLimited && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {notes.map((note) => (
            <div key={note._id}>
              <NoteCard  note={note} setNotes={setNotes}/>
            </div>
          ))}
        </div>
      )}
    </div>

  </div>
}

export default HomePage;
