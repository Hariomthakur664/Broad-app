const express = require('express');
const Broadcast = require('../models/Broadcast');
const Contact = require('../models/Contact');
const Template = require('../models/Tamplate');
const router = express.Router();


router.post('/', async (req,res)=>{
  const { name, templateId, contactIds, scheduledAt } = req.body;
  const bc = await Broadcast.create({ name, template: templateId, contacts: contactIds, scheduledAt, status: scheduledAt ? 'scheduled' : 'sending' });
  
  if(!scheduledAt){
   
    let sent = 0, failed = 0;
    for(const id of contactIds){
      
      if(Math.random() < 0.1) failed++; else sent++;
      req.io.emit('broadcast-progress', { broadcastId: bc._id, sent, failed });
    }
    bc.stats.sent = sent;
    bc.stats.failed = failed;
    bc.status = failed ? 'partially_successful' : 'successful';
    await bc.save();
    return res.json(bc);
  } else {
    return res.json(bc);
  }
});

router.get('/:id/report', async (req,res)=>{
  const bc = await Broadcast.findById(req.params.id).populate('contacts').populate('template');
  if(!bc) return res.status(404).json({msg:'Not found'});
  res.json({ bc, contacts });
});

module.exports = router;
