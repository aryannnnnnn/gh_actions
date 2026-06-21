'use strict';

const { test } = require('node:test');
const assert = require('node:assert');
const request = require('supertest');
const { createApp } = require('../src/app');

const app = createApp();

test('GET /health returns ok', async () => {
  const res = await request(app).get('/health');
  assert.strictEqual(res.status, 200);
  assert.strictEqual(res.body.status, 'ok');
});

test('GET / returns a greeting', async () => {
  const res = await request(app).get('/');
  assert.strictEqual(res.status, 200);
  assert.match(res.body.message, /GitHub Actions/);
});

test('GET /todos starts empty', async () => {
  const res = await request(app).get('/todos');
  assert.strictEqual(res.status, 200);
  assert.ok(Array.isArray(res.body));
});

test('POST /todos creates a todo', async () => {
  const res = await request(app).post('/todos').send({ title: 'learn actions' });
  assert.strictEqual(res.status, 201);
  assert.strictEqual(res.body.title, 'learn actions');
  assert.strictEqual(res.body.done, false);
  assert.ok(typeof res.body.id === 'number');
});

test('POST /todos rejects missing title', async () => {
  const res = await request(app).post('/todos').send({});
  assert.strictEqual(res.status, 400);
  assert.ok(res.body.error);
});
