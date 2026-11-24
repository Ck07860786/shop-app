dotenv.config()
import dotenv from 'dotenv';
import app from './app';

const PORT = process.env.PORT || 8080;


app.listen(PORT, ()=>{
    console.log(`server is running on ${PORT}`)
})



