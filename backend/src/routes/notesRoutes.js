//path routes -- notesRoutes.js

import express from "express"
import { getAllNotes, getSpecificNotes, createNotes, updateNotes, deleteNotes } from "../controllers/notesController.js";
import ratelimiter from "../middleware/ratelimiter.js";

//buat variabel router lalu pasang tool express router 
const router = express.Router();


//routing crud nya dan kasih endpoint tambahan untuk aksi 
// yang membutuhkan spesifikasi id kayak update dan delete dan panggil fungsi sesuai dr CRUD dari file controller
router.get("/", ratelimiter ,getAllNotes);

router.get("/:id", ratelimiter ,getSpecificNotes);

router.post("/", ratelimiter ,createNotes);

router.put("/:id", ratelimiter ,updateNotes);

router.delete("/:id", ratelimiter ,deleteNotes);

//export 
export default router;



