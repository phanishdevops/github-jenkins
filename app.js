# For Linux/macOS
echo "const express = require('express'); const app = express(); const PORT = 3000; app.get('/', (req, res) => { res.send('Hello from Node.js App 1!'); }); app.listen(PORT, () => console.log(\`Node.js App 1 running on port \${PORT}\`));" > app.js

# For Windows Command Prompt
echo const express = require('express'); const app = express(); const PORT = 3000; app.get('/', (req, res) => { res.send('Hello from Node.js App 1!'); }); app.listen(PORT, () => console.log^(\`Node.js App 1 running on port ^\${PORT}^\`^)\); > app.js

