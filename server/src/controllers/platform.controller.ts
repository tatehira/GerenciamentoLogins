import { Request, Response } from 'express';
import prisma from '../lib/prisma';

export const listCategories = async (req: Request, res: Response) => {
    try {
        const categories = await prisma.category.findMany({
            include: {
                platforms: true,
            },
        });
        res.json(categories);
    } catch (error) {
        res.status(500).json({ error: 'Error fetching categories' });
    }
};

export const listPlatforms = async (req: Request, res: Response) => {
    try {
        const { categoryId } = req.query;

        const where = categoryId ? { categoryId: Number(categoryId) } : {};

        const platforms = await prisma.platform.findMany({
            where,
            orderBy: { name: 'asc' }
        });
        res.json(platforms);
    } catch (error) {
        res.status(500).json({ error: 'Error fetching platforms' });
    }
};
