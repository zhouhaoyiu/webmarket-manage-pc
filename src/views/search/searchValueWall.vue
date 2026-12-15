<template>
  <div>
    <Title>阀门井</Title>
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
class SearchValueWall extends Vue {}
export default toNative(SearchValueWall);
</script>
