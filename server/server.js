
const express=require('express');
const app=express();
app.get('/',(req,res)=>res.send('Portfolio API'));
app.listen(5000);
