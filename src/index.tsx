/**
 * index.tsx
 *
 * This is the entry file for the application, only setup and boilerplate
 * code.
 */

import './polyfills';
// Initialize the network before app modules and wallet providers load.
import ENV_CONFIG, { IS_MAINNET, IS_TESTNET } from 'env';

import React from 'react';
import ReactDOM from 'react-dom';
import * as serviceWorker from 'serviceWorker';
import { FluentConfluxProvider } from '@cfx-kit/react-utils/dist/AccountManagePlugins';
import { registerWallet } from '@cfx-kit/react-utils/dist/AccountManage';
import 'sanitize.css/sanitize.css';
import '@cfxjs/antd/dist/@cfxjs/antd.css';
import '@cfxjs/sirius-next-common/dist/uno.css';

// Import root app
import { App, PageLoading } from 'app';

import { HelmetProvider } from 'react-helmet-async';

// Initialize languages
import 'locales/i18n';

registerWallet(FluentConfluxProvider);

const MOUNT_NODE = document.getElementById('root') as HTMLElement;

interface Props {
  Component: typeof App;
}
const ConnectedApp = ({ Component }: Props) => (
  <HelmetProvider>
    <React.StrictMode>
      <Component />
    </React.StrictMode>
  </HelmetProvider>
);

// const root = ReactDOM.createRoot(MOUNT_NODE);

// const render = (Component: typeof App) => {
//   root.render(<ConnectedApp Component={Component} />);
// };

const render = (Component: typeof App) => {
  ReactDOM.render(
    <ConnectedApp
      Component={ENV_CONFIG.ENV_NETWORK_ID ? Component : PageLoading}
    />,
    MOUNT_NODE,
  );
};

if (module.hot) {
  // Hot reloadable translation json files and app
  // modules.hot.accept does not accept dynamic dependencies,
  // have to be constants at compile-time
  module.hot.accept(['./app', 'locales/i18n'], () => {
    ReactDOM.unmountComponentAtNode(MOUNT_NODE);
    const App = require('./app').App;
    render(App);
  });
}

render(App);

const currentVersion = 'v3.0.0';

const brand = `
┌─┐┌─┐┌┐┌┌─┐┬  ┬ ┬─┐ ┬  ┌─┐┌─┐┌─┐┌┐┌ ${currentVersion}
│  │ ││││├┤ │  │ │┌┴┬┘  └─┐│  ├─┤│││
└─┘└─┘┘└┘└  ┴─┘└─┘┴ └─  └─┘└─┘┴ ┴┘└┘
 `;

if (IS_TESTNET) {
  console.log &&
    console.log(
      `%c 
${brand}
╔╦╗╔═╗╔═╗╔╦╗  ┌┐┌┌─┐┌┬┐
 ║ ║╣ ╚═╗ ║   │││├┤  │ 
 ╩ ╚═╝╚═╝ ╩   ┘└┘└─┘ ┴
`,
      'color:#e4310c;',
    );
} else if (IS_MAINNET) {
  console.log &&
    console.log(
      `%c 
${brand}
╔╦╗╔═╗╔╦╗╦ ╦╦ ╦╔═╗
 ║ ║╣  ║ ╠═╣╚╦╝╚═╗
 ╩ ╚═╝ ╩ ╩ ╩ ╩ ╚═╝
`,
      'color:#1e3de4;',
    );
} else {
  console.log &&
    console.log(
      `%c 
${brand}
╔═╗╦═╗╦╦  ╦╔═╗╔╦╗╔═╗  ┌┐┌┌─┐┌┬┐
╠═╝╠╦╝║╚╗╔╝╠═╣ ║ ║╣   │││├┤  │ 
╩  ╩╚═╩ ╚╝ ╩ ╩ ╩ ╚═╝  ┘└┘└─┘ ┴
`,
      'color:#e4c01e;',
    );
}

// If you want your app to work offline and load faster, you can change
// unregister() to register() below. Note this comes with some pitfalls.
// Learn more about service workers: https://create-react-app.dev/docs/making-a-progressive-web-app/
// serviceWorker.register();
serviceWorker.unregister();
