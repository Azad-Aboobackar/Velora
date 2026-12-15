import {describe,it,expect} from 'vitest';
import request from 'supertest';
import app from '../server.js';

describe('VELORA API',()=>{it('returns health status',async()=>{const res=await request(app).get('/api/health');expect(res.status).toBe(200);expect(res.body.status).toBe('ok')});it('rejects unauthenticated account access',async()=>{const res=await request(app).get('/api/auth/me');expect(res.status).toBe(401)});});
