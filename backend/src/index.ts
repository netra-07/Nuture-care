import { app } from "./app.js";
import dotenv from "dotenv";

dotenv.config();

const date = new Date();

const PORT = 8000;

app.listen(process.env.PORT || PORT, () => {
  console.log("The server is running : http://localhost:8000 : ", date);
});
