const express = require('express');
const path = require('path');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();

// Szolgáld ki az Angular statikus fájljait
app.use(express.static(__dirname + '/dist/arrp-mdc-frontend'));

// Proxy beállítás az API-ra
app.use('/service', createProxyMiddleware({
    target: 'http://game-node.example.com:8081/translator/service', // Új API cím
    changeOrigin: true, // Ez segít a helyes domain kezelésében
    secure: false, // Ha HTTPS-t használnál, állítsd true-ra
    headers: {
        'X-Forwarded-For': '127.0.0.1',
        'Origin-Token': 'kVK1ij1e1sd3CKCRPvPlS70TzbA='
    },
    timeout: 60000, // 60 másodperces timeout (bőven elég a válaszhoz)
    proxyTimeout: 60000 // 60 másodperces proxy timeout
}));

// Minden más kérést a kezdőoldalra irányít (Angular routing)
app.get('/*', (req, res) => {
    res.sendFile(path.join(__dirname + '/dist/arrp-mdc-frontend/index.html'));
});

// Indítsd el a szervert a megfelelő porton
const port = process.env.PORT || 4300;
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
