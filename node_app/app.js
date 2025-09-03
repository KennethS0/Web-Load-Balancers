const express = require('express');
const app = express();
const port = 3000;

// Logging Middleware
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
})

// Web Routing
app.get('/', (req, res) => {
    res.json({
        message: "Greetings from NodeJS!",
        server: "Express.js",
        timestamp: new Date().toISOString(),
        state: "Running!"
    })
});

// Route to simulate heavy traffic
app.get('/traffic', (req, res) => {
    const start = Date.now()

    let result = 0;
    for (let i = 0; i < 1000000; i++) { 
        result += Math.random();
    }

    const time = Date.now() - start;

    res.json({
        message: "Work done from NodeJS!",
        server: "Express.js",
        time_ms: time,
    })

})

app.get('/node', (req, res) => {
    res.json({
        message: "NODE!"
    })
})


// Start server
app.listen(port, () => {
    console.log(`Server running in http://localhost:${port}`)
})