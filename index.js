import express from "express"
import dotenv from "./config/dotenv.js";
import db from "./config/db.js"
import router from "./routes/index.js";
import bodyParser from "body-parser";
import cookieParser from "cookie-parser";

const app = express();

// parse JSON bodies (needed for POST/PUT requests)
app.use(express.json());
app.use(bodyParser.urlencoded({extended:true}));
app.use(cookieParser());
const port = dotenv.PORT || 3000;

app.use('/api', router);
app.listen(port, (err) => {
    if (err) {
        console.log(err.message);
    } else {
        console.log(`Server Started on http://localhost:${port}`);
    }
});
