<template>
    <div>
        
        <router-view v-slot="{Component}">
            <keep-alive :include="cachedComponents">
                <component :is="Component" />
            </keep-alive>            
        </router-view>
        <div class="footer h-12  font-myfont ">
            <TabBar class="fixed bottom-0 border-t border-t-2  border-gray-900 " />
        </div>
    </div>
</template>

<script lang="ts" setup >
//ts
import TabBar from "@/views/layout/TabBar.vue";
import { computed } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const cachedComponents = computed(()=>{
    return router.getRoutes()
        .filter(route => route.meta.cache)
        .map(route => route.name)

})

</script>

<style lang="css" scoped>
    :deep(.van-tabbar-item__text){
         font-size:20px
    }
</style>