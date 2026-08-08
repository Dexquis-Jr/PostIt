import { createRouter, createWebHistory } from "vue-router";
import HomeView from "@/views/HomeView.vue";
import DisplayAllCardView from "@/views/DisplayAllCardView.vue";
import CreateCardView from "@/views/CreateCardView.vue";
import ShowCardView from "@/views/ShowCardView.vue";
import UpdateCardView from "@/views/UpdateCardView.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "home",
      component: HomeView,
    },
    {
      path: "/taches",
      name: "tasks",
      component: DisplayAllCardView,
    },
    {
      path: "/taches/nouveau",
      name: "task-create",
      component: CreateCardView,
    },
    {
      path: "/taches/:id",
      name: "task-detail",
      component: ShowCardView,
      props: true,
    },
    {
      path: "/taches/:id/modifier",
      name: "task-edit",
      component: UpdateCardView,
      props: true,
    },
  ],
});

export default router;
