import express from 'express'
import { getAllEvents,getEvent,addEvent,updateEvent,deleteEvent } from '../controllers/eventsController.js'
const route = express.Router()

//endpoints
route.get('/all-events',getAllEvents)
route.get('/:id',getEvent)
route.post('/add-event',addEvent)
route.put('/update/:id',updateEvent)
route.delete('/delete/:id',deleteEvent)

export default route