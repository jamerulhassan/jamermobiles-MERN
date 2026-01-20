import mongoose from "mongoose";

const mobileSchema = new mongoose.Schema({
    brand: {
      type: String,
      required: true,
      enum: ["samsung", "vivo", "oppo", "apple", "oneplus", "poco", "realme"]
    },

    mobileName: {
      type: String,
      required: true,
      trim: true
    },

    mobileImage: {
      type: String,
      required: true
    },

    mobilePrice: {
      type: String,
      required: true
    },

    mobileRamRom: {
      type: String,
      required: true
    },

    mobileBattery: {
      type: String,
      required: true
    },

    mobileCamera: {
      type: String,
      required: true
    },

    mobileOs: {
      type: String,
      required: true
    },

    mobileResolution: {
      type: String,
      required: true
    }
})

export const Mobile = mongoose.model("items", mobileSchema);