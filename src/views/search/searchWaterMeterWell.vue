<template>
  <div>
    <Title>表井</Title>
  </div>
</template>

<script lang="ts">
import { Component, Vue, toNative } from "vue-facing-decorator";
import Title from "../../components/title.vue";
@Component({
  components: {
    Title,
  },
})
class SearchWaterMeterWell extends Vue {}
export default toNative(SearchWaterMeterWell);
</script>
