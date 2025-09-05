const express = require('express')

const mongoose = require('mongoose');

const Employe = require("./models/Employees")
const app = express()
mongoose.connect('mongodb://127.0.0.1:27017/company');
const port = 3000


app.set('view engine', 'ejs');

const getRandom = (arr) => {
    let rno = Math.floor(Math.random() * (arr.length - 1))
    return arr[rno]
}

app.get('/', async (req, res) => {
    await Employe.deleteMany({

    })
    let reandNames = ["Sachin", "Pushkar", "Sittu", "Bittu", "Ayush"]
    let randomLang = ["Python", "C", "C++", "JS", "Java"]
    let randomCities = ["Patana", "Delhi", "Mumbai", "Kolkata", "Ludhiyana"]
    for (let i = 0; i < 10; i++) {
        let e = await Employe.create({
            name: getRandom(reandNames),
            salary: Math.floor(Math.random() * 50000),
            language: getRandom(randomLang),
            city: getRandom(randomCities),
            isManger: Math.random() > 0.5 ? true : false
        })
        console.log(e)
    }
    res.render('index', { foo: 'FOO' })

})
app.get('/generate', (req, res) => {

    // Generate random data
    res.render('index', { foo: 'FOO' })

})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
