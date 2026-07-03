const mongoose = require('mongoose');

const connectionSchema = new mongoose.Schema(
  {
    // define fields here during the round
    current_user_id:{
        type:String,
        required:true,
        ref:'User',
        
    },
    to_user_id:{
        type:String,
        required:true,
        ref:'User',
    }

    
  },
  { timestamps: true }
);

module.exports = mongoose.model('Connection', connectionSchema);