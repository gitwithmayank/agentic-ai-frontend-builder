import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import {createPod} from './kubernetes/pod.js';
import {createService} from './kubernetes/service.js';
import {v7 as uuid} from 'uuid';


const app = express();

app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({extended: true}));

//  GET URL //

app.get('/api/sandbox/health', (req,res)=>{
    res.status(200).json({
         message: ' hello mayank',
         status: 'ok'
         });
});

app.post('/api/sandbox/start', async (req, res) => {
      const sandboxId = uuid();
      console.log('sandbox start route hit');
      await Promise.all([
            createPod(sandboxId),
            createService(sandboxId)
      ]);

      return res.status(201).json({
            message: 'Sandbox started successfully',
            sandboxId: sandboxId,
            previewUrl: `http://${sandboxId}.preview.localhost`
      });
});

export default app;