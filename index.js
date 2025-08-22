//This is a Blogging Application // piyush garg's video upto 4 videos //  
const express = require("express");

const path = require ("path")

const userRoute = require("./routes/user.js")// register router for user 

const blogRoute = require("./routes/blog")//register router for blogs 

//connection of monogdb 
const mongoose = require("mongoose")
//registering cookie 
const cookieParser = require('cookie-parser');
const { chechForAuthenticationCookie } = require("./middlewares/authentication.js");

const Blog = require('./models/blog.js');

mongoose.connect('mongodb://localhost:27017/blogify').then(e=> console.log("MongoDB Connected"))

const app = express();

const port = 8005;

//middle ware for form data 
app.use(express.urlencoded({extended:false}))
app.use(cookieParser());
app.use(chechForAuthenticationCookie("token"))
app.use(express.static(path.resolve('./public')));//it means which is present in the pubic folder do serve it statically 


app.use('/user', userRoute)
app.use('/blog',blogRoute)


// these  are the  middlewares 
app.set ("view engine",'ejs')//  used for the server side rendering 
app.set ('views', path.resolve("./views")) //  used to access the folder location and to access its elments 


app.get("/",async(req,res)=>{

    const allBlogs = await Blog.find({})
    res.render("element.ejs",{
        user: req.user,
        blogs:allBlogs,
    });
});


app.listen(port, ()=>console.log("server started at port 8005"));





