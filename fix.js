const fs = require('fs');
let s = fs.readFileSync('prisma/schema.prisma', 'utf8');
s = s.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
fs.writeFileSync('prisma/schema.prisma', s);
let e = fs.readFileSync('.env', 'utf8');
e = e.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
fs.writeFileSync('.env', e);
console.log('Fixed newlines');
