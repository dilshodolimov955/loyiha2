import express from "express";
import clientRouter from "./routes/client.routes.js";
import orderRouter from "./routes/order.routes.js";

const app = express();

app.use(express.json());

app.use("/clients", clientRouter);
app.use("/orders", orderRouter);

app.listen(3000, () => connsole.log("Server running on port 3000"));
