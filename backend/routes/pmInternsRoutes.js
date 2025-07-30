const express = require('express');
const router = express.Router();
const PMTrainee = require('../models/pminterns');


/**
 * @swagger
 * /Trainees/interns:
 *   get:
 *     summary: Get all PM trainees-
 *     parameters:
 *       - in: query
 *         name: sortColumn
 *         schema:
 *           type: string
 *         description: Column to sort by
 *       - in: query
 *         name: sortDirection
 *         schema:
 *           type: string
 *           enum: [asc, desc]
 *         description: Sort direction (asc or desc)
 *     responses:
 *       200:
 *         description: List of PM trainees
 */
router.get('/interns', async (req, res) => {
  try {
    const { sortColumn, sortDirection } = req.query;

    // Construct sort options dynamically
    const sortOptions = {};
    if (sortColumn && sortDirection) {
      sortOptions[sortColumn] = sortDirection === 'asc' ? 1 : -1;
    }

    const trainees = await PMTrainee.find().sort(sortOptions);
    res.json(trainees);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/**
 * @swagger
 * /Trainees/interns:
 *   post:
 *     summary: Add multiple employees
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: array
 *             items:
 *               type: object
 *               properties:
 *                 Emp_ID:
 *                   type: string
 *                 Employee_Name:
 *                   type: string
 *                 Email_ID:
 *                   type: string
 *                 Feedback:
 *                   type: string
 *                 Attendance:
 *                   type: integer
 *                 Leaves:
 *                   type: integer
 *                 Diary_Entries:
 *                   type: integer
 *                 muMedley_Activity:
 *                   type: integer
 *                 Self_introduction:
 *                   type: integer
 *                 Mock_Client_Call:
 *                   type: integer
 *                 Excel_Flip:
 *                   type: integer
 *                 SQL_Flip:
 *                   type: number
 *                 Advanced_Math_Concepts:
 *                   type: integer
 *                 Decision_Science_Lifecycle:
 *                   type: integer
 *                 Machine_Learning:
 *                   type: integer
 *                 Web_Development:
 *                   type: integer
 *                 Python_Quiz:
 *                   type: integer
 *                 Sql_Quiz:
 *                   type: integer
 *                 Excel_Quiz:
 *                   type: integer
 *                 Supervised_Techniques:
 *                   type: integer
 *                 Data_Analysis:
 *                   type: integer
 *                 Web_Designing_Html_css_Js_:
 *                   type: number
 *                 Excel_Coding:
 *                   type: integer
 *                 Python_Coding:
 *                   type: integer
 *             example:
 *               - Emp_ID: "T11233"
 *                 Employee_Name: "Abhudaya"
 *                 Email_ID: "abhudaya.example@gmail.com"
 *                 Feedback: "Excellent"
 *                 Attendance: 56
 *                 Leaves: 2
 *                 Diary_Entries: 9
 *                 muMedley_Activity: 36
 *                 Self_introduction: 14
 *                 Mock_Client_Call: 20
 *                 Excel_Flip: 0
 *                 SQL_Flip: 15.5
 *                 Advanced_Math_Concepts: 17
 *                 Decision_Science_Lifecycle: 4
 *                 Machine_Learning: 7
 *                 Web_Development: 9
 *                 Python_Quiz: 15
 *                 Sql_Quiz: 19
 *                 Excel_Quiz: 17
 *                 Supervised_Techniques: 11
 *                 Data_Analysis: 14
 *                 Web_Designing_Html_css_Js_: 24.9
 *                 Excel_Coding: 12
 *                 Python_Coding: 6
 *               - Emp_ID: "T6789"
 *                 Employee_Name: "Abhi"
 *                 Email_ID: "Abhi.example@gmail.com"
 *                 Feedback: "Excellent"
 *                 Attendance: 37
 *                 Leaves: 2
 *                 Diary_Entries: 9
 *                 muMedley_Activity: 36
 *                 Self_introduction: 14
 *                 Mock_Client_Call: 20
 *                 Excel_Flip: 0
 *                 SQL_Flip: 15.5
 *                 Advanced_Math_Concepts: 17
 *                 Decision_Science_Lifecycle: 4
 *                 Machine_Learning: 7
 *                 Web_Development: 9
 *                 Python_Quiz: 15
 *                 Sql_Quiz: 19
 *                 Excel_Quiz: 17
 *                 Supervised_Techniques: 11
 *                 Data_Analysis: 14
 *                 Web_Designing_Html_css_Js_: 24.9
 *                 Excel_Coding: 12
 *                 Python_Coding: 6
 *     responses:
 *       201:
 *         description: PM Trainee created
 */

router.post('/interns', async (req, res) => {
  const trainees = req.body;

  if (!Array.isArray(trainees)) {
    return res.status(400).json({ message: 'Request body should be an array of trainee objects.' });
  }

  try {
    const savedTrainees = [];

    for (const traineeData of trainees) {
      const trainee = new PMTrainee(traineeData);
      const saved = await trainee.save(); // Triggers pre('save') middleware
      savedTrainees.push(saved);
    }

    res.status(201).json(savedTrainees);
  } catch (err) {
    res.status(400).json({
      message: 'Error inserting trainees',
      error: err.message,
      details: err.errors || null,
    });
  }
});


module.exports = router;
