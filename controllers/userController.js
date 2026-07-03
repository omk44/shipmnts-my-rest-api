const User = require("../models/User");

const createUser = async (req, res) => {
  try {
    req.body={name,email}

    const user = req.body;

    if((!name) && !email)
    res.status(400).json({ message:'name and email are required' });


    const email_val = await User.find(req.params.id,email)
    if(email)
    res.status(409).json({message :'A user with this email already exists'});

    res.status(201).json({  status: 'success',body:'user' });

  } catch (err) {
    res.status(500).json({ message: 'Something went wrong, please try again'});  }
  
};


module.exports = {
  createUser,
};