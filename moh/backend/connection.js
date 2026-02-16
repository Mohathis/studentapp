const mongoose = require('mongoose');

mongoose.connect("mongodb+srv://mohathisdb:mohathis11@cluster0.7eu7drq.mongodb.net/kmctb2?appName=Cluster0")
.then(() => {

    console.log("Connected")
})
.catch((err) => {
    console.log(err)
})