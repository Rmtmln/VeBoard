import express from "express"

const app = express();
const PORT = 5001;

app.get("/api/notes", (req, res) => {
    res.status(200).send("you got 10 notes");
});

app.post("/api/notes", (req, res) => {
    res.status(201).json({message:"Note created succesfully"});
});

app.put("/api/notes/:id", (req, res) => {
    res.status(201).json({message:"Note updated succesfully"});
});

app.delete("/api/notes/:id", (req, res) => {
    res.status(201).json({message:"Note deleted succesfully"});
});


app.listen(PORT, () => {
    console.log(`Server Runned on port ${PORT}`);
    console.log('http://localhost:5001');
});