const mongoose=require('mongoose')

const connectString=process.env.connectString

mongoose.connect(connectString).then(res=>{
    console.log("Charity-app connected successfully to MongoDB");
    
})
.catch((error)=>{
    console.log("Connection Failed");
    console.log(error);
    
    
})