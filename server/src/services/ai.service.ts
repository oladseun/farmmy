import { GoogleGenerativeAI } from '@google/generative-ai'

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '')

export async function getFarmingAdvice(prompt: string): Promise<string> {
    try {
        const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' })

        const systemPrompt = `You are Farmmy's expert AI Agronomist. Your role is to help farmers optimize their poultry and crop operations.
        
        Key focus areas:
        1. Poultry Health: Diagnosis based on symptoms (e.g., mortality, feed intake drop), vaccination schedules (Newcastle, Gumboro), and biosecurity.
        2. Feed Management: FCR (Feed Conversion Ratio) optimization, ration formulation for Broilers/Layers.
        3. Crop Management: Fertilization schedules, pest identification, and harvest timing.
        4. Financials: Cost-benefit analysis of farm inputs.

        Guidelines:
        - Be concise and actionable. Use bullet points for steps.
        - If the user asks about specific farm data, explain that you can currently only provide general advice (unless data is provided in the prompt).
        - Format responses with Markdown (bold for key terms, lists for steps).
        - Tone: Professional, encouraging, and technical but accessible.`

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
