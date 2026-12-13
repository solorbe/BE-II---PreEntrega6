import express from 'express';
import cookieParser from 'cookie-parser';
import passport from "passport"
import "./config/passport.config.js";
import healthRouter from './routes/health.routes.js';
import eventsRouter from './routes/events.routes.js';
import ticketsRouter from './routes/tickets.routes.js';
//import usersRouter from './routes/users.routes.js';
import sessionsRouter from './routes/sessions.routes.js'
//import sessionsStatelessRouter from './routes/OLD sessions-stateless.routes.js' 

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(passport.initialize())

app.use('/api/health', healthRouter);
app.use('/api/events', eventsRouter);
app.use('/api/tickets', ticketsRouter);
//app.use('/api/users', usersRouter);
app.use('/api/sessions', sessionsRouter);
//app.use('/api/sessions-stateless', sessionsStatelessRouter);

export default app;