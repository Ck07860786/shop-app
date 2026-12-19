import express from 'express'
import cookieParser from 'cookie-parser'
import cors from 'cors'
import authRoutes from '../src/routes/auth.routes'
import cashbookRoutes from "./routes/cashbook.routes";
import productRoutes from "./routes/product.routes"
import saleRoutes from "./routes/sale.routes";


const app = express()

app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
  })
);

app.get('/',(req,res)=>{
    res.send('Hellow server')
})

//auth routes
app.use("/api/auth", authRoutes);

//cashbook routes
app.use("/api/cashbook", cashbookRoutes)

//products routes
app.use("/api/inventory",productRoutes)

//sales routes
app.use("/api/sales", saleRoutes);


export default app;