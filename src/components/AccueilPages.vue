<template>
  <div>
    <div class="relative overflow-hidden">
      <div class="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div class="max-w-2xl text-center mx-auto">
          <!-- <transition name="fade"> -->
          <h1 class="block text-3xl font-bold text-foreground sm:text-4xl md:text-5xl">
            {{ displayedWord }}
            <!-- <span class="text-primary">simple</span> -->
          </h1>
          <!-- </transition> -->
          <p class="mt-3 text-lg text-foreground">L'organisation commence par ici.</p>
        </div>
        <div class="mt-10 relative max-w-5xl mx-auto">
          <div
            class="w-full object-cover h-96 sm:h-120 bg-[url('https://images.unsplash.com/photo-1606868306217-dbf5046868d2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1020&q=80')] bg-no-repeat bg-center bg-cover rounded-xl"
          ></div>

          <div class="absolute inset-0 size-full">
            <div class="flex flex-col justify-center items-center size-full">
              <a
                class="py-3 px-4 inline-flex items-center gap-x-2 text-sm font-medium rounded-full bg-layer border border-layer-line text-layer-foreground shadow-2xs hover:bg-blue-500 focus:outline-hidden focus:bg-layer-hover disabled:opacity-50 disabled:pointer-events-none"
                href="/#post"
              >
                <svg
                  class="shrink-0 size-4"
                  xmlns="http://www.w3.org/2000/svg"
                  width="35"
                  height="35"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
                Appuyer ici
              </a>
            </div>
          </div>

          <div
            class="absolute bottom-12 -start-20 -z-1 size-48 bg-linear-to-b from-orange-500 to-transparent p-px rounded-lg"
          >
            <div class="bg-background size-48 rounded-lg"></div>
          </div>

          <div
            class="absolute -top-12 -end-20 -z-1 size-48 bg-linear-to-t from-primary to-cyan-400 p-px rounded-full"
          >
            <div class="bg-background size-48 rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      word: 'Bienvenue sur la plateforme de gestion des tâches efficace et simple',
      displayedWord: '',
      typeIndex: 0,
      typingSpeed: 150,
    }
  },

  mounted() {
    this.typeWriter()
  },

  methods: {
    typeWriter() {
      if (this.typeIndex < this.word.length) {
        this.displayedWord += this.word[this.typeIndex]
        this.typeIndex += 1
        setTimeout(this.typeWriter, this.typingSpeed)
      }
    },
  },
}
</script>
<style scoped>
.fade-enter-from {
  opacity: 0;
}
.fade-enter-to {
  opacity: 1;
}
.fade-enter-active {
  transition: all 2s ease;
}
.fade-leave-from {
  opacity: 0;
}
.fade-leave-to {
  opacity: 1;
}
.fade-enter-active {
  transition: all 2s ease;
}
</style>