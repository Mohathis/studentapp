//import
const express=require('express')
require('./connection')
var stuModel=require('./model/student') 
var cors = require('cors')
//initialize
const app = express()


//mid
app.use(express.json())
app.use(cors())

//api creation
app.get('/sample', (req, res) => {
  res.send('trial api')
})

app.post('/add', (req, res) => {
  stuModel(req.body).save()
  res.send('data added')

})

app.get('/view', async (req, res) => {
  var data=await stuModel.find()
  res.send(data)

})  

app.delete('/remove/:id', async (req, res) => {
    await stuModel.findByIdAndDelete(req.params.id)
    res.send('data deleted')
  
  })    

app.put('/update/:id', async (req, res) => {
    await stuModel.findByIdAndUpdate(req.params.id , req.body)
    res.send('data updated')
})

//port setting
app.listen(3004, () => {
  console.log('Server is running on http://localhost:3004')
})