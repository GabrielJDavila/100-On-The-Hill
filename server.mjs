import { createServer } from "node:http";
import express from 'express'
import mysql from 'mysql2/promise'
import cors from 'cors'

// const hostname = '127.0.0.1'

const app = express()
const port = 3000

app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
    res.send('Hello World')
})
// const server = createServer((req, res) => {
//     res.statusCode
//     res.setHeader('Content-Type', 'text/plain')
//     res.end('Hello World')
// })

// server.listen(port, hostname, () => {
//     console.log(`Server running at http://${hostname}:${port}`)
// })

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password:'The_Lightborn0893',
    database: '100sonthehill',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
})

app.get('/api/data', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM team1')
        res.json(rows)
    } catch(err) {
        console.error('error fetching data: ', err)
        res.status(500).json({error: 'Internal Service Error'})
    }
})

app.listen(port, () => {
    console.log(`Backend server running at http://localhost:${port}`)
})

// endpoint to add new team
// app.post('/api/data', async (req, res) => {
//     const {name} = req.body
//     try {
//         const [result] = await pool.query('INSERT INTO team1')
//     }
// })

// async function fetchData() {
//     try {
//         const [rows] = await pool.query('SELECT * FROM team1')
//         console.log(rows)
//     } catch(err) {
//         console.error('error fetching data: ', err)
//         throw err
//     }
// }

// fetchData().then(data => {
//     console.log('Data received: ', data)
// }).catch(err => {
//     console.error('Error: ', err)
// })