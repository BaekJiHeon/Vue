<script setup>
import SlotDefaultChild from '@/components/SlotDefaultChild.vue'
import SlotNamedChild from '@/components/SlotNamedChild.vue'
import SlotScopedChild from '@/components/SlotScopedChild.vue'
</script>

<template>
  <main class="slots-page">
    <h1>Vue Component Slots</h1>

    <section class="practice-section">
      <h2>1) Default Slot</h2>
      <SlotDefaultChild>
        <p>부모가 주입한 텍스트 콘텐츠입니다.</p>
      </SlotDefaultChild>
      <SlotDefaultChild>
        <h3 class="warning">🔥 경고 상태</h3>
        <button>확인</button>
      </SlotDefaultChild>
      <SlotDefaultChild />
    </section>

    <section class="practice-section">
      <h2>2) Named Slot</h2>
      <SlotNamedChild>
        <template #header>
          <h3>부모가 주입한 제목</h3>
        </template>
        <p>이 내용은 이름 없는 기본 슬롯에 주입됩니다.</p>
      </SlotNamedChild>
    </section>

    <section class="practice-section">
      <h2>3) Scoped Slot</h2>
      <SlotScopedChild v-slot="slotBag">
        <div class="display-panel">
          <p>알림 메시지: {{ slotBag.text }}</p>
          <p>접속자 수: {{ slotBag.count }}명</p>
        </div>
      </SlotScopedChild>
      <SlotScopedChild />
    </section>
  </main>
</template>

<style scoped>
.slots-page {
  max-width: 900px;
  margin: 0 auto;
  padding: 20px;
}

.practice-section {
  margin: 20px 0;
  padding: 20px;
  border: 1px solid #d8dee9;
  border-radius: 12px;
}

.warning {
  color: #dc2626;
}

button {
  padding: 7px 12px;
  border: 0;
  border-radius: 6px;
  background: #42b883;
  color: white;
}

.display-panel {
  padding: 12px;
  border-radius: 8px;
  background: #ecfdf5;
}
</style>
