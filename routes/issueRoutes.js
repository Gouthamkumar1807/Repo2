
const express = require('express');
const router = express.Router();
const Issue = require('../models/issueModel'); // Assuming you have an Issue model


router.post('/resolve', async (req, res) => {
    try {
        const { issueId } = req.body;
        const issue = await Issue.findByIdAndUpdate(issueId, { resolved: true }, { new: true });
        if (!issue) {
            return res.status(404).send('Issue not found');
        }
        res.send({ message: 'Issue marked as resolved.', issue });
    } catch (error) {
        console.error(error);
        res.status(500).send('Failed to resolve issue.');
    }
});


router.get('/userIssues/:userId', async (req, res) => {
    try {
        const userId = req.params.userId;
        const issues = await Issue.find({ userId, visibleToUser: true });
        res.send(issues);
    } catch (error) {
        console.error(error);
        res.status(500).send('Failed to fetch user issues.');
    }
});


router.delete('/delete/:issueId/:role', async (req, res) => {
    try {
        const { issueId, role } = req.params;

        // Update visibility based on the role
        const update = role === 'supervisor'
            ? { visibleToSupervisor: false }
            : { visibleToUser: false };

        const issue = await Issue.findByIdAndUpdate(issueId, update, { new: true });
        if (!issue) {
            return res.status(404).send('Issue not found');
        }

        res.send({ message: 'Issue visibility updated.', issue });
    } catch (error) {
        console.error(error);
        res.status(500).send('Failed to update issue visibility.');
    }
});


router.get('/all', async (req, res) => {
    try {
        const issues = await Issue.find({ visibleToSupervisor: true });
        res.send(issues);
    } catch (error) {
        console.error(error);
        res.status(500).send('Failed to fetch issues.');
    }
});



module.exports = router;
