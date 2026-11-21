import {app} from './app.js' ;
import {connectDatabase} from './config/database.js'
import {PORT} from './config/env.js' ;
import {getall} from './repositories/user.repository.js'
//const PORT = 3000;
 async function startserver() {
    await connectDatabase();
    app.listen(PORT, async() => {
        console.log(`[server]: running on PORT${PORT}`);
        const users = await getall();
        console.log(users);
    });
}
 startserver().catch((err) =>{
    console.error("failed to start",err);
    process.exit(1);
 })