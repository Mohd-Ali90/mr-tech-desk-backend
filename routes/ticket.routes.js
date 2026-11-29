const router = require('express').Router()
const verifyToken = require('../middleware/verifyToken')
const ticketController = require('../controllers/ticket.controller')
const checkRole = require('../middleware/checkRole')
const {standardLimiter} = require('../middleware/rateLimiters')

router.post('/', verifyToken, standardLimiter, ticketController.createTicket)

router.get('/', checkRole.checkTech, ticketController.getAllTickets)

router.get('/:ticketId', verifyToken , ticketController.getOneTicket)

router.put('/:ticketId', checkRole.checkTech , verifyToken , ticketController.updateOneTicket)

router.delete('/:ticketId', verifyToken, ticketController.deleteOneTicket)

router.post('/:ticketId/replies', verifyToken, standardLimiter, ticketController.createOneReply)


router.delete('/:ticketId/replies/:replyId', verifyToken, ticketController.deleteOneReply)

router.get('/my-tickets', verifyToken , ticketController.getMyTickets)

module.exports = router