<template>
  <div class="base-card">
    <header>
      <slot name="header"></slot>
    </header>
    <main>
      <slot></slot>
    </main>
  </div>
</template>

<style scoped>
.base-card {
  margin: 10px 0;
  padding: 16px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
}

header {
  border-bottom: 1px solid #e2e8f0;
}
</style>
