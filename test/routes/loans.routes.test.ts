import request from 'supertest';
import app from '../src/app';

describe('Loan Routes (No Auth)', () => {
  it('GET /api/v1/loans should return loans', async () => {
    const res = await request(app).get('/api/v1/loans');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('GET /api/v1/loans/1 should return loan by ID', async () => {
    const res = await request(app).get('/api/v1/loans/1');
    expect(res.status).toBe(200);
    expect(res.body.id).toBe('1');
  });
});
