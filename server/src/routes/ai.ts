import { Router } from 'express'
import { getFarmingAdvice, analyzeCropHealth } from '../services/ai.service.js'

const router = Router()

// Get farming advice from AI
router.post('/chat', async (req, res) => {
    try {
        const { message } = req.body

        if (!message) {
            return res.status(400).json({ error: 'Message is required' })
        }

        const response = await getFarmingAdvice(message)
        res.json({ response })
    } catch (error) {
        console.error('AI chat error:', error)
        res.status(500).json({ error: 'Failed to get AI response' })
    }
})

// Analyze crop health
router.post('/analyze-crop', async (req, res) => {
    try {
        const cropData = req.body

        const analysis = await analyzeCropHealth(cropData)
        res.json({ analysis })
    } catch (error) {
        console.error('Crop analysis error:', error)
        res.status(500).json({ error: 'Failed to analyze crop' })
    }
})

export default router
