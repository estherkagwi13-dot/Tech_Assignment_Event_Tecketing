import express from 'express'
import chalk from 'chalk'
//import routes
import usersRoutes from './routes/usersRoutes.js'
import eventsRoutes from './routes/eventsRoutes.js'


const app=express()

app.use(express.json())//middleware

//routes
app.use('/users',usersRoutes)
app.use('/events',eventsRoutes)



app.get ('/health',(req, res)=>{
    res.json({status:'ok'})
})
//server creation
app.listen(3008, () => {
  //console.log(chalk.green.bold(`Server running on http://localhost:${PORT}`));
  console.log(chalk.green.bold('Server is running on http://localhost:3008'))
});