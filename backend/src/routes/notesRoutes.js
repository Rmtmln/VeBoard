//path routes -- notesRoutes.js

import express from "express"
import { getAllNotes, getSpecificNotes, createNotes, updateNotes, deleteNotes } from "../controllers/notesController.js";
import ratelimiter from "../middleware/ratelimiter.js";
import protect from "../middleware/authmidleware.js";

//buat variabel router lalu pasang tool express router 
const router = express.Router();


//routing crud nya dan kasih endpoint tambahan untuk aksi 
// yang membutuhkan spesifikasi id kayak update dan delete dan panggil fungsi sesuai dr CRUD dari file controller
router.get("/", protect, ratelimiter ,getAllNotes);

router.get("/:id", protect, ratelimiter ,getSpecificNotes);

router.post("/", protect, ratelimiter ,createNotes);

router.put("/:id", protect, ratelimiter ,updateNotes);

router.delete("/:id", protect, ratelimiter ,deleteNotes);

//export 
export default router;



