const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    // define fields here during the round
    
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);