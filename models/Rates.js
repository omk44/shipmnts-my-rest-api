const { Decimal128, Int32 } = require('mongodb');
const mongoose = require('mongoose');

const rateSchema = new mongoose.Schema(
  {
    // define fields here during the round
    type: {
      type:String,
      required:true,
    },
    fromLocation:{
      type:String,
      required:true,
    },
    toLocation:{
        type:String,
        required:true,
    },
    validFrom:{
        type:Date,
        reuired:true,
    },
    validTo:{
        type:Date,
        reuired:true,
    },
    price:{
        type:Number,
        required:true,
    },
    currency:{
        type:String,
        required:true,
    },
    transitDay:{
        type:Int32,
        required:true,
    }


    
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);