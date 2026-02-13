import { Router } from 'express'

const router = Router()

// Get all crops
router.get('/', async (req, res) => {
    // TODO: Implement with Prisma
    res.json({ message: 'Get all crops' })
})

// Create crop
router.post('/', async (req, res) => {
    // TODO: Implement with Prisma
    res.json({ message: 'Create crop' })
})

// Update crop
router.put('/:id', async (req, res) => {
    // TODO: Implement with Prisma
    res.json({ message: 'Update crop' })
})

// Delete crop
router.delete('/:id', async (req, res) => {
    // TODO: Implement with Prisma
    res.json({ message: 'Delete crop' })
})

export default router
