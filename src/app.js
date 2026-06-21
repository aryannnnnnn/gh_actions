'use strict';

const express = require('express');

/**
 * Build the Express application.
 * Kept separate from server.js so tests can import the app
 * without actually binding to a network port.
 */
function createApp() {
  const app = express();
  app.use(express.json());

  // Simple in-memory store so there's something to test.
  const todos = [];
  let nextId = 1;

  // Health check — handy for Docker/Kubernetes readiness probes.
  app.get('/health', (_req, res) => {
    res.json({ status: 'ok', uptime: process.uptime() });
  });

  // Version info — useful for verifying a deployment.
  app.get('/version', (_req, res) => {
    res.json({
      version: process.env.APP_VERSION || 'dev',
      commit: process.env.GIT_COMMIT || 'unknown',
    });
  });

  app.get('/', (_req, res) => {
    res.json({ message: 'Hello from the GitHub Actions playground 🚀' });
  });

  app.get('/todos', (_req, res) => {
    res.json(todos);
  });

  app.post('/todos', (req, res) => {
    const { title } = req.body || {};
    if (!title || typeof title !== 'string') {
      return res.status(400).json({ error: 'title is required' });
    }
    const todo = { id: nextId++, title, done: false };
    todos.push(todo);
    return res.status(201).json(todo);
  });

  return app;
}

module.exports = { createApp };
