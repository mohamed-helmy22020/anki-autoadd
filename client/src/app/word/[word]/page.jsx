export const instant = false;

import { connection } from 'next/server';
import WordClient from './WordClient.jsx';

export default async function WordRoute() {
  await connection();
  return <WordClient />;
}
