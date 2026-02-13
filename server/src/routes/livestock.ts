import { Router } from 'express'

const router = Router()

router.get('/', async (req, res) => {
    res.json({ message: 'Get all livestock' })
})

router.post('/', async (req, res) => {
    res.json({ message: 'Create livestock' })
})

router.put('/:id', async (req, res) => {
    res.json({ message: 'Update livestock' })
})

router.delete('/:id', async (req, res) => {
    res.json({ message: 'Delete livestock' })
})

export default router
