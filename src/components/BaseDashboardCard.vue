<template>
  <section class="dashboard-card">
    <header>
      <slot name="header">
        <h2>날씨 현황</h2>
      </slot>
    </header>
    <div class="dashboard-content">
      <slot></slot>
    </div>
  </section>
</template>

<style scoped>
.dashboard-card {
  margin-top: 20px;
  padding: 18px;
  border: 1px solid #cbd5e1;
  border-radius: 12px;
  background: #f8fafc;
}

header {
  border-bottom: 1px solid #e2e8f0;
}
</style>
