// models/jobModel.js
const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
    job_id: { type: String, required: true, unique: true }, // From JSearch API
    title: { type: String, required: true },
    company_name: { type: String },
    location: { type: String },
    description: { type: String },
    job_apply_link: { type: String },
    job_posted_at_datetime_utc: { type: Date }
}, { timestamps: true });

module.exports = mongoose.model('Job', jobSchema);