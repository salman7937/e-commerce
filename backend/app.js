const express = require('express');
const connectDB = require('./config/db');
const authRoutes = require("./Routes/auth.route");
const categoryRoutes = require("./Routes/category.route");
const productRoutes=require("./Routes/product.route")
const cors = require('cors');
const cookieParser = require('cookie-parser');
const swaggerUi = require("swagger-ui-express");
const swaggerDocs = require("./docs/Swaggar");
const errorCodes = require("./errors/errorcodes.js");
require('dotenv').config();

// Connect to database
connectDB();

const app = express();

// ✅ CORS middleware sab se upar
app.use(cors({
  origin: 'http://localhost:3000', // Frontend origin
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  credentials: true
}));

// ✅ Middleware
app.use(express.json());
app.use(cookieParser()); 

// ✅ Swagger Docs Route
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocs));

// ✅ Test Route
app.get("/", (req, res) => {
    res.status(200).json({ message: "Hello world" });
});

// ✅ API Routes
app.use("/api", authRoutes);
app.use("/api", categoryRoutes);
app.use("/api", productRoutes);

// ✅ Global Error Handler (sab routes ke baad)
app.use((err, req, res, next) => {
  console.error("❌ Error:", err);

  res.status(err.statusCode || 500).json({
    success: false,
    code: err.code || errorCodes.INTERNAL_ERROR.code,
    message: err.message || errorCodes.INTERNAL_ERROR.message,
  });
});

// ✅ Server Listen
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`✅ Server is running on port ${PORT}`);
    console.log(`📄 Swagger Docs: http://localhost:${PORT}/api-docs`);
});
