const Ticket = require('../models/Ticket')
const Reply = require('../models/Reply')

async function createTicket(req,res){
    try{
const {title, description, affectedDevice, severity, supportingLink, isApproved, status}=req.body
const newTicket = await Ticket.create({
    title,
    description,
    affectedDevice,
    severity,
    supportingLink,
    isApproved,
    status,
    author: req.user._id
})
res.status(201).json(newTicket)
}catch(err){
  console.log(err)
}
}

async function getMyTickets(req, res) {
  try {
    const authorId = req.user._id;

    if (!authorId) {
      return res.status(401).json({ message: 'Unauthorized: User not found' });
    }

    const myTickets = await Ticket.find({ author: authorId }).sort({ createdAt: -1 });

    res.status(200).json(myTickets);
  } catch (err) {
    console.error('Error fetching tickets:', err);
    res.status(500).json({ message: 'Server error while retrieving tickets' });
  }
}

async function getAllTickets(req,res){
    try {
    const allTickets = await Ticket.find().populate('author')
    res.status(200).json(allTickets)
    }catch(err){
    console.log(err)
    }
}

async function getOneTicket(req,res){
    try{
   const oneTicket= await Ticket.findById(req.params.ticketId).populate('author')
   if(!oneTicket){
     return res.status(404).json({message:'Ticket Not Found.'})
   }
   const replies = await Reply.find({ticket: req.params.ticketId}).populate('author')
   res.status(200).json({ticket:oneTicket, replies: replies})
    }catch(err){
   console.log(err)
    }
}

async function updateOneTicket(req,res){
try{
const foundTicket = await Ticket.findById(req.params.ticketId)

if(!foundTicket){
    return res.status(404).json({message:'Ticket Not Found.'})
}

// if(!foundTicket.author.equals(req.user._id)){
//     return res.status(403).json({message:'You Are Not Permitted to Modify This Ticket'})
// }

const updatedTicket = await Ticket.findByIdAndUpdate(req.params.ticketId,{
    title: req.body.title,
    description: req.body.description,
    affectedDevice: req.body.affectedDevice,
    severity: req.body.severity,
    supportingLink: req.body.supportingLink,
    isApproved: req.body.isApproved,
    status: req.body.status
},{returnDocument: 'after',runValidators:true})
 res.status(200).json(updatedTicket)
}catch(err){
console.log(err)
}
}

async function deleteOneTicket(req,res){
    try{
        const foundTicket = await Ticket.findById(req.params.ticketId)

        if(!foundTicket){
            return res.status(404).json({message:'Ticket Not Found.'})
        }

        if(foundTicket.author.equals(req.user._id) || req.user.role==="tech" ){
            // return res.status(403).json({message:'You Are Not Permitted to Delete This Ticket.'})
          const deletedTicket = await Ticket.findByIdAndDelete(req.params.ticketId)
        res.sendStatus(204)
        }

         
        // const deletedTicket = await Ticket.findByIdAndDelete(req.params.ticketId)
        // res.sendStatus(204)
        

    }catch(err){
        console.log(err)
    }
}

async function createOneReply(req,res){
    try{
    const createdReply = await Reply.create({
        text:req.body.text,
        author: req.user._id,
        ticket: req.params.ticketId
    })
    res.status(200).json(createdReply)
    }catch(err){
    console.log(err)
    }
}

async function deleteOneReply(req,res){
    try{
     const foundReply = await Reply.findById(req.params.replyId)
     if(!foundReply){
       return res.status(404).json({message:'Reply Not Found.'})
     }
  
   if(!foundReply.author.equals(req.user._id)){
    return res.status(403).json({message:'You Are Not Permitted to Delete This Reply.'})
   }

   const deletedReply = await Reply.findByIdAndDelete(req.params.replyId)
   res.sendStatus(204)
    }catch(err){
    console.log(err)
    }
}



module.exports = {
    createTicket,
    getAllTickets,
    getOneTicket,
    updateOneTicket,
    deleteOneTicket,
    createOneReply,
    deleteOneReply,
    getMyTickets
}