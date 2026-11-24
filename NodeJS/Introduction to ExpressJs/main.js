const express = require('express');
const app = express()
const port = 3000

app.use(express.static('public'))

app.get('/', (req, res) => {
  res.send('Hello World!')
})


app.get('/about', (req, res) => {
  res.send('Hello About!')
})

app.get('/contact', (req, res) => {
  res.send('Hello Contact!')
})

app.get('/blog', (req, res) => {
  res.send('Hello Blog!')
})

app.get('/blog/:slug', (req, res) => {
  // logic to fetch {slug} from the db
  console.log(req)
  res.send(`hello ${req.params.slug}`)
})

// app.get('/blog/intro-to-js', (req, res) => {
//   // logic to fetch intro to  JS from the db
//   res.send('Welcome! to Intro to JS')
// })

// app.get('/blog/intro-to-python', (req, res) => {
//   // logic to fetch intro to python from the db
//   res.send('Welcome! to Intro to Python')
// })

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})