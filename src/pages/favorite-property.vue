<template>
    <div>
        <div class="page-wrapper" :class="toggle === true ? 'toggled' : ''">
            <Sidebar />
            <main class="page-content bg-gray-50 dark:bg-slate-800">
                <Headers :handlerClick="toggled" />
                <Property :Property=true />
                <Footers />
            </main>
        </div>
        <Switcher />
    </div>
</template>

<script setup>
import { ref } from 'vue'
import Sidebar from '@/components/sidebar/sidebar.vue';
import Headers from '@/components/header/header.vue';
import Property from '@/components/explore-property.vue';
import Footers from '@/components/footer/footer.vue';
import Switcher from '@/components/switcher.vue'
const toggle = ref(true)

function toggled() {
    toggle.value = !toggle.value
}
</script>

<style lang="scss" scoped></style>