const mongoose = require('mongoose');
const Flight = require('./models/Flight'); // putanja do Flight modela
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(async () => {
    console.log('MongoDB connected');

    const flights = [
      { flightNumber: "BG001", departure: "Beograd", arrival: "London", date: "2026-02-01", time: "15:30", price: 150, seatsAvailable: 100 },
      { flightNumber: "PA002", departure: "Paris", arrival: "New York", date: "2026-02-05", time: "10:00", price: 300, seatsAvailable: 200 },
      { flightNumber: "BE003", departure: "Berlin", arrival: "Tokyo", date: "2026-02-10", time: "08:00", price: 450, seatsAvailable: 150 },
      { flightNumber: "MA004", departure: "Madrid", arrival: "Dubai", date: "2026-02-12", time: "12:00", price: 250, seatsAvailable: 180 },
      { flightNumber: "RO005", departure: "Rim", arrival: "Lisabon", date: "2026-02-15", time: "09:00", price: 120, seatsAvailable: 80 },
      { flightNumber: "LN006", departure: "London", arrival: "Beograd", date: "2026-02-20", time: "16:00", price: 150, seatsAvailable: 100 },
      { flightNumber: "NY007", departure: "New York", arrival: "Paris", date: "2026-02-22", time: "11:00", price: 300, seatsAvailable: 200 },
      { flightNumber: "TK008", departure: "Tokyo", arrival: "Berlin", date: "2026-02-25", time: "07:00", price: 450, seatsAvailable: 150 },
      { flightNumber: "DB009", departure: "Dubai", arrival: "Madrid", date: "2026-02-28", time: "14:00", price: 250, seatsAvailable: 180 },
      { flightNumber: "LS010", departure: "Lisabon", arrival: "Rim", date: "2026-03-01", time: "10:00", price: 120, seatsAvailable: 80 }
    ];

    await Flight.insertMany(flights);
    console.log('Flights added!');
    mongoose.disconnect();
  })
  .catch(err => console.log(err));