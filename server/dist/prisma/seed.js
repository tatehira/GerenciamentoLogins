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
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
function main() {
    return __awaiter(this, void 0, void 0, function* () {
        // Categories
        const streaming = yield prisma.category.upsert({
            where: { slug: 'streaming' },
            update: {},
            create: { name: 'Streaming', slug: 'streaming' }
        });
        const games = yield prisma.category.upsert({
            where: { slug: 'games' },
            update: {},
            create: { name: 'Jogos', slug: 'games' }
        });
        const banks = yield prisma.category.upsert({
            where: { slug: 'banks' },
            update: {},
            create: { name: 'Bancos', slug: 'banks' }
        });
        // Platforms
        const platforms = [
            // Streaming
            { name: 'Netflix', slug: 'netflix', categoryId: streaming.id, logoUrl: 'netflix.svg' },
            { name: 'Prime Video', slug: 'prime-video', categoryId: streaming.id, logoUrl: 'prime.svg' },
            { name: 'Disney+', slug: 'disney-plus', categoryId: streaming.id, logoUrl: 'disney.svg' },
            { name: 'HBO Max', slug: 'hbo-max', categoryId: streaming.id, logoUrl: 'hbo.svg' },
            // Games
            { name: 'Steam', slug: 'steam', categoryId: games.id, logoUrl: 'steam.svg' },
            { name: 'Epic Games', slug: 'epic-games', categoryId: games.id, logoUrl: 'epic.svg' },
            { name: 'PlayStation', slug: 'playstation', categoryId: games.id, logoUrl: 'psn.svg' },
            { name: 'Xbox', slug: 'xbox', categoryId: games.id, logoUrl: 'xbox.svg' },
            // Banks
            { name: 'Nubank', slug: 'nubank', categoryId: banks.id, logoUrl: 'nubank.svg' },
            { name: 'Itaú', slug: 'itau', categoryId: banks.id, logoUrl: 'itau.svg' },
            { name: 'Bradesco', slug: 'bradesco', categoryId: banks.id, logoUrl: 'bradesco.svg' },
            { name: 'Banco do Brasil', slug: 'bb', categoryId: banks.id, logoUrl: 'bb.svg' },
            { name: 'Santander', slug: 'santander', categoryId: banks.id, logoUrl: 'santander.svg' },
        ];
        for (const p of platforms) {
            yield prisma.platform.upsert({
                where: { slug: p.slug },
                update: {},
                create: p,
            });
        }
        console.log('Seeding completed!');
    });
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(() => __awaiter(void 0, void 0, void 0, function* () {
    yield prisma.$disconnect();
}));
