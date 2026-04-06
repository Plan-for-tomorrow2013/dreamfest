import { describe, it, expect, beforeAll, beforeEach, afterAll } from 'vitest'
import request from 'supertest'

import { connection } from '../db/index.ts'
import server from '../server.ts'

beforeAll(async () => {
  await connection.migrate.latest()
})

beforeEach(async () => {
  await connection.seed.run()
})

afterAll(async () => {
  await connection.destroy()
})

describe('Deleting an Event', () => {
  it('can be deleted', async () => {
    const res = await request(server).delete('/api/v1/events/1')
    expect(res.status).toBe(204)

    const check = await request(server).get('/api/v1/events/1')
    expect(check.status).toBe(404)
  })

  it('returns a 404 if the event does not exist', async () => {
    const res = await request(server).delete('/api/v1/events/999')
    expect(res.status).toBe(404)
  })

  it('returns a 400 if the event id is not a number', async () => {
    const res = await request(server).delete('/api/v1/events/not-a-number')
    expect(res.status).toBe(400)
  })
})
