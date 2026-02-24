const express = require("express");
const router = express.Router();

const {
    createTicket,
    getAllTickets,
    getTicketById,
    updateTicket,
    deleteTicket
} = require("../controllers/ticketController");

const { verifyToken, authorizeRoles } = require("../middlewares/authMiddleware");


// Create Ticket
router.post("/", verifyToken, createTicket);

// Get All Tickets
router.get("/", verifyToken, getAllTickets);

// Get Single Ticket
router.get("/:id", verifyToken, getTicketById);

// Update Ticket
router.put("/:id", verifyToken, updateTicket);

// Delete Ticket (Only Manager)
router.delete("/:id", verifyToken, authorizeRoles("Manager"), deleteTicket);

module.exports = router;