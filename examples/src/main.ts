import "./assets/main.css";

import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
// 引入组件的样式代码
import "@mye-plus/theme-chalk/src/index.scss";
// 引入组件
import DuyiButton from "@mye-plus/components/button";
import DuyiCard from "@mye-plus/components/card";
const app = createApp(App);

// 注册组件
app.use(DuyiButton);
app.use(DuyiCard);
app.use(router);

app.mount("#app");
