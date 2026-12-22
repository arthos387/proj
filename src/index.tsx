import React from "react";
import ReactDOM from 'react-dom/client';
import App from "./app";
import { localStorageAdapter } from "./storage/localStorageApdater";
import { initPersistence } from "./storage/persistence";

const container = document.getElementById('root') as HTMLElement;
initPersistence(localStorageAdapter);
const root = ReactDOM.createRoot(container);
root.render(<App />);