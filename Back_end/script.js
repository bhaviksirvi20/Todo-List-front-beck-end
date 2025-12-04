const express = require("express");
const { connectDB } = require("./db.js");
const Todos = require("./modal");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// DB Connect
connectDB();


const cors = require("cors");
app.use(cors({
  origin: "http://localhost:5173"
}));



// Add Todo
app.post("/add", async (req, res) => {
    try {
        const { todo } = req.body;

        if (!todo) {
            return res.status(400).json({ message: "Please enter task..." });
        }

        const exists = await Todos.findOne({ todo });

        if (exists) {
            return res.status(400).json({ message: "Task already exists, enter different task" });
        }

        const newTodo = await Todos.create({ todo });

        return res.status(200).json({
            message: "Task added successfully",
            data: newTodo,
        });

    } catch (error) {
        res.status(500).json({ message: "Server Error....", error });
    }
});

// Get All Todos
app.get("/get", async (req, res) => {
    try {
        const allTodos = await Todos.find();
        res.status(200).json({ success: true, data: allTodos });
    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
});

// Update Data
app.put("/update/:id", async (req, res) => {
    try {

        const { todo } = req.body;
        const id = req.params.id;

        if (!todo) {
            return res.status(401).json({ message: "todo not found..." })

        }
        const update = await Todos.findByIdAndUpdate(id, { todo }, { new: true, runValidators: true })
        if (!update) {
            return res.status(401).json({ message: "User todo Update not Found.." })

        }
        res.status(200).json({ success: true, message: "Update successFully...", update })
    }
    catch (error) {
        res.status(400).json({ success: false, message: "Server Error..." })

    }
})

// delete
app.delete("/delete/:id", async (req, res) => {
    try {

        const id = req.params.id;

        const deletetodo = await Todos.findByIdAndDelete(id);

        if (!deletetodo) {
            return res.status(401).json({ message: "User Not Fount..." })
        }
        res.status(200).json({ success: true, message: "Delete SuccessFully...", deletetodo })
    }
    catch (error) {
        res.status(400).json({ success: false, message: "Server Error..." })
    }
})

app.listen(5000, () => {
    console.log("Server running on port 5000");
});
