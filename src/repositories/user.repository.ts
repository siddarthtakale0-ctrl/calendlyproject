import {prisma} from "../config/database.js";

export async function getall() {
    const users = await prisma.user.findMany();
    return users;
}