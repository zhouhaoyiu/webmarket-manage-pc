<template>
  <div class="title">
    <slot></slot>
    <el-divider></el-divider>
  </div>
</template>

<script lang="ts">
import { Component, Vue, toNative, Prop } from "vue-facing-decorator";
@Component({
  components: {},
})
class Title extends Vue {
  // @Prop()
}
export default toNative(Title);
</script>

<style lang="scss" scoped>
.title {
  font-size: 44px;
  font-weight: bold;
  color: #9e9e9e;
  // padding-bottom: 10px;
}
</style>
