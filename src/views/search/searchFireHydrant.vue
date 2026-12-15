<template>
  <div>
    <Title>消防栓</Title>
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
class SearchFireHydrant extends Vue {}
export default toNative(SearchFireHydrant);
</script>
