import { createApp } from 'vue'
import { createScenario } from './scenario.js'
import { getDemoMount } from './shadow-mount'
import pageStyles from './page.css?inline'
import App from './vue/App.vue'

const scenario = (window.fixture = createScenario())
createApp(App, { scenario }).mount(getDemoMount(pageStyles))
