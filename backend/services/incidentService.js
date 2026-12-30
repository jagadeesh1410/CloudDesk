import Counter from '../models/Counter.js';

export async function generateIncidentId() {
  const year = new Date().getUTCFullYear();
  const key = `incident-${year}`;
  const counter = await Counter.findOneAndUpdate(
    { key },
    { $inc: { sequence: 1 } },
    { returnDocument: 'after', upsert: true, setDefaultsOnInsert: true }
  );
  return `CD-${year}-${String(counter.sequence).padStart(5, '0')}`;
}
