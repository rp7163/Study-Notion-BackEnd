const express = require("express");
const app = express();
const userRoutes = require("./routes/user");
const profileRoutes = require("./routes/profile");
const courseRoutes = require("./routes/Course");
const contactUsRoute = require("./routes/Contact");
const database = require("./config/database");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const { cloudinaryConnect } = require("./config/cloudinary");
const fileUpload = require("express-fileupload");
const dotenv = require("dotenv");

const PORT = process.env.PORT || 4000;

dotenv.config();

database.connect();

const FRONTEND_URL = process.env.FRONTEND_BASE_URL;

app.use(express.json());
app.use(cookieParser());
app.use(
	cors({
		origin: FRONTEND_URL,
		credentials: true,
	})
);
app.use(
	fileUpload({
		useTempFiles: true,
		tempFileDir: "/tmp/",
	})
);

cloudinaryConnect();

app.use("/api/v1/auth", userRoutes);
app.use("/api/v1/profile", profileRoutes);
app.use("/api/v1/course", courseRoutes);
app.use("/api/v1/reach", contactUsRoute);

app.get("/", (req, res) => {
	return res.json({
		success: true,
		message: "Your server is up and running ...",
	});
});

app.listen(PORT, () => {
	console.log(`App is listening at ${PORT}`);
});
app.get('/api/whoami', (req,res) => {
    let myIP = req.header("X-Forwarded-For").split(',')[0]; 
    
    const clientLang = req.header('Accept-Language');
    const clientSystem = req.header('User-Agent');
  
    res.json({ipaddress: myIP, language: clientLang, software: clientSystem});
  });