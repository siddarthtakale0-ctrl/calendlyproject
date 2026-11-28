import {prisma} from "../config/database.js";

export async function getall() {
    const users = await prisma.user.findMany();
    console.log(users);
    return users;
}
export async function getbyid(id:number){
    const user=await prisma.user.findUnique({
    where: {
        id:id
    }
    });
    return user;
};
//export async function createuser(req: Request, res: Response) {
//  res.json({});
