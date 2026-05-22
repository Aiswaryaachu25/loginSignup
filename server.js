const express=require("express")
const ejs=require("ejs")
const connect=require("./config/db")
const user=require("./model/user")
const bcrypt= require("bcrypt")
const app=express()

app.set("view engine","ejs")

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.get('/',(req,res)=>{
    res.send("worked")
})

app.get('/signup',(req,res)=>{
    res.render("signup")
})

app.get('/login',(req,res)=>{
    res.render("login")
})

app.post('/signup',async(req,res)=>{
    const{username,email,password}=req.body
    console.log(req.body)
    const ishassed= await bcrypt.hash(password,10)

    await user.create({
        username:username,
        email:email,
        password:ishassed
    })
    res.send("account created")
})

app.post('/login',async(req,res)=>{
const{email,password}=req.body

const userexit= await user.findOne({email})

if(!userexit){
    return res.send("sign up first")
}

const ismatch = await bcrypt.compare(password,userexit.password)

if(!ismatch){
    return res.send("email or password is in correct")
}

res.send("welcome to home page")
})
app.listen(5000)
