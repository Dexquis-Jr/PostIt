import { defineStore } from "pinia";

const API_URL = "https://postit.zoul.dev/notes";

export const useTacheStore = defineStore("tachesStore", {
  state: () => ({
    posts: [],
  }),

  actions: {
    async fetchTaches() {
      try {
        const response = await fetch(API_URL);
        if (!response.ok) {
          throw new Error("Impossible de récupérer les tâches");
        }

        const data = await response.json();
        this.posts = Array.isArray(data.notes) ? data.notes : [];
      } catch (error) {
        console.error("fetchTaches:", error);
        this.posts = [];
      }
    },

    async createTache(tache) {
      try {
        const response = await fetch(API_URL, {
          method: "POST",
          headers: {
            accept: "application/json",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            title: tache.title,
            content: String(tache.content ?? "").trim(),
          }),
        });

        if (!response.ok) {
          throw new Error("Échec de la création de la tâche");
        }

        await this.fetchTaches();
      } catch (error) {
        console.error("createTache:", error);
      }
    },

    async modifTache(tache) {
      try {
        const response = await fetch(`${API_URL}/${tache._id}`, {
          method: "PUT",
          headers: {
            accept: "application/json",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            title: tache.title,
            content: String(tache.content ?? "").trim(),
          }),
        });

        if (!response.ok) {
          throw new Error("Échec de la modification de la tâche");
        }

        const index = this.posts.findIndex((item) => item._id === tache._id);
        if (index !== -1) {
          this.posts[index] = { ...this.posts[index], ...tache };
        }

        await this.fetchTaches();
      } catch (error) {
        console.error("modifTache:", error);
      }
    },

    async supTache(id) {
      try {
        const response = await fetch(`${API_URL}/${id}`, {
          method: "DELETE",
        });

        if (!response.ok) {
          throw new Error("Échec de la suppression de la tâche");
        }

        this.posts = this.posts.filter((t) => t._id !== id);
      } catch (error) {
        console.error("supTache:", error);
      }
    },
  },
});
