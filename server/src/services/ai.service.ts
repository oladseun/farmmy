import { GoogleGenerativeAI } from '@google/generative-ai'

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '')

export async function getFarmingAdvice(prompt: string): Promise<string> {
    try {
        const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' })

        const systemPrompt = `You are an expert agricultural AI assistant helping farmers manage their farms. 
    Provide practical, actionable advice about crops, livestock, pest control, and farm management.
    Keep responses concise and helpful.`

        const result = await model.generateContent(`${systemPrompt}\n\nUser question: ${prompt}`)
        const response = await result.response
        return response.text()
    } catch (error) {
        console.error('Gemini API error:', error)
        throw new Error('Failed to get AI response')
    }
}

export async function analyzeCropHealth(cropData: any): Promise<string> {
    try {
        const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' })

        const prompt = `Analyze this crop data and provide health recommendations:
    Crop: ${cropData.name}
    Field: ${cropData.field}
    Planted: ${cropData.plantedDate}
    Current Health: ${cropData.health}%
    Status: ${cropData.status}
    
    Provide specific recommendations for improving crop health and yield.`

        const result = await model.generateContent(prompt)
        const response = await result.response
        return response.text()
    } catch (error) {
        console.error('Gemini API error:', error)
        throw new Error('Failed to analyze crop health')
    }
}
