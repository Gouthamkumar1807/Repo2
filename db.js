const mongoose= require("mongoose");

function connectDB() {

    mongoose.connect('mongodb+srv://matamgouthamkumar18:Goutham1807@cluster0.x4mex.mongodb.net/CampusScootDB?retryWrites=true&w=majority&tls=true')

    const connection = mongoose.connection

    connection.on('connected', ()=>{
        console.log('MongoDB Connection Successfull')
    })
    connection.on('error', ()=>{
        console.log('MongoDB Connection Error')
    })
}
connectDB()

module.exports=mongoose