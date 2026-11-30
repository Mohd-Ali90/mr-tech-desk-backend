const router = require('express').Router()
const verifyToken = require('../middleware/verifyToken')
const ticketController = require('../controllers/ticket.controller')
const {standardLimiter} = require('../middleware/rateLimiters')
const checkRole = require('../middleware/checkRole')



router.post('/', verifyToken, standardLimiter, ticketController.createTicket)

router.get('/', verifyToken, checkRole.checkTech, ticketController.getAllTickets)

router.get('/:ticketId', verifyToken , ticketController.getOneTicket)

router.put('/:ticketId', verifyToken, checkRole.checkTech , ticketController.updateOneTicket)

router.delete('/:ticketId', verifyToken, ticketController.deleteOneTicket)

router.post('/:ticketId/replies', verifyToken, standardLimiter, ticketController.createOneReply)


router.delete('/:ticketId/replies/:replyId', verifyToken, ticketController.deleteOneReply)

router.get('/my-tickets', verifyToken , ticketController.getMyTickets)

module.exports = router