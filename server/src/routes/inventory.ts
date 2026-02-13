import { Router } from 'express'

const router = Router()

router.get('/', async (req, res) => {
    res.json({ message: 'Get all inventory items' })
})

router.post('/', async (req, res) => {
    res.json({ message: 'Create inventory item' })
})

router.put('/:id', async (req, res) => {
    res.json({ message: 'Update inventory item' })
})

router.delete('/:id', async (req, res) => {
    res.json({ message: 'Delete inventory item' })
})

export default router
