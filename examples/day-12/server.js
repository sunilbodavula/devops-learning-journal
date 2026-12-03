const http = require('http');
const { Pool } = require('pg');

const pool = new Pool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 5432),
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
})

const server = http.createServer(async (req, res) => {
    if(req.url === '/health'){
        res.writeHead(200, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ status: 'ok' }));
    }

    if(req.url === '/db'){
        try{
            const result = await pool.query(
                "SELECT current_database() AS database, current_user AS username"
            );

            res.writeHead(200, { 'Content-Type': 'application/json' });
            return res.end(JSON.stringify(result.rows[0]));
        }catch(error){
            res.writeHead(500, { 'Content-Type': 'application/json' });
            return res.end(JSON.stringify({ error: "Database connection failed" }));
        }
    }

    res.writeHead(404);
    res.end('Not Found');
});

server.listen(3000, "0.0.0.0", () => {
    console.log('Server listening on port 3000');
});