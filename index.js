
require("dotenv").config();
const express = require('express');
const app = express()
const port =process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Hello Server!')
})

app.get('/google' , (req,res)=>{
    res.send("www.google.com")


})

app.get('/login', (req,res)=>{

    res.send('<h1> Login To Chai and Code </h1>')

})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})