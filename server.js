const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.static('./')); // Serve index.html

app.post('/sendAlert', (req, res) => {
    console.log("Alert triggered by user:", req.body.userId);
    res.json({ success: true });
});

app.listen(port, () => console.log(`Web app running at http://localhost:${port}`));

