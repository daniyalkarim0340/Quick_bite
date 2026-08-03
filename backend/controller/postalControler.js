
import { PostalCode } from "../models/postalModle.js";


export const checkPostcode = async (req, res) => {
    try {
        const { postal_code } = req.body; // match Postman body

        if (!postal_code) {
            return res.status(400).json({ message: "Please enter a postcode" });
        }

        const foundPostcode = await PostalCode.findOne({ code: postal_code }); // match Mongoose model field

        if (foundPostcode) {
            res.json({ available: true, message: "Delivery available in your area ✅" });
        } else {
            res.json({ available: false, message: "Sorry, not available ❌" });
        }
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};
