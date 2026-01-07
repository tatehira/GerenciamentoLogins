import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    // Categories
    const streaming = await prisma.category.upsert({
        where: { slug: 'streaming' },
        update: {},
        create: { name: 'Streaming', slug: 'streaming' }
    });

    const games = await prisma.category.upsert({
        where: { slug: 'games' },
        update: {},
        create: { name: 'Jogos', slug: 'games' }
    });

    const banks = await prisma.category.upsert({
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
        await prisma.platform.upsert({
            where: { slug: p.slug },
            update: {},
            create: p,
        });
    }

    console.log('Seeding completed!');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
