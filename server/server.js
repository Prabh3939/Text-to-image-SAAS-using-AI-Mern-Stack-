import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import connectDB from './config/mongodb.js';
import userRouter from './routes/userRoutes.js';
import imageRouter from './routes/imageRoutes.js';

const PORT = process.env.PORT || 4000;          //set the port number
const app = express();

app.use(express.json());    //middleware to parse JSON bodies
app.use(cors());           //middleware to enable CORS

await connectDB();        //connect to MongoDB


app.get('/', (req, res) => {
  res.send('Hello, World!');  //recive the meessage
});


app.use('/api/user',userRouter)  //user routes  
app.use('/api/image', imageRouter) //image routes

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

