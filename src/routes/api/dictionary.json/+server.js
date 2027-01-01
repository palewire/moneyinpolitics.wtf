import { dictionary } from '../../../lib/server/data.js';

export const prerender = true;

export const GET = () => new Response(JSON.stringify(dictionary, null, 2));
