import express from 'express'; // Import the Express library to create a web server

const app = express(); // Create an instance of the Express application


app.listen(3000, () => { // Start the server and listen on port 3000    
  console.log('Server is corriendo en el puerto 3000');
});