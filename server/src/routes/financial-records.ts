import express, { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { z } from 'zod';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();
const prisma = new PrismaClient();

// Validation schemas
const createRecordSchema = z.object({
    type: z.enum(['INCOME', 'EXPENSE']),
    amount: z.number().positive(),
    category: z.string().min(1),
    date: z.string().datetime().or(z.string().regex(/^\d{4}-\d{2}-\d{2}$/)),
    description: z.string().optional(),
});

const updateRecordSchema = createRecordSchema.partial();

// All routes require authentication
router.use(authenticateToken);

// Create financial record
router.post('/', async (req: Request, res: Response) => {
    try {
        const data = createRecordSchema.parse(req.body);
        const userId = req.user!.userId;

        const record = await prisma.financialRecord.create({
            data: {
                type: data.type,
                amount: data.amount,
                category: data.category,
                date: new Date(data.date),
                description: data.description,
                userId,
            },
        });

        res.status(201).json(record);
    } catch (error) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ error: error.errors });
        }
        console.error('Create financial record error:', error);
        res.status(500).json({ error: 'Failed to create financial record' });
    }
});

// Get all financial records (with filters)
router.get('/', async (req: Request, res: Response) => {
    try {
        const userId = req.user!.userId;
        const { type, from, to } = req.query;

        const whereClause: any = { userId };
        if (type) whereClause.type = type;
        if (from || to) {
            whereClause.date = {};
            if (from) whereClause.date.gte = new Date(from as string);
            if (to) whereClause.date.lte = new Date(to as string);
        }

        const records = await prisma.financialRecord.findMany({
            where: whereClause,
            orderBy: { date: 'desc' },
        });

        // Calculate summary
        const summary = {
            totalIncome: records.filter(r => r.type === 'INCOME').reduce((sum, r) => sum + r.amount, 0),
            totalExpenses: records.filter(r => r.type === 'EXPENSE').reduce((sum, r) => sum + r.amount, 0),
            netProfit: 0,
        };
        summary.netProfit = summary.totalIncome - summary.totalExpenses;

        res.json({ records, summary });
    } catch (error) {
        console.error('Get financial records error:', error);
        res.status(500).json({ error: 'Failed to get financial records' });
    }
});

// Get single record
router.get('/:id', async (req: Request, res: Response) => {
    try {
        const userId = req.user!.userId;
        const { id } = req.params;

        const record = await prisma.financialRecord.findFirst({
            where: { id, userId },
        });

        if (!record) {
            return res.status(404).json({ error: 'Record not found' });
        }

        res.json(record);
    } catch (error) {
        console.error('Get record error:', error);
        res.status(500).json({ error: 'Failed to get record' });
    }
});

// Update record
router.put('/:id', async (req: Request, res: Response) => {
    try {
        const userId = req.user!.userId;
        const { id } = req.params;
        const data = updateRecordSchema.parse(req.body);

        const existing = await prisma.financialRecord.findFirst({
            where: { id, userId },
        });
        if (!existing) {
            return res.status(404).json({ error: 'Record not found' });
        }

        const updateData: any = { ...data };
        if (data.date) {
            updateData.date = new Date(data.date);
        }

        const record = await prisma.financialRecord.update({
            where: { id },
            data: updateData,
        });

        res.json(record);
    } catch (error) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ error: error.errors });
        }
        console.error('Update record error:', error);
        res.status(500).json({ error: 'Failed to update record' });
    }
});

// Delete record
router.delete('/:id', async (req: Request, res: Response) => {
    try {
        const userId = req.user!.userId;
        const { id } = req.params;

        const existing = await prisma.financialRecord.findFirst({
            where: { id, userId },
        });
        if (!existing) {
            return res.status(404).json({ error: 'Record not found' });
        }

        await prisma.financialRecord.delete({ where: { id } });
        res.status(204).send();
    } catch (error) {
        console.error('Delete record error:', error);
        res.status(500).json({ error: 'Failed to delete record' });
    }
});

export default router;
