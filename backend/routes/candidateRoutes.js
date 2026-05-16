const express = require('express');
const Candidate = require('../models/Candidate');
const router = express.Router();

// 1. Add Candidate
router.post('/', async (req, res) => {
    try {
        const candidate = new Candidate(req.body);
        await candidate.save();
        res.status(201).json(candidate);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// 2. Get All Candidates
router.get('/', async (req, res) => {
    try {
        const candidates = await Candidate.find().sort({ createdAt: -1 });
        res.json(candidates);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
