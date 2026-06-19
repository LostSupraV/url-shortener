import mongoose from "mongoose";

// Making a schema for the short URL model
const shortUrlSchema = new mongoose.Schema({
    full_url:{type:String, required:true},
    short_url:{type:String, required:true, unique:true},
    clicks:{type:Number, default:0},
    user_id:{type:mongoose.Schema.Types.ObjectId, ref:"User"},
});

// Creating a model for the short URL schema
const ShortUrlModel = mongoose.model("ShortUrl", shortUrlSchema);

export default ShortUrlModel;