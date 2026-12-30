import Incident from '../models/Incident.js';

export async function dashboardStats(req, res) {
  const userId = req.user._id;
  const [total, open, inProgress, resolved, critical, statusRows, priorityRows, recent] = await Promise.all([
    Incident.countDocuments({ createdBy: userId }),
    Incident.countDocuments({ createdBy: userId, status: 'Open' }),
    Incident.countDocuments({ createdBy: userId, status: 'In Progress' }),
    Incident.countDocuments({ createdBy: userId, status: 'Resolved' }),
    Incident.countDocuments({ createdBy: userId, priority: 'Critical' }),
    Incident.aggregate([{ $match: { createdBy: userId } }, { $group: { _id: '$status', count: { $sum: 1 } } }]),
    Incident.aggregate([{ $match: { createdBy: userId } }, { $group: { _id: '$priority', count: { $sum: 1 } } }]),
    Incident.find({ createdBy: userId }).sort('-createdAt').limit(5).lean()
  ]);
  res.json({
    success: true,
    message: 'Dashboard statistics retrieved',
    data: {
      total, open, inProgress, resolved, critical,
      statusDistribution: statusRows.map((row) => ({ name: row._id, value: row.count })),
      priorityDistribution: priorityRows.map((row) => ({ name: row._id, value: row.count })),
      recent
    }
  });
}
