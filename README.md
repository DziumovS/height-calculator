# Height Calculator
A simple single-page web application built with React and Vite: enter height (integers only), watch a “calculation” animation, and see the result.

## Requirements
1. **Node.js** (LTS recommended, version **18** or newer)  
   Download: [https://nodejs.org/](https://nodejs.org/)

2. **npm** is usually installed with с Node.js. Check in terminal:
   ```bash
   node -v
   npm -v
   ```

3. **Git** (if you clone the repository)  
   Download: [https://git-scm.com/](https://git-scm.com/)

4. **ngrok** (for public access to your local server).  
   Sign up at [https://ngrok.com/](https://ngrok.com/), install the CLI for your OS, and add your auth token if needed (`ngrok config add-authtoken ...`).


## Run Locally
1. Go to the project folder:
   ```bash
   cd height-calculator
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the Vite dev server:
   ```bash
   npm run dev
   ```

4. The terminal will show a URL (usually `http://localhost:5173/`). Open it in your browser.


## Expose via ngrok
1. Make sure the dev server is running (`npm run dev`) and note the port (default is **5173**).

2. In a **separate** terminal run:
   ```bash
   ngrok http 5173
   ```

3. ngrok will output a URL like `https://xxxx.ngrok-free.app` - This is a public URL that can be accessed from the internet.

For a permanent URL and advanced settings, refer to the ngrok documentation.


## Production Build [optional]
```bash
npm run build
npm run preview
```

After running `preview` Vite will start a local server with the production build.
Use the port shown in the terminal (commonly **4173**) with ngrok:
```bash
ngrok http 4173
```
