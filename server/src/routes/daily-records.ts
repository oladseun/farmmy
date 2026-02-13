import express, { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { z } from 'zod';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();
const prisma = new PrismaClient();

// Validation schemas
const createRecordSchema = z.object({
    date: z.string().datetime().or(z.string().regex(/^\d{4}-\d{2}-\d{2}$/)),
    feedKg: z.number().min(0).default(0),
    waterLiters: z.number().min(0).default(0),
    mortality: z.number().int().min(0).default(0),
    eggsCollected: z.number().int().min(0).default(0),
    temperatureC: z.number().optional(),
    humidityPct: z.number().min(0).max(100).optional(),
    notes: z.string().max(500).optional(),
});

const updateRecordSchema = createRecordSchema.partial().omit({ date: true });

// All routes require authentication
router.use(authenticateToken);

// ─────────────────────────────────
// POST /api/flocks/:flockId/records
// Create a daily record for a flock
// ─────────────────────────────────
router.post('/:flockId/records', async (req: Request, res: Response) => {
    try {
        const userId = req.user!.userId;
        const { flockId } = req.params;

        // Verify flock ownership
        const flock = await prisma.flock.findFirst({
            where: { id: flockId, userId },
        });
        if (!flock) {
            return res.status(404).json({ error: 'Flock not found' });
        }

        const data = createRecordSchema.parse(req.body);

        // Parse date — accept both "2026-02-13" and "2026-02-13T00:00:00.000Z"
        const recordDate = new Date(data.date);
        recordDate.setUTCHours(0, 0, 0, 0); // Normalize to midnight UTC

        const record = await prisma.dailyRecord.create({
            data: {
                date: recordDate,
                feedKg: data.feedKg ?? 0,
                waterLiters: data.waterLiters ?? 0,
                mortality: data.mortality ?? 0,
                eggsCollected: data.eggsCollected ?? 0,
                temperatureC: data.temperatureC,
                humidityPct: data.humidityPct,
                notes: data.notes,
                flockId,
            },
        });

        // Auto-decrement flock's currentCount by mortality
        if (data.mortality && data.mortality > 0) {
            await prisma.flock.update({
                where: { id: flockId },
                data: {
                    currentCount: { decrement: data.mortality },
                },
            });
        }

        res.status(201).json(record);
    } catch (error: any) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ error: error.errors });
        }
        // Handle unique constraint violation (duplicate date)
        if (error.code === 'P2002') {
            return res.status(409).json({ error: 'A record already exists for this date. Use PUT to update it.' });
        }
        console.error('Create daily record error:', error);
        const message = error instanceof Error ? error.message : 'Failed to create record';
        res.status(500).json({ error: message });
    }
});

// ─────────────────────────────────
// GET /api/flocks/:flockId/records
// Get all daily records for a flock
// ─────────────────────────────────
router.get('/:flockId/records', async (req: Request, res: Response) => {
    try {
        const userId = req.user!.userId;
        const { flockId } = req.params;
        const { from, to, limit } = req.query;

        // Verify flock ownership
        const flock = await prisma.flock.findFirst({
            where: { id: flockId, userId },
        });
        if (!flock) {
            return res.status(404).json({ error: 'Flock not found' });
        }

        const whereClause: any = { flockId };
        if (from || to) {
            whereClause.date = {};
            if (from) whereClause.date.gte = new Date(from as string);
            if (to) whereClause.date.lte = new Date(to as string);
        }

        const records = await prisma.dailyRecord.findMany({
            where: whereClause,
            orderBy: { date: 'desc' },
            take: limit ? parseInt(limit as string) : undefined,
        });

        // Compute summary stats
        const totalFeed = records.reduce((s, r) => s + r.feedKg, 0);
        const totalWater = records.reduce((s, r) => s + r.waterLiters, 0);
        const totalMortality = records.reduce((s, r) => s + r.mortality, 0);
        const totalEggs = records.reduce((s, r) => s + r.eggsCollected, 0);

        res.json({
            records,
            summary: {
                totalRecords: records.length,
                totalFeedKg: Math.round(totalFeed * 100) / 100,
                totalWaterLiters: Math.round(totalWater * 100) / 100,
                totalMortality,
                totalEggs,
                avgDailyFeedKg: records.length > 0 ? Math.round((totalFeed / records.length) * 100) / 100 : 0,
                avgDailyEggs: records.length > 0 ? Math.round(totalEggs / records.length) : 0,
            },
            flock: {
                id: flock.id,
                name: flock.name,
                type: flock.type,
                currentCount: flock.currentCount,
            },
        });
    } catch (error) {
        console.error('Get daily records error:', error);
        res.status(500).json({ error: 'Failed to get daily records' });
    }
});

// ─────────────────────────────────
// GET /api/flocks/:flockId/records/:recordId
// Get a single daily record
// ─────────────────────────────────
router.get('/:flockId/records/:recordId', async (req: Request, res: Response) => {
    try {
        const userId = req.user!.userId;
        const { flockId, recordId } = req.params;

        // Verify flock ownership
        const flock = await prisma.flock.findFirst({
            where: { id: flockId, userId },
        });
        if (!flock) {
            return res.status(404).json({ error: 'Flock not found' });
        }

        const record = await prisma.dailyRecord.findFirst({
            where: { id: recordId, flockId },
        });

        if (!record) {
            return res.status(404).json({ error: 'Record not found' });
        }

        res.json(record);
    } catch (error) {
        console.error('Get daily record error:', error);
        res.status(500).json({ error: 'Failed to get record' });
    }
});

// ────────────────────────────────────────
// PUT /api/flocks/:flockId/records/:recordId
// Update a daily record
// ────────────────────────────────────────
router.put('/:flockId/records/:recordId', async (req: Request, res: Response) => {
    try {
        const userId = req.user!.userId;
        const { flockId, recordId } = req.params;

        // Verify flock ownership
        const flock = await prisma.flock.findFirst({
            where: { id: flockId, userId },
        });
        if (!flock) {
            return res.status(404).json({ error: 'Flock not found' });
        }

        const existing = await prisma.dailyRecord.findFirst({
            where: { id: recordId, flockId },
        });
        if (!existing) {
            return res.status(404).json({ error: 'Record not found' });
        }

        const data = updateRecordSchema.parse(req.body);

        // Handle mortality adjustment
        if (data.mortality !== undefined && data.mortality !== existing.mortality) {
            const diff = data.mortality - existing.mortality;
            if (diff > 0) {
                await prisma.flock.update({
                    where: { id: flockId },
                    data: { currentCount: { decrement: diff } },
                });
            } else if (diff < 0) {
                await prisma.flock.update({
                    where: { id: flockId },
                    data: { currentCount: { increment: Math.abs(diff) } },
                });
            }
        }

        const record = await prisma.dailyRecord.update({
            where: { id: recordId },
            data,
        });

        res.json(record);
    } catch (error) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({ error: error.errors });
        }
        console.error('Update daily record error:', error);
        res.status(500).json({ error: 'Failed to update record' });
    }
});

// ────────────────────────────────────────
// DELETE /api/flocks/:flockId/records/:recordId
// Delete a daily record
// ────────────────────────────────────────
router.delete('/:flockId/records/:recordId', async (req: Request, res: Response) => {
    try {
        const userId = req.user!.userId;
        const { flockId, recordId } = req.params;

        // Verify flock ownership
        const flock = await prisma.flock.findFirst({
            where: { id: flockId, userId },
        });
        if (!flock) {
            return res.status(404).json({ error: 'Flock not found' });
        }

        const existing = await prisma.dailyRecord.findFirst({
            where: { id: recordId, flockId },
        });
        if (!existing) {
            return res.status(404).json({ error: 'Record not found' });
        }

        // Restore mortality count back to flock
        if (existing.mortality > 0) {
            await prisma.flock.update({
                where: { id: flockId },
                data: { currentCount: { increment: existing.mortality } },
            });
        }

        await prisma.dailyRecord.delete({
            where: { id: recordId },
        });

        res.status(204).send();
    } catch (error) {
        console.error('Delete daily record error:', error);
        res.status(500).json({ error: 'Failed to delete record' });
    }
});

export default router;
