import express, { response } from "express";
import cors from "cors";

const app = express();
app.use(cors());

const api_key = "9459b7154238a873aaddf1cef6d06fdc";
const url = `https://api.weatherstack.com/current?access_key=${api_key}&query=Jakarta`;

app.get("/backend", async (req, res) => {
    try {
        const response = await fetch(url);
        const data = await response.json();
        res.json(data);
        console.log(data);
    } catch (error) {
        console.error(error);
    }
});

app.listen(3000, () => console.info(`Server running at http://localhost:3000`));


