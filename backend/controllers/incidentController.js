import mongoose from 'mongoose';
import Incident from '../models/Incident.js';
import { generateIncidentId } from '../services/incidentService.js';

function ownedFilter(req, extra = {}) {
  return { createdBy: req.user._id, ...extra };
}

export async function createIncident(req, res) {
  const incident = await Incident.create({
    ...req.body,
    incidentId: await generateIncidentId(),
    createdBy: req.user._id,
    resolvedAt: req.body.status === 'Resolved' ? new Date() : null
  });
  await incident.populate('createdBy', 'name email');
  res.status(201).json({ success: true, message: 'Incident created successfully', data: { incident } });
}

export async function listIncidents(req, res) {
  const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);
  const limit = Math.min(100, Math.max(1, Number.parseInt(req.query.limit, 10) || 10));
  const filter = ownedFilter(req);
  if (req.query.search) {
    const safe = req.query.search.trim().slice(0, 100).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    filter.$or = [
      { title: { $regex: safe, $options: 'i' } },
      { incidentId: { $regex: safe, $options: 'i' } }
    ];
  }
  for (const field of ['category', 'priority', 'status']) {
    if (req.query[field]) filter[field] = req.query[field];
  }
  const allowedSort = new Set(['createdAt', '-createdAt', 'updatedAt', '-updatedAt']);
  const sort = allowedSort.has(req.query.sort) ? req.query.sort : '-createdAt';
  const [incidents, totalRecords] = await Promise.all([
    Incident.find(filter).populate('createdBy', 'name email').sort(sort).skip((page - 1) * limit).limit(limit).lean(),
    Incident.countDocuments(filter)
  ]);
  res.json({
    success: true,
    message: 'Incidents retrieved',
    data: { incidents, pagination: { currentPage: page, pageSize: limit, totalRecords, totalPages: Math.ceil(totalRecords / limit) } }
  });
}

export async function getIncident(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ success: false, message: 'Invalid incident ID format' });
  const incident = await Incident.findOne(ownedFilter(req, { _id: req.params.id })).populate('createdBy', 'name email');
  if (!incident) return res.status(404).json({ success: false, message: 'Incident not found' });
  res.json({ success: true, message: 'Incident retrieved', data: { incident } });
}

export async function updateIncident(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ success: false, message: 'Invalid incident ID format' });
  const incident = await Incident.findOne(ownedFilter(req, { _id: req.params.id }));
  if (!incident) return res.status(404).json({ success: false, message: 'Incident not found' });
  const allowed = ['title', 'description', 'category', 'priority', 'status'];
  for (const field of allowed) if (req.body[field] !== undefined) incident[field] = req.body[field];
  if (incident.status === 'Resolved') {
    if (!incident.resolvedAt) incident.resolvedAt = new Date();
  } else {
    incident.resolvedAt = null;
  }
  await incident.save();
  await incident.populate('createdBy', 'name email');
  res.json({ success: true, message: 'Incident updated successfully', data: { incident } });
}

export async function deleteIncident(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ success: false, message: 'Invalid incident ID format' });
  const incident = await Incident.findOneAndDelete(ownedFilter(req, { _id: req.params.id }));
  if (!incident) return res.status(404).json({ success: false, message: 'Incident not found' });
  res.json({ success: true, message: 'Incident deleted successfully', data: {} });
}
