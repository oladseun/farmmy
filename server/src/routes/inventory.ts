import express, { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { z } from 'zod';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();
const prisma = new PrismaClient();

// Validation schemas
const createInventorySchema = z.object({
    name: z.string().min(2),
    category: z.string().min(1),
    quantity: z.number().int().min(0),
    unit: z.string().min(1),
    status: z.string().optional().default('In Stock'),
});

const updateInventorySchema = createInventorySchema.partial();

// Middleware to ensure user is authenticated
router.use(authenticateToken);

// Get all inventory items for current user
router.get('/', async (req: Request, res: Response) => {
    try {
        const userId = req.user!.userId;
        const { category, status } = req.query;

        const whereClause: any = { userId };
        if (category) whereClause.category = category;
        if (status) whereClause.status = status;

        const items = await prisma.inventoryItem.findMany({
            where: whereClause,
            orderBy: { createdAt: 'desc' },
        });

        res.json(items);
    } catch (error) {
        console.error('Get inventory error:', error);
        res.status(500).json({ error: 'Failed to get inventory items' });
    }
});

// Get single inventory item
router.get('/:id', async (req: Request, res: Response) => {
    try {
        const userId = req.user!.userId;
        const { id } = req.params;

        const item = await prisma.inventoryItem.findFirst({
            where: { id, userId },
        });

        if (!item) {
            return res.status(404).json({ error: 'Inventory item not found' });
        }

        res.json(item);
    } catch (error) {
        console.error('Get inventory item error:', error);
        res.status(500).json({ error: 'Failed to get inventory item' });
    }
});

// Create inventory item
router.post('/', async (req: Request, res: Response) => {
    try {
        const validatedData = createInventorySchema.parse(req.body);
        const userId = req.user!.userId;

        const item = await prisma.inventoryItem.create({
            data: {
                ...validatedData,
                userId,
            },
        });

        res.status(201).json(item);
    } catch (error) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ error: error.errors });
        }
        console.error('Create inventory error:', error);
        const message = error instanceof Error ? error.message : 'Failed to create inventory item';
        res.status(500).json({ error: message });
    }
});

// Update inventory item
router.put('/:id', async (req: Request, res: Response) => {
    try {
        const userId = req.user!.userId;
        const { id } = req.params;
        const validatedData = updateInventorySchema.parse(req.body);

        // Verify ownership
        const existing = await prisma.inventoryItem.findFirst({
            where: { id, userId },
        });

        if (!existing) {
            return res.status(404).json({ error: 'Inventory item not found' });
        }

        const updated = await prisma.inventoryItem.update({
            where: { id },
            data: validatedData,
        });

        res.json(updated);
    } catch (error) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ error: error.errors });
        }
        console.error('Update inventory error:', error);
        res.status(500).json({ error: 'Failed to update inventory item' });
    }
});

// Delete inventory item
router.delete('/:id', async (req: Request, res: Response) => {
    try {
        const userId = req.user!.userId;
        const { id } = req.params;

        // Verify ownership
        const existing = await prisma.inventoryItem.findFirst({
            where: { id, userId },
        });

        if (!existing) {
            return res.status(404).json({ error: 'Inventory item not found' });
        }

        await prisma.inventoryItem.delete({
            where: { id },
        });

        res.status(204).send();
    } catch (error) {
        console.error('Delete inventory error:', error);
        res.status(500).json({ error: 'Failed to delete inventory item' });
    }
});

export default router;
