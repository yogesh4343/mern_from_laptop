
const mongoose = require("mongoose");

// dotenv.config({path:"./config.env"});


// datebase
// const DB = 'mongodb+srv://yogesh:9891334343@cluster0.pysikql.mongodb.net/mernstack?retryWrites=true&w=majority';
// const DB = 'mongodb+srv://yogesh:9891334343@cluster0.pysikql.mongodb.net/mernstack?retryWrites=true&w=majority';
// const DB = "mongodb+srv://yogesh:9891334343@cluster0.p8k8igh.mongodb.net/mern_project?retryWrites=true&w=majority"

const DB = process.env.DATABASE
console.log(DB)

// database mongoose connect    mongoose require on the top  
mongoose.connect(DB , {
    // useNewUrlParser:true,
    // useCreateIndex:true,
    // useUnifiedTopology:true,
    // useFindAndModify:false
}).then(()=>{
    console.log("database Connection successful ");
}).catch((err)=>{
    console.log("Database Connection Failed ") ;
});
console.log('');