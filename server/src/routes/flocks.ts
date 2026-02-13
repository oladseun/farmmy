import express, { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { z } from 'zod';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();
const prisma = new PrismaClient();

// Validation schemas
const createFlockSchema = z.object({
    name: z.string().min(2),
    type: z.enum(['BROILER', 'LAYER', 'BREEDER']),
    breed: z.string().optional(),
    initialCount: z.number().int().positive(),
    ageInWeeks: z.number().int().min(0).optional(),
    placementDate: z.string().datetime().or(z.date()), // Accepts ISO string or Date object
    imageUrl: z.string().url().optional(),
});

const updateFlockSchema = createFlockSchema.partial().extend({
    currentCount: z.number().int().min(0).optional(),
    status: z.enum(['ACTIVE', 'SOLD', 'ARCHIVED']).optional(),
});

// Middleware to ensure user is authenticated
router.use(authenticateToken);

// Create new flock
router.post('/', async (req: Request, res: Response) => {
    try {
        const validatedData = createFlockSchema.parse(req.body);
        const userId = req.user!.userId;

        const flock = await prisma.flock.create({
            data: {
                name: validatedData.name,
                type: validatedData.type,
                breed: validatedData.breed,
                initialCount: validatedData.initialCount,
                currentCount: validatedData.initialCount,
                ageInWeeks: validatedData.ageInWeeks ?? 0,
                placementDate: new Date(validatedData.placementDate as string),
                imageUrl: validatedData.imageUrl,
                userId,
            },
        });

        res.status(201).json(flock);
    } catch (error) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ error: error.errors });
        }
        console.error('Create flock error:', error);
        const message = error instanceof Error ? error.message : 'Failed to create flock';
        res.status(500).json({ error: message });
    }
});

// Get all flocks for current user
router.get('/', async (req: Request, res: Response) => {
    try {
        const userId = req.user!.userId;
        const { status } = req.query;

        const whereClause: any = { userId };
        if (status) {
            whereClause.status = status;
        }

        const flocks = await prisma.flock.findMany({
            where: whereClause,
            orderBy: { placementDate: 'desc' },
        });

        res.json(flocks);
    } catch (error) {
        console.error('Get flocks error:', error);
        res.status(500).json({ error: 'Failed to get flocks' });
    }
});

// Get single flock details
router.get('/:id', async (req: Request, res: Response) => {
    try {
        const userId = req.user!.userId;
        const { id } = req.params;

        const flock = await prisma.flock.findFirst({
            where: { id, userId },
        });

        if (!flock) {
            return res.status(404).json({ error: 'Flock not found' });
        }

        res.json(flock);
    } catch (error) {
        console.error('Get flock details error:', error);
        res.status(500).json({ error: 'Failed to get flock details' });
    }
});

// Update flock
router.put('/:id', async (req: Request, res: Response) => {
    try {
        const userId = req.user!.userId;
        const { id } = req.params;
        const validatedData = updateFlockSchema.parse(req.body);

        // Verify ownership first
        const existingFlock = await prisma.flock.findFirst({
            where: { id, userId },
        });

        if (!existingFlock) {
            return res.status(404).json({ error: 'Flock not found' });
        }

        const updatedFlock = await prisma.flock.update({
            where: { id },
            data: validatedData,
        });

        res.json(updatedFlock);
    } catch (error) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ error: error.errors });
        }
        console.error('Update flock error:', error);
        res.status(500).json({ error: 'Failed to update flock' });
    }
});

// Delete/Archive flock (Only Admin or Owner can delete)
// For MVP, we'll allow User to delete their own flocks
router.delete('/:id', async (req: Request, res: Response) => {
    try {
        const userId = req.user!.userId;
        const { id } = req.params;

        // Verify ownership
        const existingFlock = await prisma.flock.findFirst({
            where: { id, userId },
        });

        if (!existingFlock) {
            return res.status(404).json({ error: 'Flock not found' });
        }

        await prisma.flock.delete({
            where: { id },
        });

        res.status(204).send();
    } catch (error) {
        console.error('Delete flock error:', error);
        res.status(500).json({ error: 'Failed to delete flock' });
    }
});

export default router;
