<template>
  <div class="cart-panel">
    <div class="cart-header">
      <h2>Shopping Cart</h2>
      <button
        v-if="items.length > 0"
        class="btn-clear"
        @click="handleClearCart"
        title="Clear all items"
      >
        ✕
      </button>
    </div>

    <div v-if="items.length === 0" class="empty-state">
      <div class="empty-icon">🛒</div>
      <p>Your cart is empty</p>
      <p class="empty-hint">Add classes to get started</p>
    </div>

    <div v-else class="cart-items">
      <CartItem
        v-for="item in items"
        :key="item.courseId"
        :item="item"
        :course="coursesMap[item.courseId]"
        @update-quantity="handleUpdateQuantity"
        @remove="handleRemove"
      />
    </div>
  </div>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue'
import CartItem from './CartItem.vue'

defineProps({
  items: {
    type: Array,
    required: true
  },
  coursesMap: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['update-quantity', 'remove-item', 'clear-cart'])

function handleUpdateQuantity(courseId, quantity) {
  emit('update-quantity', courseId, quantity)
}

function handleRemove(courseId) {
  emit('remove-item', courseId)
}

function handleClearCart() {
  if (confirm('Are you sure you want to clear your cart?')) {
    emit('clear-cart')
  }
}
</script>

<style scoped>
.cart-panel {
  background: white;
  border-radius: 16px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(31, 45, 63, 0.08);
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.cart-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 12px;
  border-bottom: 2px solid #e8e9f0;
}

.cart-header h2 {
  margin: 0;
  font-size: 1.2rem;
  color: #1f273f;
}

.btn-clear {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  border: 1px solid #d0d7e0;
  background: white;
  color: #616b78;
  font-size: 1.2rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 150ms ease;
}

.btn-clear:hover {
  background: #f3f4ff;
  border-color: #c0c7d0;
  color: #0052cc;
}

.empty-state {
  text-align: center;
  padding: 32px 16px;
  color: #616b78;
}

.empty-icon {
  font-size: 3rem;
  margin-bottom: 12px;
}

.empty-state p {
  margin: 0 0 4px;
  font-size: 0.95rem;
}

.empty-hint {
  font-size: 0.85rem;
  color: #9199a3;
}

.cart-items {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-height: 600px;
  overflow-y: auto;
}

.cart-items::-webkit-scrollbar {
  width: 6px;
}

.cart-items::-webkit-scrollbar-track {
  background: transparent;
}

.cart-items::-webkit-scrollbar-thumb {
  background: #d0d7e0;
  border-radius: 3px;
}

.cart-items::-webkit-scrollbar-thumb:hover {
  background: #9199a3;
}
</style>
