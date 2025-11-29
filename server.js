const express = require('express');
const app = express();
const port = 3000;

// 1. Health Check Endpoint
// Used by Kubernetes later to check if the app is alive
app.get('/', (req, res) => {
  res.send('Uber Trip Service is ONLINE. Ready for ride requests.');
});

// 2. Ride Request Endpoint
// Simulates a user tapping "Request Ride" on their phone
app.get('/request-ride', (req, res) => {
  // Logic to find a driver would go here
  res.json({
    message: 'Driver found!',
    driver_name: 'Arya Acharya',
    vehicle: 'Toyota Prius',
    eta: '4 mins',
    price_estimate: '$15.50'
  });
});

// Start the server
app.listen(port, () => {
  console.log(`Uber Trip Service listening at http://localhost:${port}`);
});