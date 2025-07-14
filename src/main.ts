import express from 'express';
import authRouter from './api/auth';
import {errorHandler} from "./middleware/error-handler";
import connectDatabase from "./config/db";
import bodyParser from "body-parser";
import transactionsRoute from "./api/transcations/index";

const app = express();
const port = 3000;
app.use(bodyParser.json())


app.use("/auth", authRouter);
app.use("/transactions", transactionsRoute);
app.get('/', (req, res) => {
    res.send('Hello World');
});

app.use(errorHandler);
connectDatabase()

app.listen(port, () => {
    console.log(`Connected successfully on port ${port}`);
});
