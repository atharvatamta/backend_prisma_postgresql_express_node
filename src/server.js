import "dotenv/config";
import express from "express";
import { connectDB, disconnectDB, prisma } from "./config/db.js";
const app = express();
//import routes
import movieRoutes from "./routes/movieRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import watchlist from "./routes/watchlistRoutes.js";
connectDB();

app.get("/hello", (req, res) => {
  res.json({
    message: "hello world",
  });
});


//body parsing middlewares
app.use(express.json());
app.use(express.urlencoded({extended:true}));

//api routes
app.use("/movies", movieRoutes);
app.use("/auth", authRoutes);//here we define what we want to call our prefix 
app.use("/watchlist", watchlist);//here we define what we want to call our prefix 

const PORT = 5001;
const server = app.listen(PORT, () => {
  console.log(`server running on port ${PORT}`);
});
//
//authentication - signin , signup
//movies - getting all movies
//user -profile
//watchlist -

//handling errors
//handle unhandled promise rejections
process.on("unhandledRejection", (err) => {
  //unhandled promise errors
  console.log(`Logged Error: ${err.message}`);
  server.close(async () => {
    //exit our server
    disconnectDB();
    process.exit(1);
  });
});
process.on("uncaughtException", async (err) => {
  console.log(`Logged Error: ${err.message}`);
  disconnectDB();
  process.exit(1);
});
process.on("SIGTERM", async (err) => {
  console.log(`SIGTERM Error: ${err.message}`);
  server.close(async () => {
    //exit our server
    disconnectDB();
    process.exit(0);
  });
});
