const express=require("express");
const app=express();

let port=8080;
app.listen(port ,()=>{
    console.log(`app is listening on port ${port}`);
});

app.get("/",(req,res)=>{
    res.send("hello i am root");
});
app.get("/:user/:id",(req,res)=>{
    let {user,id}=req.params;
    res.send("hello i am root");
});




// app.get("*",(req,res)=>{
//     res.send("this path does not exists");
// });
// app.use((req,res)=>{
//     console.log("request received");
//     res.send("this is a basic response");
// });