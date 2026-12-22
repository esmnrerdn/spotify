<script setup lang="ts">
// Atom: küçük etiket (Yeni, İndirim, Tükendi…).
withDefaults(defineProps<{ tone?: 'green' | 'red' | 'neutral' | 'yellow' | 'blue' | 'outline' }>(), { tone: 'neutral' })
</script>

<template>
  <span class="tag" :class="`tag--${tone}`"><slot /></span>
</template>

<style scoped>
.tag {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 22px;
  padding: 0 8px;
  border-radius: var(--radius-xs);
  font-size: 12px;
  font-weight: 700;
  white-space: nowrap;
}
.tag--green {
  background: var(--green);
  color: #000;
}
.tag--red {
  background: #e91429;
  color: #fff;
}
.tag--yellow {
  background: #ffd23f;
  color: #000;
}
.tag--blue {
  background: #2b70c8;
  color: #fff;
}
.tag--neutral {
  background: var(--bg-highlight);
  color: var(--text);
}
.tag--outline {
  border: 1px solid var(--line-strong);
  color: var(--text-sub);
}
</style>
