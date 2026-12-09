<!-- components/SubmitGenieBadges.vue: render it in your homepage footer -->
<script setup lang="ts">
import { BadgeWall } from "@submitgenie/badges/vue";

const { data } = await useFetch("/api/submitgenie-badges");
</script>

<template>
  <BadgeWall v-if="data?.wall" :wall="data.wall" />
</template>
