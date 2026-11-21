import {app} from './app.js' ;
import {connectDatabase} from './config/database.js'
import {PORT} from './config/env.js' ;
//const PORT = 3000;
 async function startserver() {
    await connectDatabase();
    app.listen(PORT, () => {
        console.log(`[server]: running on PORT${PORT}`)
    });
}
 startserver();