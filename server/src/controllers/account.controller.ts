import { Request, Response } from 'express';
import prisma from '../lib/prisma';
import { encrypt, decrypt } from '../services/encryption.service';

export const createAccount = async (req: Request, res: Response) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            res.status(401).json({ error: 'Unauthorized' });
            return;
        }

        const { platformId, identifier, password, notes } = req.body;

        const { encrypted, iv, authTag } = encrypt(password);

        const account = await prisma.account.create({
            data: {
                userId,
                platformId,
                identifier,
                password: encrypted,
                iv,
                authTag,
                notes,
            },
        });

        res.status(201).json(account);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error creating account' });
    }
};

export const listAccounts = async (req: Request, res: Response) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            res.status(401).json({ error: 'Unauthorized' });
            return;
        }

        const { platformId } = req.query;

        // Validate platformId
        if (!platformId) {
            res.status(400).json({ error: 'Platform ID required' });
            return;
        }

        const accounts = await prisma.account.findMany({
            where: {
                userId,
                platformId: Number(platformId)
            },
            select: {
                id: true,
                identifier: true,
                notes: true,
                updatedAt: true,
                // Do NOT select password/iv/authTag here for security
            }
        });

        res.json(accounts);
    } catch (error) {
        res.status(500).json({ error: 'Error fetching accounts' });
    }
};

export const revealPassword = async (req: Request, res: Response) => {
    try {
        const userId = req.user?.id;
        const { id } = req.params;

        const account = await prisma.account.findUnique({
            where: { id },
        });

        if (!account || account.userId !== userId) {
            res.status(404).json({ error: 'Account not found' });
            return;
        }

        const decryptedPassword = decrypt(account.password, account.iv, account.authTag);

        // In a real app, we might log this access
        console.log(`User ${userId} revealed password for account ${id}`);

        res.json({ password: decryptedPassword });
    } catch (error) {
        res.status(500).json({ error: 'Error decrypting password' });
    }
};
