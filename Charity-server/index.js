
require('dotenv').config()
const express=require('express')
const cors=require('cors')
const router=require('./Routes/router')
require('./Connections/db')

const charityServer=express()  // creating server using express

charityServer.use(cors())  // enabling cors in server

charityServer.use(express.json()) // parsing json on server

charityServer.use(router)

charityServer.use('/uploads',express.static('./uploads'))// handle image uploads


const PORT=2019

charityServer.listen(PORT,()=>{
    console.log(`Charity-app server started running at PORT:${PORT}...and waiting for client request`);
    
})


charityServer.get('/',(req,res)=>{
    res.status(200).send("<h1 style=color:red> Charity server started running successfully...</h1>")
})
