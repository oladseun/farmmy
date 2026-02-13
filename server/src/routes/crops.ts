import express, { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { z } from 'zod';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();
const prisma = new PrismaClient();

// Validation schemas
const createCropSchema = z.object({
    name: z.string().min(2),
    field: z.string().min(1),
    plantedDate: z.string().datetime().or(z.string().regex(/^\d{4}-\d{2}-\d{2}$/)),
    status: z.enum(['Planted', 'Growing', 'Harvested', 'Failed']).default('Planted'),
    health: z.number().int().min(0).max(100).default(100),
});

const updateCropSchema = createCropSchema.partial();

// All routes require authentication
router.use(authenticateToken);

// Create crop
router.post('/', async (req: Request, res: Response) => {
    try {
        const data = createCropSchema.parse(req.body);
        const userId = req.user!.userId;

        const crop = await prisma.crop.create({
            data: {
                name: data.name,
                field: data.field,
                plantedDate: new Date(data.plantedDate),
                status: data.status ?? 'Planted',
                health: data.health ?? 100,
                userId,
            },
        });

        res.status(201).json(crop);
    } catch (error) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ error: error.errors });
        }
        console.error('Create crop error:', error);
        const message = error instanceof Error ? error.message : 'Failed to create crop';
        res.status(500).json({ error: message });
    }
});

// Get all crops for current user
router.get('/', async (req: Request, res: Response) => {
    try {
        const userId = req.user!.userId;
        const { status } = req.query;

        const whereClause: any = { userId };
        if (status) whereClause.status = status;

        const crops = await prisma.crop.findMany({
            where: whereClause,
            orderBy: { plantedDate: 'desc' },
        });

        res.json(crops);
    } catch (error) {
        console.error('Get crops error:', error);
        res.status(500).json({ error: 'Failed to get crops' });
    }
});

// Get single crop
router.get('/:id', async (req: Request, res: Response) => {
    try {
        const userId = req.user!.userId;
        const { id } = req.params;

        const crop = await prisma.crop.findFirst({
            where: { id, userId },
        });

        if (!crop) {
            return res.status(404).json({ error: 'Crop not found' });
        }

        res.json(crop);
    } catch (error) {
        console.error('Get crop error:', error);
        res.status(500).json({ error: 'Failed to get crop' });
    }
});

// Update crop
router.put('/:id', async (req: Request, res: Response) => {
    try {
        const userId = req.user!.userId;
        const { id } = req.params;
        const data = updateCropSchema.parse(req.body);

        const existing = await prisma.crop.findFirst({
            where: { id, userId },
        });
        if (!existing) {
            return res.status(404).json({ error: 'Crop not found' });
        }

        const updateData: any = { ...data };
        if (data.plantedDate) {
            updateData.plantedDate = new Date(data.plantedDate);
        }

        const crop = await prisma.crop.update({
            where: { id },
            data: updateData,
        });

        res.json(crop);
    } catch (error) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ error: error.errors });
        }
        console.error('Update crop error:', error);
        res.status(500).json({ error: 'Failed to update crop' });
    }
});

// Delete crop
router.delete('/:id', async (req: Request, res: Response) => {
    try {
        const userId = req.user!.userId;
        const { id } = req.params;

        const existing = await prisma.crop.findFirst({
            where: { id, userId },
        });
        if (!existing) {
            return res.status(404).json({ error: 'Crop not found' });
        }

        await prisma.crop.delete({ where: { id } });
        res.status(204).send();
    } catch (error) {
        console.error('Delete crop error:', error);
        res.status(500).json({ error: 'Failed to delete crop' });
    }
});

export default router;
