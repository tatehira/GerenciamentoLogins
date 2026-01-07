"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.revealPassword = exports.listAccounts = exports.createAccount = void 0;
const prisma_1 = __importDefault(require("../lib/prisma"));
const encryption_service_1 = require("../services/encryption.service");
const createAccount = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        const userId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.id;
        if (!userId) {
            res.status(401).json({ error: 'Unauthorized' });
            return;
        }
        const { platformId, identifier, password, notes } = req.body;
        const { encrypted, iv, authTag } = (0, encryption_service_1.encrypt)(password);
        const account = yield prisma_1.default.account.create({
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
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error creating account' });
    }
});
exports.createAccount = createAccount;
const listAccounts = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        const userId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.id;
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
        const accounts = yield prisma_1.default.account.findMany({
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
    }
    catch (error) {
        res.status(500).json({ error: 'Error fetching accounts' });
    }
});
exports.listAccounts = listAccounts;
const revealPassword = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        const userId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.id;
        const { id } = req.params;
        const account = yield prisma_1.default.account.findUnique({
            where: { id },
        });
        if (!account || account.userId !== userId) {
            res.status(404).json({ error: 'Account not found' });
            return;
        }
        const decryptedPassword = (0, encryption_service_1.decrypt)(account.password, account.iv, account.authTag);
        // In a real app, we might log this access
        console.log(`User ${userId} revealed password for account ${id}`);
        res.json({ password: decryptedPassword });
    }
    catch (error) {
        res.status(500).json({ error: 'Error decrypting password' });
    }
});
exports.revealPassword = revealPassword;
