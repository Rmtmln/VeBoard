//path controllers -- notesController.js

import mongoose from "mongoose";
import { bannerInfo, bannerError } from "../dll/banner.js";
import NoteModel from "../models/NoteModelAndSchema.js"

//fungsi buat dapetin semua notes di DB
async function getAllNotes(req, res) {
    try {
        //mencari semua objectnotes yang ada di db dan dismpan ke var notes
        const notes = await NoteModel.find({user: req.user._id}).sort({createdAt: -1});

        const totalNotes = notes.length;
        res.status(200).json(notes)

        console.log(`${bannerInfo} ${totalNotes} notes have been provided to the frontend${bannerInfo}`);

    }
    catch (error) {
        console.error(bannerError, "Error in getAllNotes controller", bannerError, error, bannerError);
        res.status(500).json({ message: "Internal server error" });
    }
}

async function getSpecificNotes(req, res) {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            console.log(`${bannerError} Invalid Id format input \n id:${id}${bannerError}`);
            return res.status(400).json({ message: "invalid Id format" });
        }

        const getSpecificNote = await NoteModel.findOne({_id: id, user: req.user._id});

        if (!getSpecificNote) {
            console.log(`${bannerError} Note id not found user wrong input or somthing ${bannerError}`);
            return res.status(404).json({ message: "Note not found" });
        }

        res.status(200).json({
            message: "Note found",
            data: getSpecificNote
        });
        console.log(`${bannerInfo} note found \n id:${id}${bannerInfo}`);

    } catch (error) {

        console.error(bannerError, "Error in getAllNotes controller", bannerError, error, bannerError);
        res.status(500).json({ message: "Internal server error" });


    }
}

async function createNotes(req, res) {
    try {
        const { title, content } = req.body
        const newNote = new NoteModel({ 
            title: title, 
            content: content, 
            user: req.user._id
        });

        await newNote.save()
        res.status(201).json({
            message: "note created succefully",
            data: newNote
        });
        console.log(`${bannerInfo}The notes have been saved to the database \n id:${newNote._id} ${bannerInfo}`);


    } catch (error) {
        console.error(bannerError, "Error in createNote Controller", bannerError, error, bannerError);
        res.status(500).json({ message: "Internal server error" });
    }
}

async function updateNotes(req, res) {
    try {

        const { id } = req.params;
        const { title, content } = req.body;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            console.log(`${bannerError} Invalid Id format input \n id:${id}${bannerError}`);
            return res.status(400).json({ message: "invalid Id format" });
        }

        const updatedNote = await NoteModel.findOneAndUpdate(
            {_id: id, user: req.user._id},
            { title: title, content: content },
            { returnDocument: "after" }
        );

        if (!updatedNote) {
            console.log(`${bannerError} note id not found user input wrong id or someting ${bannerError}`);
            return res.status(404).json({ message: "Note Not found" });
        }

        res.status(200).json({
            message: "Note update succefully",
            data: updatedNote
        });

        console.log(`${bannerInfo}The notes has been updated \n id:${req.params.id} ${bannerInfo}`);

    } catch (error) {
        console.error(bannerError, "Error in UpdateNote Controller", bannerError, error, bannerError);
        res.status(500).json({ message: "Internal server error" });
    }
}

async function deleteNotes(req, res) {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            console.log(`${bannerError}invalid id format \n id:${id}${bannerError}`);
            return res.status(400).json({ message: "Invalid id format" });
        }

        const deletedNote = await NoteModel.findOneAndDelete({_id: id, user: req.user._id});

        if (!deletedNote) {
            console.log(`${bannerError} Note id not found user wrong input or somthing ${bannerError}`);
            return res.status(404).json({ message: "Note not found" });
        }

        res.status(200).json(
            {
                message: "Notes has ben delete succefully",
                data: deletedNote
            });

        console.log(`${bannerInfo} Note has been deleted \n id:${id}, ${bannerInfo}`);

    } catch (error) {
        console.error(bannerError, "error in deleteNotes Controller", bannerError, error, bannerError);
        res.status(500).json({ message: "Internal server Error" });
    }
}

export { getAllNotes, getSpecificNotes, createNotes, updateNotes, deleteNotes };





