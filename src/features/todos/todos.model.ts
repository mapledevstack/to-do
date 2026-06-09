import mongoose from "mongoose"

const todoSchema = new mongoose.Schema({
  content: {
    type: String,
    required: true,
    minLength: 1
  },

  done: {
    type: Boolean,
    default: false
  }
})

export const Todos = mongoose.model("Todo", todoSchema) 
