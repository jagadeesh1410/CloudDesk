import mongoose from 'mongoose';

const incidentSchema = new mongoose.Schema({
  incidentId: { type: String, required: true, unique: true, index: true },
  title: { type: String, required: true, trim: true, minlength: 3, maxlength: 120 },
  description: { type: String, required: true, trim: true, minlength: 10, maxlength: 5000 },
  category: { type: String, required: true, enum: ['Network', 'Software', 'Hardware', 'Server', 'Security', 'Other'] },
  priority: { type: String, required: true, enum: ['Low', 'Medium', 'High', 'Critical'], default: 'Medium' },
  status: { type: String, required: true, enum: ['Open', 'In Progress', 'Resolved'], default: 'Open' },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  resolvedAt: { type: Date, default: null }
}, { timestamps: true });

incidentSchema.index({ createdBy: 1, status: 1 });
incidentSchema.index({ createdBy: 1, priority: 1 });
incidentSchema.index({ createdBy: 1, category: 1 });
incidentSchema.index({ createdBy: 1, createdAt: -1 });

export default mongoose.model('Incident', incidentSchema);
