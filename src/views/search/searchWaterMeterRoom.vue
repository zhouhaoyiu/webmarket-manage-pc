<template>
  <div>
    <Title>水表间</Title>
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
class Search4 extends Vue {}
export default toNative(Search4);
</script>
