import { llms, text } from '../lib/llms';
export const GET = async () => text(await llms(false));
