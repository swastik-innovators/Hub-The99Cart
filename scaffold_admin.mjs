import fs from 'fs';
import path from 'path';

const baseDir = path.join(process.cwd(), 'src/app/master-admin');
const pages = [
  'categories', 'orders', 'customers', 'transactions', 'payouts', 
  'subscriptions', 'coupons', 'reports', 'analytics', 'support', 
  'cms', 'notifications', 'roles', 'audit'
];

pages.forEach(page => {
  const dir = path.join(baseDir, page);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'page.tsx'), `export default function Page() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] text-center">
      <h1 className="text-3xl font-extrabold text-foreground mb-2 capitalize">{ "${page}" }</h1>
      <p className="text-muted">This module is part of the enterprise dashboard architecture.</p>
    </div>
  );
}
`);
});

console.log('Created admin skeleton pages.');
