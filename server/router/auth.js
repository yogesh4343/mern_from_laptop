const jwt = require("jsonwebtoken");
const express = require('express');
const router = express.Router();
const bcrypt = require("bcryptjs")
const authenticate = require("../middleware/authenticate")

// ye pehle dikhega app.js wale home page wale router self (/);

require("../db/conn");
const User = require("../model/userSchema");


// router.get('/', (req, res)=>{
//     res.send("This is a Home Page From the Server Router.js");
// });

// // using promises 
// router.post('/register', (req, res)=>{

//     const {name , email , phone , work , password, cpassword} = req.body;

//     if(!name || !email || !phone || !work || !password || !cpassword){
//         return res.status(422).json({error: "Please filled the field This is a error"})
//     }

//     // console.log(req.body);
//     // console.log(email);
//     // console.log("Mera register page");
//     // res.json({message:req.body});
//     // console.log(name);


//     User.findOne({email:email}).then((userExist)=>{
//         if(userExist){
//             return res.status(422).json({error: "User Exist"});

//         }

//         const user = new User({
//             name , email , phone , work , password, cpassword
//         });

//         user.save().then(()=>{
//             res.status(201).json({message:"User Registered"});
//         }).catch((error)=>{
//             res.status(500).json({error:"Failed Registered"})
//         })
    
    
//     }).catch((err)=>{
//         console.log(err, "this is a catch error");
//     })
// });




// using async

router.post('/register', async (req, res)=>{

    // console.log(req.body);
    res.json({message:req.body});

    const {name , email , phone , work , password, cpassword} = req.body;

    if(!name || !email || !phone || !work || !password || !cpassword){
        return res.status(422).json({error: "Please filled the field This is a error"})
    }

    try {
       const userExist = await User.findOne({email:email})
       
       if(userExist){
        return res.status(422).json({error: "User Exist"});

    } else if(password !== cpassword){
        return res.status(422).json({error: "Paaword arre not same"});

    }else{
        const user = new User({
            name , email , phone , work , password, cpassword
        });
    
        // const userRegister = await user.save();
    
        //yaha pe hash krna hain 
        await user.save();
    
        res.status(201).json({message:"User Registered"});
    }


    // if(userRegister){
    //     res.status(201).json({message:"User Registered"});
    // }
    // else{
        // res.status(500).json({error:"Failed Registered"});
    // }
    } catch (err) {
        console.log(" Details not match this is a catch error");
    }

   
});









// login route 

router.post('/signin', async (req,res)=>{
    // console.log(req.body);
    // res.json({message:"awesome"})       // ye postman m ans dikhata ha
    
    try {
        let token;
        const {email , password} = req.body;
        if(!email || !password){
            return res.status(400).json({message:"pls fill the data"});
        }
        const userLogin = await User.findOne({email:email});
        // console.log(userLogin);

        if(userLogin){
            const isMatch = await bcrypt.compare(password , userLogin.password); 

            token = await userLogin.generateAuthToken();
            console.log(token);

            res.cookie("jwtoken",token,{
                expires: new Date(Date.now() + 2589200000),
                httpOnly:true
            })

            if(!isMatch){
                res.status(400).json({err:"Signin err invalid creditions"});
            }else{
    
                res.json({message:"Signin Successfully"});
            }
        }else{
            res.status(400).json({err:"Signin err invalid creditions"});
        }

        
    } catch (err) {
        console.log(err);
    }
})




// about ka page 

router.get("/about" , authenticate ,  (req,res)=>{
    console.log(" this is a about page after middleware");
    res.send(req.rootUser);
});

// contact ka page 
router.get("/getData" , authenticate , (req, res)=>{
    console.log(" this is a cont page after middleware");
    res.send(req.rootUser);
})


//logout 

router.get("/logout"  ,  (req,res)=>{
    console.log(" Logout");
    // res.send(req.rootUser , "User Logout");
    res.clearCookie("jwtoken",{path:"/"});
    res.status(200).send("User logout");
});


module.exports = router;  