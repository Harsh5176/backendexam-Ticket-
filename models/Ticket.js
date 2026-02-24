const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema({
    authorName: {
        type: String
    },
    authorRole: {
        type: String,
        enum: ["Manager", "Support", "User"]
    },
    comment: {
        type: String
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const statusLogSchema = new mongoose.Schema({
    oldStatus: {
        type: String,
        enum: ["Open", "In Progress", "Resolved", "Closed"]
    },
    newStatus: {
        type: String,
        enum: ["Open", "In Progress", "Resolved", "Closed"]
    },
    changedBy: {
        name: {
            type: String
        },
        role: {
            type: String,
            enum: ["Manager", "Support", "User"]
        }
    },
    changedAt: {
        type: Date,
        default: Date.now
    }
});

const ticketSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    status: {
        type: String,
        enum: ["Open", "In Progress", "Resolved", "Closed"],
        default: "Open"
    },

    priority: {
        type: String,
        enum: ["Low", "Medium", "High"],
        default: "Medium"
    },

    createdBy: {
        name: {
            type: String
        },
        role: {
            type: String,
            enum: ["Manager", "Support", "User"]
        }
    },

    assignedTo: {
        name: {
            type: String
        },
        role: {
            type: String,
            enum: ["Manager", "Support", "User"]
        }
    },

    comments: [commentSchema],

    statusLogs: [statusLogSchema]

},

);

module.exports = mongoose.model("Ticket", ticketSchema);