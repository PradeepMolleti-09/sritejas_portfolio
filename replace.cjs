const fs = require('fs');
const path = require('path');

const walk = (dir) => {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach((file) => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(file));
    } else if (file.endsWith('.jsx')) {
      results.push(file);
    }
  });
  return results;
};

const files = walk('./src');
files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  
  // Replace text-black with text-white
  content = content.replace(/text-black/g, 'text-white');
  
  // Replace hover:text-black with hover:text-white
  content = content.replace(/hover:text-black/g, 'hover:text-white');
  
  // Replace group-hover:text-black with group-hover:text-white
  content = content.replace(/group-hover:text-black/g, 'group-hover:text-white');
  
  // E.g., bg-white in App.jsx main, and in <section className="... bg-white ...">
  // We want to replace 'bg-white' but not 'bg-white/something'
  // Use regex word boundary or lookahead
  content = content.replace(/\bbg-white\b(?!\/)/g, 'bg-transparent');
  content = content.replace(/bg-brand-bg/g, 'bg-transparent');
  content = content.replace(/text-brand-text/g, 'text-white');

  fs.writeFileSync(file, content);
  console.log('Processed', file);
});
