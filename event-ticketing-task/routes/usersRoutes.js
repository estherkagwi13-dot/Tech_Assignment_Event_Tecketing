import express from 'express'
import { addUser, deleteUser, getAllUser, getUserProfile } from '../controllers/usersController.js'
const route = express.Router()

//endpoints
route.get('/all-users',getAllUser)
route.get('/:id',getUserProfile)
route.post('/add-user',addUser)
route.delete('/delete/:id',deleteUser)

export default route