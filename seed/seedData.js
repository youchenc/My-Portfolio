import mongoose from "mongoose";
import config from "../config/config.js";

import Contact from "../server/models/Contact.model.js";
import Education from "../server/models/Education.model.js";
import Project from "../server/models/Project.model.js";
import User from "../server/models/User.model.js";

// Use Google DNS for MongoDB SRV lookup
import dns from "node:dns";
dns.setServers(["8.8.8.8"]);

//Contact data
const contacts = [
  {
    name: "Youchen Cheng",
    email: "chengyouchen2@gmail.com",
    message: "Portfolio contact",
  },
];

//Education data
const educations = [
  {
    title: "Technology & Programming Studies",
    firstname: "Youchen",
    lastname: "Cheng",
    email: "chengyouchen2@gmail.com",
    completion: new Date("2026-11-02"),
    description: "Developing practical skills in web application development, programming, databases, systems, networking, data visualization, and software development.",
  },
  {
    title: "Healthcare Background",
    firstname: "Youchen",
    lastname: "Cheng",
    email: "chengyouchen2@gmail.com",
    completion: new Date("2024-09-30"),
    description: "Experience working with healthcare information, medical data, project coordination, reports, and information systems.",
  },
];

//Project data
const projects = [
  {
    title: "Grandma's Kitchen",
    category: "Web Development",
    image: "/MyProjects/grandmas_kitchen.png",
    description:
      "A web project using HTML, CSS, and JavaScript, with search functionality and a focus on creating a practical user experience.",
    tags: ["HTML", "CSS", "JavaScript"],
  },
  {
    title: "Ontario Health Data Visualization",
    category: "Data Visualization",
    image: "/MyProjects/ontario_health_data.png",
    description:
      "A Tableau project exploring nursing data in Ontario, including regional comparisons, nurse types, age groups, gender, and yearly trends.",
    tags: ["Tableau", "Healthcare Data", "Visualization"],
  },
  {
    title: "AI in Canadian Healthcare",
    category: "AI / Healthcare",
    image: "/MyProjects/ai_in_canadian_healthcare.png",
    description:
      "Academic research exploring how AI can support clinical decision-making and healthcare workflows in Canada.",
    tags: ["AI", "Healthcare", "Research"],
  },
  {
    title: "More Projects Coming",
    category: "Programming",
    image: "/MyProjects/upload_later.png",
    description:
      "This space is ready for future React, Python, C#, database, networking, and other school projects.",
    tags: ["React", "Python", "C#", "Database"],
  }
];

//User data
const users = [
  {
    name: "Youchen",
    email: "chengyouchen2@gmail.com",
    password: "passwd123",
  },
  {
    name: "YouchenTest",
    email: "youchen@gmail.com",
    password: "youchen123",
  },
];

async function seedData() {
  try {
    await mongoose.connect(config.mongoUri);

    await Contact.insertMany(contacts);
    console.log("Contacts added!");

    await Education.insertMany(educations);
    console.log("Educations added!");

    await Project.insertMany(projects);
    console.log("Projects added!");

    // Create User documents individually
    for (const userData of users) {
      const user = new User(userData);
      await user.save();
    }

    console.log("Users added!");
    console.log("All seed data inserted successfully!");

  } catch (error) {
    console.error("Error inserting seed data:", error);
  } finally {
    await mongoose.connection.close();
  }
}

seedData();
