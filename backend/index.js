// loads env file contents into process.env by defalut

require('dotenv').config()

const express = require('express')
const cors = require('cors')
const router = require('./Router/router')
require('./DB/connection')

const pfServer = express()

pfServer.use(cors());
pfServer.use(express.json());
pfServer.use(router)
pfServer.use('/uploads',express.static('./uploads'))

// const PORT = 3000 || process.env.PORT
const PORT = process.env.PORT || 3000

pfServer.listen(PORT,()=>{
    console.log(`pfServer Started Running at PORT ${PORT}`);
    
})

pfServer.get('/',(req,res)=>{
    res.send("<h1>Project Fair Application running & waiting for client request.......</h1>")
})