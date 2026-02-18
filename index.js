const express = require("express")
const fs = require("fs")
const users = require("./MOCK_DATA.json")
const app = express()
const port = 8000
//Middleware - Plugin 
// Takes the data and convert it into js object and send that obj to req.body
app.use(express.urlencoded({extended: false}))
//REST API
app.get("/api/users",(req,res)=>{
    return res.json(users);
})
app.get("/users",(req,res)=>{
    const html = `
    <ul>
    ${users.map(user=>`<li>${user.first_name}</li>`).join("")}
    </ul> 
    `;
    res.send(html);
})
app.get("/api/users/:id",(req,res)=>{
    const id = Number(req.params.id);
    const user = users.find(user=>user.id===id);
    // if (!user) {
    //     return res.status(404).json({ message: "User not found" }); }
    return res.json(user)
})
app.patch("/api/users/:id",(req,res)=>{
    const userId = parseInt(req.params.id)
    const body = req.body
    const user = users.find(user=>user.id === userId);
    Object.assign(users,body);
    fs.writeFile("./MOCK_DATA.json",JSON.stringify(users),(err,data)=>{
        if(err){
            return res.status(404).json({status: "Error not found"})
        }
        else{
            return res.json({status: "Success"})
        }
    })
    return res.json({status: "Pending"});
})
app.delete("/api/users/:id",(req,res)=>{
   const userId = parseInt(req.params.id);
   const index = users.findIndex(user=>user.id===userId);
   if(index===-1){
       return res.status(404).json({status: "User not found"})
   }
   users.splice(index,1);
    fs.writeFile("./MOCK_DATA.json", JSON.stringify(users), (err)=>{
    if (err) {
        return res.status(500).json({ status: "Error writing file" });
    }
    return res.json({ status: "Success" });
});

})
app.post("/api/users",(req,res)=>{
    const body = req.body;// whatever data we send will be available
    users.push({...body,id: users.length+1});//adds user to the memory array
    //To write in the file
    fs.writeFile("./MOCK_DATA.json",JSON.stringify(users),(err,data)=>{
        return res.json({status: "Success",id: users.length})
    })
})

app.listen(port,()=>console.log(`Server started at ${port}`))