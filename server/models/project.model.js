import mongoose from "mongoose";

const ProjectSchema = new mongoose.Schema({
  title: {
    type: String,
    trim: true,
    required: "Project title is required",
  },
  category: {
    type: String,
    trim: true,
    required: "Category is required",
  },
  image: {
    type: String,
    trim: true,
    required: "Image string is required",
  },
  description: {
    type: String,
    trim: true,
    required: "Description is required",
  },
  tags: {
    type: [String],
    default: [],
    required: "Tags are required",
  }
});

export default mongoose.model("Project", ProjectSchema);
