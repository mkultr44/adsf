import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcrypt'

const prisma = new PrismaClient()

async function main() {
    const username = 'vt'
    const password = 'Kraftstoff102'
    const hashedPassword = await bcrypt.hash(password, 10)

    const user = await prisma.user.upsert({
        where: { username },
        update: {},
        create: {
            username,
            passwordHash: hashedPassword,
            mustChangePassword: true,
        },
    })

    console.log(`Initial admin user created or already exists: ${user.username}`)
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })
