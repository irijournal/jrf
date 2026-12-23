import { render } from 'preact';
import { App } from './app.jsx';
import { boot } from './lib/publish.js';
boot().then(() => { const el = document.getElementById('app'); el.textContent = ''; render(<App />, el); });
