import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import dotenv from 'dotenv'
import authRouter from './routes/auth.js'
import flocksRouter from './routes/flocks.js'
import dailyRecordsRouter from './routes/daily-records.js'
import cropsRouter from './routes/crops.js'
import livestockRouter from './routes/livestock.js'
import inventoryRouter from './routes/inventory.js'
import aiRouter from './routes/ai.js'
import financialRecordsRouter from './routes/financial-records.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(helmet())
app.use(cors())
app.use(express.json())

// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'ok', message: 'Farmmy API is running!' })
})

// Routes
app.use('/api/auth', authRouter)
app.use('/api/flocks', flocksRouter)
app.use('/api/flocks', dailyRecordsRouter)
app.use('/api/crops', cropsRouter)
app.use('/api/livestock', livestockRouter)
app.use('/api/inventory', inventoryRouter)
app.use('/api/ai', aiRouter)
app.use('/api/financials', financialRecordsRouter)

// Error handling
app.use((err: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
    console.error(err.stack)
    res.status(500).json({ error: 'Something went wrong!' })
})

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`)
    console.log(`🌱 Farmmy API ready for requests`)
    // Server restarted
})
