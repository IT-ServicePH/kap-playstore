import './globals.css';
export const metadata = { title: 'KAP Playstore', description: 'Discover apps, games, movies and books.' };
export default function Root({ children }) {
  return (<html lang="en"><head><meta name="viewport" content="width=device-width, initial-scale=1" /></head><body>{children}</body></html>);
}
