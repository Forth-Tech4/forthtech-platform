// seed.js
const mongoose = require('mongoose');
import PredefinedQuestion from "./models/predefineQuestion";
import Role from "./models/role";
const mongoURI = "mongodb+srv://vidhibarot255_db_user:q1zfzEWjM4qB696L@cluster0.b1wsjfo.mongodb.net/SchoolApp?retryWrites=true&w=majority"; 

const predefinedQuestions = [
  { questionText: "What was your favourite color?" },
  { questionText: "In what city were you born?" },
  { questionText: "What is your nick name?" },
  { questionText: "What was the name of your first school?" },
];
const roles = [
  { name: 'superadmin', permissions: ['all'] },
  { name: 'admin', permissions: ['create_category', 'edit_category', 'delete_category'] },
  { name: 'student', permissions: ['view_content', 'submit_assignments'] },
  { name: 'mentor', permissions: ['create_course', 'review_submissions', 'provide_feedback'] },
];

const seedDB = async () => {
  try {
    // Connect to the database
    await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB connected successfully.');

    // Optional: Clear existing questions to prevent duplicates on each run
    await PredefinedQuestion.deleteMany({});
    console.log('Existing predefined questions deleted.');
    await Role.deleteMany({});

    // Insert the new questions
    await PredefinedQuestion.insertMany(predefinedQuestions);
    console.log('Predefined questions inserted successfully!');
    await Role.insertMany(roles);

  } catch (err) {
    console.error('Error seeding the database:', err);
  } finally {
    // Disconnect from the database
    mongoose.disconnect();
    console.log('MongoDB disconnected.');
  }
};

seedDB();