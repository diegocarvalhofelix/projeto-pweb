import "dotenv/config";

import bcrypt from "bcryptjs";
import { prisma } from "../src/prisma/client";



async function main() {
    const email = process.env.ADMIN_EMAIL!;
    const password = process.env.ADMIN_PASSWORD!;

    const passwordhash = await bcrypt.hash(password, 10);

    const admin = await prisma.User.upsert({
        where: { email },
        update: { password: passwordhash },
        create: { name: "ADMINyagostoso", email, password: passwordhash },
    });

    console.log(`admin user ready: ${admin.email}`);

}

main()
    .catch((error) => {
        console.error(error);
        process.exit(1);
    })
    .finally(() => prisma.$disconnect());