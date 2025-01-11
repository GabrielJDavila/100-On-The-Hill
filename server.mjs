import { createServer } from "node:http";
import mysql from 'mysql2/promise'

const hostname = '127.0.0.1'
const port = 3000

const server = createServer((req, res) => {
    res.statusCode
    res.setHeader('Content-Type', 'text/plain')
    res.end('Hello World')
})

server.listen(port, hostname, () => {
    console.log(`Server running at http://${hostname}:${port}`)
})

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password:'The_Lightborn0893',
    database: '100sonthehill',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
})

async function fetchData() {
    try {
        const [rows] = await pool.query()
    } catch(err) {
        console.error('error fetching data: ', err)
    }
}