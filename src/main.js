import { createApp } from 'vue';
import './style.css';
import App from './app.vue';
import PrimeVue from 'primevue/config';
import Material from '@primeuix/themes/material';
import 'primeicons/primeicons.css';
import 'primeflex/primeflex.css';
import {Button, Card, Image, Message, ProgressSpinner, SelectButton, Tag, Toolbar, Tooltip} from "primevue";
import i18n from "./i18n.js";

createApp(App)
    .use(i18n)
    .use(PrimeVue, { ripple: true, theme: { preset: Material}})
    .component('pv-button', Button)
    .component('pv-select-button', SelectButton)
    .component('pv-card', Card)
    .component('pv-image', Image)
    .component('pv-message', Message)
    .component('pv-progress-spinner', ProgressSpinner)
    .component('pv-tag', Tag)
    .component('pv-toolbar', Toolbar)
    .directive('tooltip', Tooltip)
    .mount('#app')
