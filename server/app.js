
const dotenv = require("dotenv");  // this is create for hiding (DB) passwords

// create server express .js 
const express = require("express");
const app = express();



// config 
dotenv.config({path:"./config.env"});

const PORT = process.env.PORT;

// required
 require("./db/conn")     //  require databse from (db - connect.js)  
//  const User = require("./model/userSchema");

 app.use(express.json());

 app.use(require('./router/auth'));     // we link our router files





// Middleware

// const middleware = (req, res , next)=>{
//     console.log("This is a middleware");
//     next();  // (next) for accessing the page
// }


// middleware is used when we use authentication in the website , nd use (next) for accessing the page
// middleware();




// Get request getting data from the srver 
// app.get("/" , (req, res)=>{
//     res.send("This is a Home Page")
// });

// middleware used👇
// app.get("/about" , middleware,  (req,res)=>{
//     console.log(" this is a about page after middleware");
//     res.send("This is a About page");
// });

app.get("/contact", (req, res)=>{
    // res.cookie("test" , "thapa");
    res.send("This is a Cont Page");
})
app.get("/signup", (req, res)=>{
    res.send("This is a signup Page");
})
app.get("/signin", (req, res)=>{
    res.send("This is a signin Page");
})


// open localhose server port ;
app.listen(PORT,()=>{
    console.log(`this is a server ${PORT}`);
});




// in the express= app.get getting the response from the server and (res.send) sends respnse to the (app) , nd this (app) is using (app.listen) port no 3000 for showing in the localhost






