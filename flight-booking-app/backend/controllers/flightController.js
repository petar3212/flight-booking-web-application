const Flight = require('../models/Flight');


exports.createFlight = async (req, res) => {
  try {
    const flight = await Flight.create(req.body);
    res.status(201).json(flight);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Greška pri dodavanju leta' });
  }
};


exports.getFlights = async (req, res) => {
  try {
    const flights = await Flight.find();
    res.json(flights);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Greška pri dohvaćanju letova' });
  }
};