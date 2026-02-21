import {createRouter, createWebHistory} from "vue-router";
import Login from "../pages/Login.vue";
import Home from "../pages/Home.vue";
import {useAuthStore} from "../store/Auth.js";
import Expenses from "../pages/expenses.vue";
import Coin from "../pages/Coin.vue";
import Users from "../pages/Users.vue";
import Staties from "../pages/Staties.vue";

const routes = [
    {
        path: "/",
        name: "Home",
        component: Home,
        meta: {
            requiresAuth: true
        }
    },
    {
        path: "/expenses",
        name: "expenses",
        component: Expenses,
        meta: {
            requiresAuth: true
        }
    }, {
        path: "/coin",
        name: "Coin",
        component: Coin,
        meta: {
            requiresAuth: true
        }
    }, {
        path: "/users",
        name: "Users",
        component: Users,
        meta: {
            requiresAuth: true
        }
    },
    {
        path: "/staies",
        name: "Staies",
        component: Staties,
        meta: {
            requiresAuth: true
        }
    },
    {
        path: "/login",
        name: "Login",
        component: Login
    },
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

router.beforeEach((to, from, next) => {
    const auth = useAuthStore();

    if (!auth.isAuthenticated && to.meta.requiresAuth) next({name: "Login"});
    else if (auth.isAuthenticated && to.path === "/login") next({name: "Home"});
    else next();
});

export default router;
