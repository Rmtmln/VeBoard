//nge import lib yang di butuhkan

import express from "express"
import notesRoutes from "./routes/notesRoutes.js";
import connectDB from "./config/db.js";
import dotenv from "dotenv";

//mangggil config dotenv agar dapat baca konfigurasi di file .env
dotenv.config();

//inisialisasikan var app dengan tool express
const app = express();

//baut variabel port lalu baca port dr file env kalau ga ada langsung pake 5001 di sebelah tanda ||
const PORT = process.env.PORT || 5001;


//panggil fungsi konek ke db dr file config/db.js
connectDB();

//pasang middleware agar express dapat baca dan ngobok ngobok file json
app.use(express.json());


//middleware buatan sendiri 
app.use((req, res, next) => {
    const methodReq = req.method;
    const urlReq= req.url
    console.log(`\n--New Request [${methodReq}] Coming In with url [${urlReq}]--\n`);
    next();
});


//pasang endpoint ke routes (notesRoutes) agar gak dry endpoint
app.use("/api/notes", notesRoutes);

//idupin server dan listen port dan link http://localhost:PORT 
app.listen(PORT, () => {
    console.log(`Server Runned on port ${PORT}`);
    console.log(`http://localhost:${PORT}`);
});