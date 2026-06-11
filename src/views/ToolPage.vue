<template>
  <div class="tool-page">
    <h1>工具页待实现</h1>
    <p>当前工具：{{ $route.params.name }}</p>
  </div>
</template>

<script setup>
</script>

<style scoped>
.tool-page {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: #f0f2f5;
}
.tool-page h1 {
  color: #666;
  font-size: 24px;
}
.tool-page p {
  color: #999;
  font-size: 16px;
  margin-top: 8px;
}
</style>
