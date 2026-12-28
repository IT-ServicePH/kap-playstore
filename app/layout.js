import './globals.css';
export const metadata = { title: 'MVP PlayStore', description: 'Discover apps, games, movies and books.' };
export const viewport = { width: 'device-width', initialScale: 1 };
export default function Root({ children }) {
  return (<html lang="en"><body>{children}</body></html>);
}
