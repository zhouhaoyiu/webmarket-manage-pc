<template>
  <div class="page">
    <Title>首页</Title>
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
class homeIndex extends Vue {}
export default toNative(homeIndex);
</script>

<style lang="scss">
.page {
  .name {
    font-size: 48px;
  }
}
</style>
