const express = require('express');
const app = express();
const mongoose = require('mongoose');

const Mongo_Url = "mongodb://localhost:27017/practice"

main()
    .then(()=>{
        console.log("Connected to DB");
    })
    .catch((err)=>{
        console.log(err);
    })

async function main(){
    await mongoose.connect(Mongo_Url);
}

app.get("/",(req,res) => {
    res.send("Hi,i am root");
});

app.listen(8080,()=>{
    console.log("Server is listening to Port 8080");
})