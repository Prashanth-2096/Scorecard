const mongoose = require('mongoose');

const weekSchema = {
  Curiosity: { type: String, default: null },
  Resilience: { type: String, default: null },
  Initiative: { type: String, default: null },
  Accountability: { type: String, default: null },
  Punctuality: { type: String, default: null},
  Discipline:{ type:String, default:null},
  Analytical_Thinking: { type: String, default: null },
  Situational_Awareness: { type: String, default: null },
  Effective_Communication: { type: String, default: null },
  Problem_Solving_Skills: { type: String, default: null },
  Comments:{ type:String, default:null },
  Interviewer_name:{ type:String, default:null }
};

const externshipSchema = new mongoose.Schema({
  Trainee_ID: { type: String, required: true, unique: true },
  Name: { type: String, required: true },
  Batch: { type: Number, required: true },
  SQL_1: { type: Number, default: null },
  SQL_2: { type: Number, default: null },
  SQL_3: { type: Number, default: null },
  Python_1: { type: Number, default: null },
  Python_2: { type: Number, default: null },
  Python_3: { type: Number, default: null },
  Week_1: { type: weekSchema, default: {} },
  Week_2: { type: weekSchema, default: {} },
  Week_3: { type: weekSchema, default: {} },
  Week_4: { type: weekSchema, default: {} }
});

module.exports = mongoose.model('Externship', externshipSchema);
