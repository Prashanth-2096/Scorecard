const express = require('express');
const router = express.Router();
const Externship = require('../models/externship'); // adjust path if needed

/**
 * @swagger
 * /externship:
 *   get:
 *     summary: Get all externship trainees
 *     responses:
 *       200:
 *         description: List of externship trainees
 */
router.get('/', async (req, res) => {
  try {
    const trainees = await Externship.find();
    res.status(200).json(trainees);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching trainees', error: error.message });
  }
});

/**
 * @swagger
 * /externship/trainee-ids:
 *   get:
 *     summary: Get all trainee IDs
 *     tags:
 *       - Externship
 *     description: Fetches and returns all trainee IDs from the externship collection.
 *     responses:
 *       200:
 *         description: Successfully retrieved trainee IDs
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: string
 *               example: ["B2T221", "B2T222", "B2T223"]
 *       500:
 *         description: Failed to fetch trainee IDs
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Error fetching trainee IDs
 *                 error:
 *                   type: string
 *                   example: Some error message
 */


router.get('/trainee-ids', async (req, res) => {
  try {
    const trainees = await Externship.find({}, 'Trainee_ID');
    const ids = trainees.map(t => t.Trainee_ID);
    res.status(200).json(ids);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching trainee IDs', error: error.message });
  }
});

/**
 * @swagger
 * /externship:
 *   post:
 *     summary: Add multiple externship trainees
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: array
 *             items:
 *               type: object
 *               properties:
 *                 Trainee_ID:
 *                   type: string
 *                   example: "B1T001"
 *                 Name:
 *                   type: string
 *                   example: "John Doe"
 *                 Batch:
 *                   type: number
 *                   example: 1
 *                 SQL_1:
 *                   type: number
 *                   example: 45
 *                 SQL_2:
 *                   type: number
 *                   example: 42
 *                 SQL_3:
 *                   type: number
 *                   example: 39
 *                 Python_1:
 *                   type: number
 *                   example: 34
 *                 Python_2:
 *                   type: number
 *                   example: 31
 *                 Python_3:
 *                   type: number
 *                   example: 28
 *                 Week_1:
 *                   $ref: '#/components/schemas/WeekData'
 *                 Week_2:
 *                   $ref: '#/components/schemas/WeekData'
 *                 Week_3:
 *                   $ref: '#/components/schemas/WeekData'
 *                 Week_4:
 *                   $ref: '#/components/schemas/WeekData'
 *     responses:
 *       201:
 *         description: Trainees added successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   _id:
 *                     type: string
 *                   Trainee_ID:
 *                     type: string
 *                   Name:
 *                     type: string
 *                   Batch:
 *                     type: number
 *                 example:
 *                   - _id: "665feca68b63c2bc10cd3d3a"
 *                     Trainee_ID: "B1T001"
 *                     Name: "John Doe"
 *                     Batch: 1
 *       400:
 *         description: Bad request or validation error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Error inserting trainees"
 *                 error:
 *                   type: string
 *                   example: "E11000 duplicate key error collection"
 *                 details:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       index:
 *                         type: number
 *                       code:
 *                         type: number
 *                       errmsg:
 *                         type: string
 *                   example:
 *                     - index: 0
 *                       code: 11000
 *                       errmsg: "E11000 duplicate key error collection: test.externships index: Trainee_ID_1 dup key: { Trainee_ID: \"B1T001\" }"
 *
 * components:
 *   schemas:
 *     WeekData:
 *       type: object
 *       properties:
 *         Curiosity:
 *           type: string
 *           example: "Met"
 *         Resilience:
 *           type: string
 *           example: "Met"
 *         Initiative:
 *           type: string
 *           example: "Below"
 *         Accountability:
 *           type: string
 *           example: "Met"
 *         Punctuality:
 *           type: string
 *           example: "Met"
 *         Discipline:
 *           type: string
 *           example: "Below"
 *         Analytical_Thinking:
 *           type: string
 *           example: "Met"
 *         Situational_Awareness:
 *           type: string
 *           example: "Below"
 *         Effective_Communication:
 *           type: string
 *           example: "Met"
 *         Problem_Solving_Skills:
 *           type: string
 *           example: "Met"
 *         Comments:
 *           type: string
 *           example: "Shows good resilience"
 *         Interviewer_name:
 *           type: string
 *           example: "Jane Smith"
 */


router.post('/', async (req, res) => {
  let trainees = req.body;

  if (!Array.isArray(trainees)) {
    return res.status(400).json({ message: 'Request body should be an array of trainee objects.' });
  }

  // Ensure week fields have proper default values if not provided
  trainees = trainees.map(trainee => ({
    ...trainee,
    Week_1: trainee.Week_1 || {},
    Week_2: trainee.Week_2 || {},
    Week_3: trainee.Week_3 || {},
    Week_4: trainee.Week_4 || {}
  }));

  try {
    const savedTrainees = await Externship.insertMany(trainees, { ordered: false });
    res.status(201).json(savedTrainees);
  } catch (error) {
    const isDuplicateKey = error.code === 11000 || (error.writeErrors && error.writeErrors.some(e => e.code === 11000));
    const message = isDuplicateKey
      ? 'One or more trainee records already exist. Duplicate Trainee_ID found.'
      : 'Error inserting trainees';

    res.status(400).json({
      message,
      error: error.message,
      details: error.writeErrors || null
    });
  }
});


/**
 * @swagger
 * /externship:
 *   put:
 *     summary: Update weekly data for existing trainees
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: array
 *             items:
 *               type: object
 *               properties:
 *                 Trainee_ID:
 *                   type: string
 *                 Week:
 *                   type: string
 *                   enum: [Week_1, Week_2, Week_3, Week_4]
 *                 Data:
 *                   $ref: '#/components/schemas/WeekData'
 *     responses:
 *       200:
 *         description: Updates applied successfully
 *       400:
 *         description: Bad request or validation error
 *       500:
 *         description: Server error
 */
router.put('/', async (req, res) => {
  const updates = req.body;

  if (!Array.isArray(updates)) {
    return res.status(400).json({ message: 'Body must be an array of updates.' });
  }

  try {
    const results = await Promise.all(updates.map(async update => {
      const { Trainee_ID, Week, Data } = update;

      if (!Trainee_ID || !Week || !Data) return { Trainee_ID, status: 'Skipped - Incomplete data' };

      const updated = await Externship.findOneAndUpdate(
        { Trainee_ID },
        { $set: { [Week]: Data } },
        { new: true }
      );

      if (updated) {
        return { Trainee_ID, status: 'Updated' };
      } else {
        return { Trainee_ID, status: 'Not found' };
      }
    }));

    res.status(200).json({ message: 'Update complete', results });
  } catch (error) {
    res.status(500).json({ message: 'Error updating trainees', error: error.message });
  }
});


module.exports = router;
