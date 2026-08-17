//path models -- NoteModelAndSchema.js

import mongoose from "mongoose";

//buat schema (aturan data yanng masuk ke database 
// ini kepake terus pas ada aksi CRUD krn mongo itu flexible jadi kasih aturan atau schmeannya)
const noteSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    content:{
            type: String,
            required: true,
        },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
    },
    {timestamps: true}
);

//buat variabel model yang menggunakan schema td dr model ini lah nanti di pake si controller
const NoteModel = mongoose.model("Note", noteSchema);

export default NoteModel;


