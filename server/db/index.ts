import knexFile from './knexfile.js'
import knex from 'knex'
import type { Location, LocationData } from '../../models/Location.ts'
import type { Event, EventWithLocation, EventData } from '../../models/Event.ts'

type Environment = 'production' | 'test' | 'development'

const environment = (process.env.NODE_ENV || 'development') as Environment
const config = knexFile[environment]
export const connection = knex(config)

export async function getAllLocations() {
  return await connection('locations').select('*')
}

export async function getLocationById(id: number | string) {
  return await connection('locations').where('id', id).select('*').first()
}

export async function updateLocation(
  id: number | string,
  name: string,
  description: string,
) {
  return await connection('locations')
    .where('id', id)
    .update({ name, description })
}

export async function getEventsByDay(day: string) {
  return await connection('events')
    .where('day', day)
    .join('locations', 'events.location_id', 'locations.id')
    .select(
      'events.id',
      'events.day',
      'events.time',
      'events.name as eventName',
      'events.description',
      'locations.name as locationName',
    )
}

export async function addNewEvent(
  name: string,
  description: string,
  time: string,
  day: string,
  location_id: number,
) {
  return await connection('events').insert({
    name,
    description,
    time,
    day,
    location_id,
  })
}

export async function deleteEvent(id: number) {
  return await connection('events').where('id', id).delete()
}

export async function getEventById(id: number) {
  return await connection('events')
    .where('id', id)
    .select(
      'id',
      'name',
      'description',
      'time',
      'day',
      'location_id as locationId',
    )
    .first()
}

export async function updateEvent(
  id: number,
  name: string,
  description: string,
  time: string,
  day: string,
  locationId: number,
) {
  return await connection('events').where('id', id).update({
    name,
    description,
    time,
    day,
    location_id: locationId,
  })
}
