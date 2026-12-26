const mongoose = require('mongoose');

const teamMemberSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    role: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    avatar: {
        type: String
    },
    status: {
        type: String,
        default: 'offline',
        enum: ['online', 'away', 'offline']
    },
    department: {
        type: String,
        default: 'General'
    }
}, { timestamps: true });

module.exports = mongoose.model('TeamMember', teamMemberSchema);
