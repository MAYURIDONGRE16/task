const express=require('express')
const app=express()

app.use(express.static('public/'))

app.use(express.urlencoded({extended:true}))

app.use(express.json())

const multer=require('multer')

const storage=multer.diskStorage({
    destination:'public/upload/',
    filename:(req,file,cb)=>{
        cb(null,Date.now()+"_"+file.originalname)
    }
})

const upload=multer({storage:storage})


const connection = require("./config/db");
const amazonSchema = require('./model/amazonSchema')

app.get('/',async(req,res)=>{
    try{
    const result= await amazonSchema.find()
    const obj={data:result}
    res.render('home.ejs',obj)
    }catch(error){
        console.log(error)
        return res.send('server error')
    }
})

app.get('/slider',(req,res)=>{
    res.render('add_slider.ejs')
})

app.post('/addslider',upload.single('sliderImage'),async(req,res)=>{
    try {
        const{sliderTitle,sliderCaption}=req.body;
        const sliderImage=req.file ? req.file.filename : "";

        const result=new amazonSchema({sliderTitle,sliderCaption,sliderImage})
        await result.save()

        
    } catch (error) {
        console.log(error)
        return res.send('cannot insert the slider')
    }
})

app.get('/view-sliders',async(req,res)=>{
    
    try {
     const result=await amazonSchema.find()

    
    const obj={data:result}

    res.render('view_slider.ejs',obj)

    } catch (error) {
            console.log(error)
            return res.send('cannot find slider')
    }

})


app.get('/delete_slider/:id',async(req,res)=>{
    try {
        var id=req.params.id
        await amazonSchema.findByIdAndDelete(id)
        res.redirect('/view-sliders')
    } catch (error) {
        console.log('cannot delete slider',error)
        return res.send('cannot delete slider')
    }
})


app.get('/edit_slider/:id',async(req,res)=>{
    try {
        var id=req.params.id
        const result=await amazonSchema.findById(id)
        const obj={data:result}

        res.render('edit_slider.ejs',obj)

    } catch (error) {
        console.log("server error",error)
    }
})

app.post('/update-slider/:id',upload.single('sliderImage'),async(req,res)=>{

    try {
        var id=req.params.id
        const {sliderTitle,sliderCaption}=req.body;

        const updatedata={
            sliderTitle:sliderTitle,
            sliderCaption:sliderCaption
        }

          if (req.file) {
            updatedata.sliderImage = req.file.filename;
        }

        await amazonSchema.findByIdAndUpdate(id,updatedata)

        return res.redirect('/view-sliders')
    } catch (error) {
        console.log(error)
        return res.send('cannot update slider')
    }

})



const HOST = '127.0.0.1'
const PORT = 3000

app.listen(PORT, HOST, () => {
    console.log(`server is running on http://${HOST}:${PORT}`)
})


