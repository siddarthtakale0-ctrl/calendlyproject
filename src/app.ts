import express from 'express'
import{userrouter} from './routers/user.router.js'
const app = express();
app.get('/health', (_req,res)=> {
    res.json({
        status:'ok!',
        timestamp: new Date().toISOString()
    })
});
app.use('/users',userrouter);
export{
    app
};
