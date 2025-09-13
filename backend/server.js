import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import connectdb from './config/db.js'
import user from './routes/userRoutes.js'
import income from './routes/incomeRoutes.js'
import expense from './routes/expenseRoutes.js'
import dashboard from './routes/dashboradRoutes.js'

dotenv.config()
const port = process.env.PORT

const app = express()

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true,
}))

app.use(express.json())

// user
app.use('/api/user', user)

// income
app.use('/api/income', income)

// expense
app.use('/api/expense', expense)

// dashboard
app.use('/api/dashboard', dashboard)

connectdb()


app.listen(port, () => {
    console.log('server run on port:', port);

})