import express from "express";
import productRouter from "./routes/productRouter.js";
//import userRouter from "./src/routes/productRouter.js";

const app = express();

app.use(express.json());
app.use("/products", productRouter);
//app.use("/users", userRouter);

app.get("/", (req,res)=>{
  res.status(200).json({
    status: "success",
    message: "Welcome to Homepage!"
  });
});

export default app;
//app.listen(3000);