
const jwt = require("jsonwebtoken")
const User = require("../model/userSchema")

console.log("authentication console 1 ")



const Authenticate = async (req,res,next) => {
    try {
console.log("authentication console - 2 ")

        const token = req.cookies.jwtoken;
        // console.log("token" , token);
        const verifyToken = jwt.verify(token , process.env.SECRET_KEY);
        // console.log("verifyToken" , verifyToken);

        const rootUser = await User.findOne({_id:verifyToken._id, "tokens.token" : token})

        if(!rootUser){
            throw new Error("User Not Found");
        }

        req.token = token;
        req.rootUser = rootUser;
        req.userId = rootUser._id;

        next();

    } catch (err) {
        res.status(401).send("Unauthorized : No Token available");
        console.log("Unauthorized : No Token available")
        console.log(err);
    }


}

module.exports = Authenticate;