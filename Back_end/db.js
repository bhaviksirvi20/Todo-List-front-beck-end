const mongoose = require("mongoose");

exports.connectDB = () => {
    try{

        mongoose
        .connect("mongodb://localhost:27017/todolist")
        .then(() => console.log("DB Connected"))
        .catch((err) => console.log("DB Error", err));
    }
    catch(error){
        console.log("error" , error);
        
    }
};
