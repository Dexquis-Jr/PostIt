<template>
    <div class="app-container">
        <header>
            <NavBar></NavBar>
        </header><br><br><br><br>

            <section class="fullscreen" id="home">
                 <AccueilPages></AccueilPages>
            </section><br><br><br><br>

            <section class="fullscreen" id="post">
                 <DisplayCard></DisplayCard>
            </section>
        <footer>
            <FooterPost></FooterPost>
        </footer>
    </div>
    
</template>
<script>
import NavBar from '@/components/NavBar.vue';
import FooterPost from '@/components/FooterPost.vue';
import DisplayCard from '@/components/DisplayCard.vue';
import AccueilPages from '@/components/AccueilPages.vue';

export default {
    components:{
        NavBar,
        FooterPost,
        DisplayCard,
        AccueilPages
    }
    
}
</script>
<style scoped>

.app-container {
    height: 100vh;
    width: 100%;
}

header {
    display: block;
}

.fullscreen {
    height: 100%;
    width: 100%;
    overflow: auto;
}

</style>