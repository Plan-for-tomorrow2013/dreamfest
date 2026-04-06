import express from 'express'

import { validateDay } from './helpers.ts'

import * as db from '../db/index.ts'

const router = express.Router()

router.post('/', async (req, res, next) => {
  try {
    const { name, description, time, locationId } = req.body
    const day = validateDay(req.body.day)
    const [id] = await db.addNewEvent(name, description, time, day, locationId)
    const url = `/api/v1/events/${id}`
    res.setHeader('Location', url)
    res.status(201).json({ location: url })
  } catch (e) {
    next(e)
  }
})

router.delete('/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id)

    if (isNaN(id)) {
      return res.sendStatus(400)
    }

    const deletedCount = await db.deleteEvent(id)

    if (deletedCount === 0) {
      return res.sendStatus(404)
    }

    res.sendStatus(204)
  } catch (e) {
    next(e)
  }
})

router.get('/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id)
    const event = await db.getEventById(id)

    if (!event) {
      return res.sendStatus(404)
    }

    res.json(event)
  } catch (e) {
    next(e)
  }
})

router.patch('/:id', async (req, res, next) => {
  try {
    const { name, description, time } = req.body
    const id = Number(req.params.id)
    const day = validateDay(req.body.day)
    const locationId = Number(req.body.locationId)

    await db.updateEvent(id, name, description, time, day, locationId)

    res.sendStatus(204)
  } catch (e) {
    next(e)
  }
})

export default router
