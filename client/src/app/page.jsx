'use client';

import { useApp } from '../context/AppContext.jsx';
import { HomePage } from '../components/home/HomePage.jsx';

export default function HomeRoute() {
  const { health } = useApp();
  return <HomePage health={health} />;
}
