import { render } from 'preact';
import { App } from './app.jsx';
import { boot } from './lib/publish.js';
import { mangal } from './lib/font.js';
mangal();
boot().then(() => { const el = document.getElementById('app'); el.textContent = ''; render(<App />, el); });
