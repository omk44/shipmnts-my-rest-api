const User = require("../models/User");

const createRate = async (req, res) => {
  try {
    req.body={type,fromLocation,toLocation,validFrom,validTo,price,currency,transitDay};

    const rate = req.body;

   if(type!=='BUY'||'SELL')
    res.status(400).json({message:'type must be either BUY or SELL'});

    if(price<0)
    res.status(400).json({message:'price must be greater than 0'});

    if(transitDay<0)
    res.status(400).json({message:'transitDays must be greater than 0'});

    res.status(201).json({  status: 'success',body:'rate' });

  } catch (err) {
    res.status(500).json({ message: 'Something went wrong, please try again'});  }
  
};

const createSearch = async (req, res) => {
  try {
    req.body={fromLocation,toLocation,validFrom};

    const ratesrch = req.body;

   

    res.status(201).json({  status: 'success',body:'ratesrch' });

  } catch (err) {
    res.status(500).json({ message: 'Something went wrong, please try again'});  }
  
};



module.exports = {
    createRate,
    createSearch,
};