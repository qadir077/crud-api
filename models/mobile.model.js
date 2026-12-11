const mongoose = require("mongoose");



const mobileSchema = new mongoose.Schema({
   name: {
      type: String,
      required: [true, "Please enter mobile name"],
      trim: true,
   },
   price: {
      type: Number,
      required: [true, "Please enter mobile price"],
      trim: true,
   },
   description: {
      type: String,
      required: [true, "Please enter mobile description"],
      trim: true,
   },
   brand: {
      type: String,
      required: [true, "Please enter mobile brand"],
      trim: true,
   },
   imageUrl: {
      type: String,
      required: [true, "Please enter mobile image URL"],
      trim: true,
   }
},

 {
   timestamps: true,
 }
);

const Mobile = mongoose.model("Mobile", mobileSchema);

module.exports = Mobile;