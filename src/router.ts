
import { Hono, Env } from 'hono';

import * as index from './../src/routes';

export const loadRoutes = <T extends Env>(app: Hono<T>) => {
	app.get('/', index.onRequestGet);
	app.post('/', index.onRequestPost);
};