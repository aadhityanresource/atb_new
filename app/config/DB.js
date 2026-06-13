require('dotenv').config()
const mongoose = require('mongoose')

const DB = async() => {
    try{
        await mongoose.connect(process.env.DATABASE_URL).then(() => {
            console.log('DB Connection Made')
        })
    }catch(err){
        console.error(err,"Database not connected")
    }
}

module.exports = DB