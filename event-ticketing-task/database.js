import fs from 'fs'
//path(inbuilt)it builds paths safely
import path, { dirname } from 'path'
//built-in url module
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)

const __dirname = path.dirname(__filename)

const dbfilepath = path.join(__dirname, 'db.json')

const database = JSON.parse(fs.readFileSync(dbfilepath, 'utf-8'))

export default database 

