import {prisma} from "../config/database.js";

export async function getall() {
    const users = await prisma.user.findMany();
    return users;
}
export async function getbyid(id:number){
    const user=await prisma.user.findUnique({
    where: {
        id:id
    }
    });
    return user;
}