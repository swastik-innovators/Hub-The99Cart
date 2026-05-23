import fs from 'fs';
import path from 'path';

const pages = [
  'explore',
  'product/[id]',
  'cart',
  'checkout',
  'login',
  'register',
  'forgot-password',
  'dashboard',
  'dashboard/orders',
  'dashboard/downloads',
  'dashboard/profile',
  'become-seller',
  'blog',
  'contact',
  'about',
  'search',
  'wishlist'
];

pages.forEach(page => {
  const dir = path.join(process.cwd(), 'src/app', page);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'page.tsx'), `export default function Page() {
  return (
    <div className="py-24 px-4 sm:px-6 lg:px-8 max-w-[1440px] mx-auto min-h-[60vh] flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold text-foreground mb-4">${page.split('/').pop().toUpperCase()}</h1>
      <p className="text-muted">This page is under construction.</p>
    </div>
  );
}
`);
});

console.log('Created pages successfully.');
