const Reservation = require('../models/Reservation');
const Flight = require('../models/Flight');

// Kreiranje rezervacije
exports.createReservation = async (req, res) => {
  try {
    const { flightId, seats } = req.body;

    const flight = await Flight.findById(flightId);
    if (!flight) return res.status(404).json({ message: 'Let ne postoji' });

    // Kreiraj rezervaciju vezanu za korisnika
    const reservation = await Reservation.create({
      user: req.user.id,
      flight: flightId,
      seats,
      totalPrice: seats * flight.price
    });

    res.status(201).json(reservation);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Greška na serveru' });
  }
};

// Dohvati sve rezervacije trenutnog korisnika
exports.getReservations = async (req, res) => {
  try {
    const reservations = await Reservation.find({ user: req.user.id })
      .populate('flight'); // popuni podatke o letu

    res.json(reservations);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Greška na serveru' });
  }
};

// Brisanje rezervacije (samo svoje)
exports.deleteReservation = async (req, res) => {
  try {
    const { id } = req.params;
    const reservation = await Reservation.findById(id);

    if (!reservation) return res.status(404).json({ message: 'Rezervacija ne postoji' });

    if (reservation.user.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Nemate dozvolu da obrišete ovu rezervaciju' });
    }

    await reservation.deleteOne();
    res.json({ message: 'Rezervacija uspešno obrisana' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Greška na serveru' });
  }
};