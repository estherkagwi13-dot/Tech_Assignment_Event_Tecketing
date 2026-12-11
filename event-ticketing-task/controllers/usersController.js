import database from '../database.js'
import databse from  '../database.js'
const users=database.users
let nextId=Math.max(...users.map((u)=>u.id))+1

//get all users
export const getAllUser=(req,res)=>{
    return res.json(users)
}
//get 1 user
export const getUserProfile=(req, res)=>{
    const id=req.params.id
    const user=users.find((u)=>u.id===Number(id))
    if(!user){
        return res.status(404).json({error:'No user with that id!'})
    }
    return res.json(user)
}
//add user
export const addUser=(req,res)=>{
    const{id,name,email}=req.body
    if(!name || !email){
        return res.status(404).json({error:'All fields are required!'})
    }
    const newUser={
        id:nextId++,
        name,
        email
    }
    users.push(newUser)
    return res.status(201).json({
        message:'New user added successfully!',
        users
    })
}
//update user
export const updateUser=(req,res)=>{
    const id=req.params.id
    const{newName,NewEmail}=req.body
    const user=users.find((u)=>u.id===Number(id))
     if(!user){
        return res.status(404).json({error:'No user!'})
    }
    if(newName){
        user.name=newName
    }
    if(NewEmail){
        user.email=NewEmail
    }
    return res.json(users)

}
//delete user
export  const deleteUser=(req,res)=>{
    const userId=req.params.id
    const userIndex=users.findIndex((user)=>user.id===Number(userId))
    if(userIndex===-1){
        return res.status(404).json({error:'User not found!'})
    }
    const deletedUser=users.splice(userIndex,1)

    return res.json({
        message:'User Deleted Successfully',
        user:deletedUser[0]
    })
}