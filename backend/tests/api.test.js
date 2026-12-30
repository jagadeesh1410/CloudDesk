import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import request from 'supertest';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import app from '../app.js';
import User from '../models/User.js';
import Incident from '../models/Incident.js';

let mongo;

beforeAll(async () => {
  process.env.JWT_SECRET = 'test_secret_for_isolated_tests_only';
  process.env.JWT_EXPIRES_IN = '1d';
  process.env.CLIENT_URL = 'http://localhost:5173';
  process.env.NODE_ENV = 'test';
  mongo = await MongoMemoryServer.create();
  await mongoose.connect(mongo.getUri());
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongo.stop();
});

async function registerAgent(agent, name = 'Test User') {
  const response = await agent.post('/api/auth/register').send({
    name,
    email: `${name.toLowerCase().replace(' ', '.')}@example.com`,
    password: 'password123'
  });
  return response;
}

describe('CloudDesk API', () => {
  it('registers and authenticates a user', async () => {
    const agent = request.agent(app);
    const response = await registerAgent(agent);
    expect(response.status).toBe(201);
    expect(response.body.data.user.email).toBe('test.user@example.com');
    expect(response.headers['set-cookie'][0]).toContain('HttpOnly');

    const me = await agent.get('/api/auth/me');
    expect(me.status).toBe(200);
  });

  it('rejects duplicate email registration', async () => {
    const response = await request(app).post('/api/auth/register').send({
      name: 'Duplicate User',
      email: 'test.user@example.com',
      password: 'password123'
    });
    expect(response.status).toBe(409);
  });

  it('creates, lists, updates and deletes an owned incident', async () => {
    const agent = request.agent(app);
    await agent.post('/api/auth/register').send({ name: 'Incident User', email: 'incident@example.com', password: 'password123' });
    const created = await agent.post('/api/incidents').send({
      title: 'Network outage',
      description: 'The office network is unavailable.',
      category: 'Network',
      priority: 'Critical',
      status: 'Open'
    });
    expect(created.status).toBe(201);
    expect(created.body.data.incident.incidentId).toMatch(/^CD-\d{4}-\d{5}$/);

    const list = await agent.get('/api/incidents').query({ search: 'Network', category: 'Network' });
    expect(list.status).toBe(200);
    expect(list.body.data.incidents).toHaveLength(1);

    const id = created.body.data.incident._id;
    const updated = await agent.put(`/api/incidents/${id}`).send({
      title: 'Network outage',
      description: 'The office network is unavailable.',
      category: 'Network',
      priority: 'Critical',
      status: 'Resolved'
    });
    expect(updated.status).toBe(200);
    expect(updated.body.data.incident.resolvedAt).not.toBeNull();

    const deleted = await agent.delete(`/api/incidents/${id}`);
    expect(deleted.status).toBe(200);
  });

  it('isolates incidents between users', async () => {
    const first = request.agent(app);
    const second = request.agent(app);
    await first.post('/api/auth/register').send({ name: 'First User', email: 'first@example.com', password: 'password123' });
    await second.post('/api/auth/register').send({ name: 'Second User', email: 'second@example.com', password: 'password123' });
    const created = await first.post('/api/incidents').send({
      title: 'Private server issue',
      description: 'A private server service is unavailable.',
      category: 'Server',
      priority: 'High',
      status: 'Open'
    });
    const id = created.body.data.incident._id;
    const forbiddenView = await second.get(`/api/incidents/${id}`);
    expect(forbiddenView.status).toBe(404);
  });

  it('protects APIs and returns dashboard statistics', async () => {
    const unauthenticated = await request(app).get('/api/dashboard/stats');
    expect(unauthenticated.status).toBe(401);

    const agent = request.agent(app);
    await agent.post('/api/auth/register').send({ name: 'Dashboard User', email: 'dashboard@example.com', password: 'password123' });
    const stats = await agent.get('/api/dashboard/stats');
    expect(stats.status).toBe(200);
    expect(stats.body.data.total).toBe(0);
  });

  it('rejects invalid incident IDs and fields', async () => {
    const agent = request.agent(app);
    await agent.post('/api/auth/register').send({ name: 'Validation User', email: 'validation@example.com', password: 'password123' });
    const invalidId = await agent.get('/api/incidents/not-an-id');
    expect(invalidId.status).toBe(400);
    const invalid = await agent.post('/api/incidents').send({ title: 'x', description: 'x', category: 'Unknown', priority: 'Urgent', status: 'Nope' });
    expect(invalid.status).toBe(400);
  });
});
