const mongoose = require('mongoose');
const {
  calculatePunctuality,
  calculateRating,
  calculateTechSkills1,
  calculateTechSkills2
} = require('../utils/scoreCalculators');

const traineeSchema = new mongoose.Schema({
Emp_ID: { type: String, required: true, unique: true },
Employee_Name: { type: String, required: true },
Email_ID: { type: String, required: true,unique:true } ,
Punctuality: { type: Number, default: null },
Team_Work_Collaboration: { type: Number,default: null },
Communication: { type: Number, default: null},
Flexibility_Adaptability: { type: Number, default: null },
Technical_Skills_1: { type: Number, default: null },
Technical_Skills_2: { type: Number, default: null},
Feedback: { type: String },
Attendance :{ type: Number },
Leaves: { type: Number },
Diary_Entries: { type: Number },
muMedley_Activity: { type: Number },
Self_introduction: { type: Number },
Mock_Client_Call: { type: Number },
Excel_Flip: { type: Number },
SQL_Flip : { type: Number },
Advanced_Math_Concepts: { type: Number },
Decision_Science_Lifecycle: { type: Number },
Machine_Learning: { type: Number },
Web_Development: { type: Number },
Python_Quiz: { type: Number },
Sql_Quiz: { type: Number},
Excel_Quiz: { type: Number }, 
Supervised_Techniques: { type: Number }, 
Data_Analysis: { type: Number }, 
Web_Designing_Html_css_Js_: { type: Number },
Excel_Coding: {type: Number},
Python_Coding: { type: Number }
});

// Pre-save middleware to compute missing values
traineeSchema.pre('save', function (next) {
  if (this.Punctuality == null && this.Attendance != null) {
    this.Punctuality = calculatePunctuality(this.Attendance, this.Leaves);
  }
  if (this.Team_Work_Collaboration == null && this.muMedley_Activity != null){
    this.Team_Work_Collaboration = calculateRating(this.muMedley_Activity);
  }
  if (this.Communication == null && this.Self_introduction != null && this.Mock_Client_Call != null){
    this.Communication = calculateRating(this.Self_introduction, this.Mock_Client_Call);
  }
  if (this.Flexibility_Adaptability == null && this.Excel_Flip != null && this.SQL_Flip != null){
    this.Flexibility_Adaptability = calculateRating(this.Excel_Flip, this.SQL_Flip);
  }
  if (
    this.Technical_Skills_1 == null &&
    this.Advanced_Math_Concepts != null &&
    this.Decision_Science_Lifecycle != null &&
    this.Machine_Learning != null &&
    this.Web_Development != null &&
    this.Python_Quiz != null &&
    this.Sql_Quiz != null &&
    this.Excel_Quiz != null &&
    this.Supervised_Techniques != null &&
    this.Data_Analysis != null &&
    this.Web_Designing_Html_css_Js_ != null
  ) {
    this.Technical_Skills_1 = calculateTechSkills1(this.Advanced_Math_Concepts,
    this.Decision_Science_Lifecycle ,
    this.Machine_Learning ,
    this.Web_Development ,
    this.Python_Quiz ,
    this.Sql_Quiz ,
    this.Excel_Quiz ,
    this.Supervised_Techniques ,
    this.Data_Analysis ,
    this.Web_Designing_Html_css_Js_ ,)
  }
  if (this.Technical_Skills_2 == null && this.Excel_Coding != null && this.Python_Coding != null){
    this.Technical_Skills_2 = calculateTechSkills2(this.Excel_Coding, this.Python_Coding);
  }
  // Add similar logic for other computed fields here...

  next();
});
 

module.exports = mongoose.model('PMTrainee', traineeSchema);