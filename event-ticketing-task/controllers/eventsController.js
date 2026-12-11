import database from '../database.js'
import databse from  '../database.js'
const events=database.events
let nextId=Math.max(...events.map((u)=>u.id))+1

//get all events
export const getAllEvents=(req,res)=>{
    return res.json(events)
}

//get 1 user
export const getEvent=(req, res)=>{
    const id=req.params.id
    const event=events.find((u)=>u.id===Number(id))
    if(!event){
        return res.status(404).json({error:'No event with that id!'})
    }
    return res.json(event)
}

//add event
export const addEvent=(req,res)=>{
    const{id,title,venue}=req.body
    if(!title || !venue){
        return res.status(404).json({error:'All fields are required!'})
    }
    const newEvent={
        id:nextId++,
        title,
        venue
    }
    events.push(newEvent)
    return res.status(201).json({
        message:'New Event added successfully!',
        events
    })
}
//update event
export const updateEvent=(req,res)=>{
    const id=req.params.id
    const{newTitle,NewVenue}=req.body
    const event=events.find((u)=>u.id===Number(id))
     if(!event){
        return res.status(404).json({error:'No event!'})
    }
    if(newTitle){
        event.title=newTitle
    }
    if(NewVenue){
        event.venue=NewVenue
    }
    return res.json(events)

}

//delete event
export  const deleteEvent=(req,res)=>{
    const eventId=req.params.id
    const eventIndex=events.findIndex((event)=>event.id===Number(eventId))
    if(eventIndex===-1){
        return res.status(404).json({error:'Event not found!'})
    }
    const deletedEvent=events.splice(eventIndex,1)

    return res.json({
        message:'Event Deleted Successfully',
        event:deletedEvent[0]
    })
}