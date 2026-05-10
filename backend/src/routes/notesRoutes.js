import express from "express"
import { getAllNotes, getSpecificNotes, createNotes, updateNotes, deleteNotes } from "../controllers/notesController.js";


//buat variabel router lalu pasang tool express router 
const router = express.Router();


//routing crud nya dan kasih endpoint tambahan untuk aksi 
// yang membutuhkan spesifikasi id kayak update dan delete dan panggil fungsi sesuai dr CRUD dari file controller
router.get("/", getAllNotes);

router.get("/:id", getSpecificNotes);

router.post("/", createNotes);

router.put("/:id", updateNotes);

router.delete("/:id", deleteNotes);

//export 
export default router;

