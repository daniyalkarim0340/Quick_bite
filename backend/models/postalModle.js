import mongoose from 'mongoose';
const postalCodeSchema = new mongoose.Schema({
    code: {
        type: String,
        unique:true,
        required: true,
    }
})

// Create a model from the schema
const PostalCode = mongoose.model("PostalCode", postalCodeSchema);
export { PostalCode }