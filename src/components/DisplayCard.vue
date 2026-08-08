<template>
  <div class="min-h-screen bg-gray-100 p-6">
    <div
      class="flex flex-col bg-layer border border-layer-line shadow-2xl rounded-2xl w-1/6 h-50 hover:shadow-md focus:outline-hidden focus:shadow-md transition"
    >
      <div class="p-4 md:p-5">
        <div class="flex gap-x-5">
          <div class="grow">
            <h3
              class="group-hover:text-primary-hover font-semibold text-foreground"
            >
              Total des tâches disponible
            </h3>
            <p class="text-xl text-muted-foreground-1">
              {{ posts.length }}
            </p>
          </div>
        </div>
      </div>
    </div>
    <br />

    <div class="flex justify-between items-center mb-6">
      <h1 class="text-3xl font-bold">Liste des tâches</h1>

      <button
        @click="showModal = true"
        class="bg-blue-600 text-white px-4 py-2 rounded-2xl shadow hover:scale-105 transition"
      >
        + Nouvelle tâche
      </button>
    </div>

    <div v-if="posts.length <= 0">
      <p>Pas de tâche disponible pour le moment</p>
    </div>
    <div v-else>
      <div class="grid md:grid-cols-3 gap-6">
        <div
          v-for="post in paginatedPosts"
          :key="post._id"
          class="bg-blue-200 p-4 rounded-2xl shadow hover:shadow-lg transition transform hover:-translate-y-1"
        >
          <h2 class="text-xl font-semibold mb-2">{{ post.title }}</h2>
          <p class="text-black-600 mb-4 truncate">{{ post.content }}</p>
          <br />

          <hr class="bg-blue-500" />

          <p class="text-white mb-4 truncate">
            Crée le : {{ new Date(post.createdAt).toLocaleString("fr-FR") }}
          </p>
          <p class="text-white mb-4 truncate">
            Modifiée le {{ new Date(post.updatedAt).toLocaleString("fr-FR") }}
          </p>
          <hr />
          <br />

          <div class="flex justify-between">
            <button
              @click="detailTache(post)"
              class="text-blue-500 hover:underline hover:text-xl"
            >
              Voir
            </button>
            <button
              @click="editTache(post)"
              class="text-yellow-500 hover:underline hover:text-xl"
            >
              Modifier
            </button>
            <button
              @click="deleteTache(post._id)"
              class="text-red-500 hover:underline hover:text-xl"
            >
              Supprimer
            </button>
          </div>
        </div>
      </div>

      <div class="mt-6 flex flex-col items-center gap-3">
        <p class="text-sm text-gray-600">
          {{ endItem }} sur {{ posts.length }} tâches
        </p>
        <div class="flex items-center gap-2 flex-wrap justify-center">
          <button
            @click="prevPage"
            class="px-3 py-2 bg-slate-200 rounded disabled:opacity-40"
            :disabled="currentPage === 1"
          >
            Précédent
          </button>

          <button
            v-for="page in totalPages"
            :key="page"
            @click="gotoPage(page)"
            class="px-3 py-2 rounded border border-slate-300 transition"
            :class="
              page === currentPage
                ? 'bg-blue-600 text-white'
                : 'bg-white text-slate-700'
            "
          >
            {{ page }}
          </button>

          <button
            @click="nextPage"
            class="px-3 py-2 bg-slate-200 rounded disabled:opacity-40"
            :disabled="currentPage === totalPages"
          >
            Suivant
          </button>
        </div>
      </div>
    </div>

    <transition name="fade">
      <div
        v-if="showModal"
        class="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center"
      >
        <div
          class="bg-white p-6 rounded-2xl w-full max-w-md shadow-xl transform transition-all scale-95 hover:scale-100"
        >
          <h2 class="text-xl font-bold mb-4">
            {{ isEdit ? "Modifier" : "Créer" }} une tâche
          </h2>

          <input
            v-model="form.title"
            placeholder="Titre"
            class="w-full border p-2 rounded mb-3"
          />
          <textarea
            v-model="form.content"
            placeholder="Contenu"
            class="w-full border p-2 rounded mb-3"
          ></textarea>

          <div class="flex justify-end gap-2">
            <button @click="closeModal" class="px-4 py-2">Annuler</button>
            <button
              @click="saveTache"
              class="bg-green-600 text-white px-4 py-2 rounded"
            >
              Enregistrer
            </button>
          </div>
        </div>
      </div>
    </transition>
    <div>
      <transition name="slide">
        <div
          v-if="selectedTask"
          class="fixed right-0 top-0 h-full w-full md:w-1/3 bg-white shadow-lg p-6"
        >
          <h2 class="text-2xl font-bold mb-4">{{ selectedTask.title }}</h2>
          <p class="text-gray-700 mb-6">{{ selectedTask.content }}</p>

          <button
            @click="selectedTask = null"
            class="bg-gray-800 text-white px-4 py-2 rounded"
          >
            Fermer
          </button>
        </div>
      </transition>
    </div>
  </div>
</template>

<script>
import { useTacheStore } from "@/stores/taches";
export default {
  name: "TaskManager",

  data() {
    return {
      showModal: false,
      selectedTask: null,
      isEdit: false,
      form: {
        _id: null,
        title: "",
        content: "",
      },
      currentPage: 1,
      pageSize: 15,
    };
  },

  computed: {
    posts() {
      return this.tachesStore.posts;
    },

    paginatedPosts() {
      const start = (this.currentPage - 1) * this.pageSize;
      return this.posts.slice(start, start + this.pageSize);
    },

    totalPages() {
      return Math.max(1, Math.ceil(this.posts.length / this.pageSize));
    },

    startItem() {
      return this.posts.length === 0
        ? 0
        : (this.currentPage - 1) * this.pageSize + 1;
    },

    endItem() {
      return Math.min(this.posts.length, this.currentPage * this.pageSize);
    },
  },

  // created() {
  //     this.tachesStore.fetchTaches()
  // },

  mounted() {
    this.tachesStore.fetchTaches();
  },

  methods: {
    detailTache(tache) {
      this.selectedTask = tache;
    },

    editTache(tache) {
      this.form = {
        _id: tache._id,
        title: tache.title,
        content: String(tache.content),
      };
      this.isEdit = true;
      this.showModal = true;
    },

    async deleteTache(id) {
      await this.tachesStore.supTache(id);
      if (this.currentPage > this.totalPages) {
        this.currentPage = this.totalPages;
      }
    },

    prevPage() {
      if (this.currentPage > 1) {
        this.currentPage -= 1;
      }
    },

    nextPage() {
      if (this.currentPage < this.totalPages) {
        this.currentPage += 1;
      }
    },

    gotoPage(page) {
      this.currentPage = page;
    },

    async saveTache() {
      if (!this.form.title.trim() || !this.form.content.trim()) {
        return;
      }

      if (this.isEdit) {
        await this.tachesStore.modifTache(this.form);
      } else {
        await this.tachesStore.createTache(this.form);
      }
      this.closeModal();
    },

    closeModal() {
      this.showModal = false;
      this.isEdit = false;
      this.form = { _id: null, title: "", content: "" };
    },
  },

  setup() {
    const tachesStore = useTacheStore();
    return { tachesStore };
  },
};
</script>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slide-enter-active {
  transition: transform 0.3s ease-out;
}

.slide-enter-from {
  transform: translateX(100%);
}
</style>