const express = require('express');
const path = require('path');
const livereload = require('livereload');
const connectLivereload = require('connect-livereload');
const methodOverride = require('method-override');

const connectDB = require('./config/database');

const app = express();
const port = process.env.PORT || 3000;

// ====================== Middleware ======================
app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));
app.use(connectLivereload());

// ====================== Live Reload ======================
const liveReloadServer = livereload.createServer();
liveReloadServer.watch(path.join(__dirname, 'public'));

liveReloadServer.server.once("connection", () => {
    setTimeout(() => liveReloadServer.refresh(""), 100);
});

// ====================== Database Connection ======================
connectDB()
    .then(() => {
        // Start server ONLY after successful DB connection
        app.listen(port, () => {
            console.log(` Server is running at: http://localhost:${port}`);
        });
    })
    .catch((err) => {
        console.error("Failed to start server due to database connection error");
    });

// ====================== Routes ======================
app.use(require('./Routes/Customer/allCustomer'));
app.use(require('./Routes/Customer/addCustomer'));
app.use(require('./Routes/Customer/editCustomer'));
app.use(require('./Routes/Customer/deleteCustomer'));
app.use(require('./Routes/Customer/viewCustomer'));
app.use(require('./Routes/Customer/searchCustomer'));

// 404 Page
app.use((req, res) => {
    res.status(404).send("Page not found");
});