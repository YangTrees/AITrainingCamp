import {defineConfig} from '@playwright/test';
import {existsSync} from 'node:fs';
const localChrome='C:/Program Files/Google/Chrome/Application/chrome.exe';
const executablePath=process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH||(existsSync(localChrome)?localChrome:undefined);
export default defineConfig({testDir:'./tests/browser',timeout:30000,workers:1,reporter:'list',use:{baseURL:'http://127.0.0.1:4173',headless:true,viewport:{width:1440,height:1000},launchOptions:executablePath?{executablePath}:{}},webServer:{command:'node server.mjs',url:'http://127.0.0.1:4173',reuseExistingServer:true},outputDir:'test-results'});
