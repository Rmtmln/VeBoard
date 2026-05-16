//path middleware -- logger.js

import dotenv from 'dotenv';
import { GREEN, RESET, CYAN } from '../dll/banner.js';

dotenv.config();

function logger(req, res, next){
    const methodReq = req.method;
    const urlReq= req.url

    const newtime = new Date();
    const date = newtime.toISOString().split('T')[0];
    const h_m_s = newtime.toTimeString().split(' ')[0];

    const logTime = `${GREEN}[${date} ${h_m_s}]${RESET}`;

    console.log(`\n--${logTime} New Request [${methodReq}] Coming In with url [${urlReq}]--\n`);
    next();
}

export default logger;


