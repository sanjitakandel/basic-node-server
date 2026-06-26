//express stores the function and when the function run it gives  all the things that express can do
const express = require("express");
// app contains all the power of express
const app = express();
const port = 3000;
// use=> is a method used to add middleware to an Express application.
// Middleware is software that processes a request before sending the response.
app.use((req,res,next)=>{
console.log("here runs the middleware");
next();
// next() passes control to the next middleware or route.
})
app.use((req, res, next) => {
  console.log("here runs the middleware again ");
  next();
  
});
//creating the routes
// app.method(route,request handler always a function )=> format
app.get("/", (req, res) => {
  res.send("Hello from meee");
});
app.get('/profiles',(req,res,next) => {
   return next( new Error("something is error"))
})
app.get("/profile", (req, res) => {
  res.send("learning the basic express.js setup");
});
//error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send("Something broke!");
});
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});


