const mongoose = require('mongoose');

const issueSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    email: { type: String, required: true },
    contactNo: { type: String, required: true },
    userId: { type: String, required: true },
    resolved: { type: Boolean, default: false },
    visibleToSupervisor: { type: Boolean, default: true }, // Visible to supervisor
    visibleToUser: { type: Boolean, default: true }, // Visible to user
});

module.exports = mongoose.model('Issue', issueSchema);
