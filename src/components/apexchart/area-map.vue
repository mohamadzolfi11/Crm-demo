<template>
    <div class="xl:col-span-3 lg:col-span-6 order-1">
        <div class="relative overflow-hidden rounded-md shadow-sm shadow-gray-200 dark:shadow-gray-700 bg-white dark:bg-slate-900">
            <div class="p-6 flex items-center justify-between border-b border-gray-100 dark:border-gray-800">
                <h6 class="text-lg font-semibold">Area Map</h6>

                <span class="text-slate-400">Last update 5 days ago</span>
            </div>

            <div id="world-map" class="w-full !h-[316px] jvm-container"></div>
        </div>
    </div>

</template>

<script setup>
import { onMounted } from "vue";
import jsVectorMap from "jsvectormap";
import "jsvectormap/dist/maps/world.js"; 

onMounted(() => {
  new jsVectorMap({
    selector: "#world-map",
    map: "world",
    zoomButtons: false,
            selectedMarkers: [0, 1],
            markersSelectable: true,
            markers:[
                { name: "Palestine", coords: [31.9474,35.2272] },
                { name: "Russia", coords: [61.524,105.3188] },
                { name: "Canada", coords: [56.1304,-106.3468] },
                { name: "Greenland", coords: [71.7069,-42.6043] },
            ],
            markerStyle:{
                initial: { fill: "#4f46e5" },
                selected: { fill: "#059669" }
            },
            labels: {
                markers: {
                render: marker => marker.name
                }
            }
  });
});
</script>
