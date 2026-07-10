// быстрая правка
const fs = require('fs');
const path = require('path');

const filePath = path.join(process.cwd(), 'hello.txt');

if (!fs.existsSync(filePath)) {
  fs.writeFileSync(filePath, '\nbye', 'utf8');
} else {
  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split('\n');
  lines.splice(1, 0, 'bye');
  fs.writeFileSync(filePath, lines.join('\n'), 'utf8');
}
