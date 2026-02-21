import { createApp } from "vue";
import App from "./App.vue";
import router from "./router/index.js";
import { createPinia } from "pinia";
import Toast from "vue-toastification";
import "vue-toastification/dist/index.css";

import PrimeVue from 'primevue/config';

const app = createApp(App);
app.use(createPinia());
app.use(router);
app.use(PrimeVue);

const toastOptions = {
    position: "top-right",
    timeout: 5000,
    closeOnClick: true,
    pauseOnFocusLoss: true,
    pauseOnHover: true,
    draggable: true,
    draggablePercent: 0.6,
    showCloseButtonOnHover: false,
    hideProgressBar: true,
    closeButton: "button",
    icon: true,
    rtl: false
};
app.use(PrimeVue, {
    theme: {
        preset: Aura
    }
});
app.use(Toast, toastOptions);

app.mount("#app");
