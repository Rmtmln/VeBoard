function getAllNotes(req, res){
    res.status(200).send("you got 10 Notes");
}

function createNotes(req, res){
    res.status(201).json({message:"Note created succesfully"});
}

function updateNotes(req, res){
    res.status(200).json({message:"Note updated succesfully"});
}

function deleteNotes(req, res){
    res.status(200).json({message:"Note deleted succesfully"});
}

export {getAllNotes, createNotes, updateNotes, deleteNotes};