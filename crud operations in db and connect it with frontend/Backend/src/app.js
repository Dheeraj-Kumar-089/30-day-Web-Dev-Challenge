/**
 * server ko create
 */

const express = require("express");
const noteModel = require("./models/note.model.js");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());  //middleware
app.use(express.json());  // middleware for reading data from req.body
app.use(express.static("./public")); //middleware


/**
 * - POST /api/notes
 * - create new note and save data in mongodb
 * - req.body = {title,description}
 */



app.post("/api/notes" , async (req, res) => {
    const { title, description } = req.body;

    const note = await noteModel.create({
        title, description
    });

    res.status(201).json({
        message: "note created successfully",
        note
    });
});

/**
 * - GET /api/notes
 * - Fetch all the notes data from mongodb and send them in the response
 */
app.get("/api/notes", async (req, res) => {
    const notes = await noteModel.find();

    res.status(200).json({
        message: "Notes fetched successfully.",
        notes
    });
});

/**
 * - DELETE /api/notes/:id
 * - Delete note with the id from req.params
 */
app.delete("/api/notes/:id", async (req, res) => {
    const id = req.params.id;

    await noteModel.findByIdAndDelete(id);

    res.status(200).json({
        message: "Note deleted successfully."
    });
});

/**
 * - PATCH /api/notes/:id
 * - update the description of the note by id
 * - req.body = {description}
 */
app.patch("/api/notes/:id", async (req, res) => {
    const id = req.params.id;
    const { description } = req.body;

    await noteModel.findByIdAndUpdate(id, { description });

    res.status(200).json({
        message: "Note updated successfully."
    });

});

// console.log(__dirname);  D:\Cohort 2.0\Tasks\crud operations in db and connect it with frontend\Backend\src
// console.log(__filename); D:\Cohort 2.0\Tasks\crud operations in db and connect it with frontend\Backend\src\app.js


// app.use("*name", (req, res) => {  wildcard - used to send any file to routes which is not defined
//     res.sendFile(path.join(__dirname, "..", "/public/index.html"));
// });


module.exports = app;