const mongoose = require('mongoose');
const broadcastSchema = new mongoose.Schema({
  name: String,
  template: { type: mongoose.Schema.Types.ObjectId, ref: 'Template' },
  contacts: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Contact' }],
  type: {type:String, enum:['Broadcast','Campaign'], default:'Broadcast'},
  status: String, // sent / scheduled / partially_successful etc
  stats: {
    sent: {type:Number, default:0},
    delivered: {type:Number, default:0},
    read: {type:Number, default:0},
    success: {type:Number, default:0},
    failed: {type:Number, default:0}
  },
  scheduledAt: Date,
  createdAt: {type:Date, default:Date.now}
});
module.exports = mongoose.model('Broadcast', broadcastSchema);
