// seedPostalCodes.js
import mongoose from "mongoose";
import { PostalCode } from "./models/postalModle.js";

const availablePostcodes = [
  "74000", "54000", "44000", "46000", "25000",
  "87300", "60000", "38000", "71000", "51310", "15100"
];

mongoose.connect("mongodb+srv://akmalhussain:akmalhussain**77**@foodweb.itz9vvp.mongodb.net/?appName=foodWeb")
  .then(async () => {
    console.log("Connected to DB");
    for (const code of availablePostcodes) {
      const exists = await PostalCode.findOne({ code });
      if (!exists) {
        await PostalCode.create({ code });
      }
    }
    console.log("Postal codes seeded ✅");
    mongoose.disconnect();
  })
  .catch(err => console.error(err));