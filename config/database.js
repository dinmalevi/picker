const mongoose = require('mongoose')

mongoose
    .connect(process.env.MONGO_URI)
    .then(()=>{
        console.log(`Database is connected Sucessfully`)
    }).catch((error)=>{
        console.log(`Unable to connect: `, error.message)
    }) 