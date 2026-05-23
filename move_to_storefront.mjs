import fs from 'fs';
import path from 'path';

const appDir = path.join(process.cwd(), 'src/app');
const storefrontDir = path.join(appDir, '(storefront)');

// Create (storefront) if it doesn't exist
if (!fs.existsSync(storefrontDir)) {
  fs.mkdirSync(storefrontDir);
}

// Folders/files to move
const itemsToMove = [
  'about', 'become-seller', 'blog', 'cart', 'checkout', 'contact', 
  'dashboard', 'explore', 'forgot-password', 'login', 'product', 
  'register', 'search', 'wishlist', 'page.tsx', 'not-found.tsx'
];

itemsToMove.forEach(item => {
  const oldPath = path.join(appDir, item);
  const newPath = path.join(storefrontDir, item);
  
  if (fs.existsSync(oldPath)) {
    fs.renameSync(oldPath, newPath);
    console.log(`Moved ${item}`);
  }
});

console.log('Done moving items');
