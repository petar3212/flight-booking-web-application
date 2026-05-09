const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');


exports.register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password) 
      return res.status(400).json({ message: 'Sva polja su obavezna' });

    const userExists = await User.findOne({ email });
    if (userExists) 
      return res.status(400).json({ message: 'Email već postoji' });

  
    const user = await User.create({ 
      name, 
      email, 
      password, 
      role: role || 'user'
    });

    res.status(201).json({ 
      user: { id: user._id, name: user.name, email: user.email, role: user.role } 
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Greška na serveru' });
  }
};


exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) 
      return res.status(400).json({ message: 'Sva polja su obavezna' });

    const user = await User.findOne({ email });
    if (!user) 
      return res.status(400).json({ message: 'Pogrešan email ili lozinka' });

  
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) 
      return res.status(400).json({ message: 'Pogrešan email ili lozinka' });

    
    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });

    res.json({ 
      token, 
      user: { id: user._id, name: user.name, email: user.email, role: user.role } 
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Greška na serveru' });
  }
};


exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) return res.status(404).json({ message: 'Korisnik ne postoji' });
    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Greška na serveru' });
  }
};