<template>
  <div class="cart-item">
    <div class="item-content">
      <h4>{{ course.title }}</h4>
      <p class="chef">{{ course.chef }}</p>
      <p class="item-price">{{ formattedPrice }}</p>
    </div>

    <div class="item-controls">
      <div class="quantity-control">
        <button
          class="qty-btn"
          @click="decreaseQuantity"
          title="Decrease quantity"
        >
          −
        </button>
        <input
          v-model.number="localQuantity"
          type="number"
          min="1"
          class="qty-input"
          @change="updateQuantity"
        />
        <button
          class="qty-btn"
          @click="increaseQuantity"
          title="Increase quantity"
        >
          +
        </button>
      </div>
      <button
        class="btn-remove"
        @click="handleRemove"
        title="Remove from cart"
      >
        🗑
      </button>
    </div>
  </div>
</template>

<script setup>
import { defineProps, defineEmits, ref, computed, watch } from 'vue'

const props = defineProps({
  item: {
    type: Object,
    required: true
  },
  course: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['update-quantity', 'remove'])

const localQuantity = ref(props.item.quantity)

watch(
  () => props.item.quantity,
  (newValue) => {
    localQuantity.value = newValue
  }
)

const formattedPrice = computed(() => {
  const lineTotal = props.course.price * props.item.quantity
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(lineTotal)
})

function increaseQuantity() {
  localQuantity.value++
  updateQuantity()
}

function decreaseQuantity() {
  if (localQuantity.value > 1) {
    localQuantity.value--
    updateQuantity()
  }
}

function updateQuantity() {
  if (localQuantity.value >= 1) {
    emit('update-quantity', props.item.courseId, localQuantity.value)
  }
}

function handleRemove() {
  emit('remove', props.item.courseId)
}
</script>

<style scoped>
.cart-item {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 12px;
  padding: 12px;
  background: #f7f8fc;
  border-radius: 12px;
  border: 1px solid #e8e9f0;
  transition: all 150ms ease;
}

.cart-item:hover {
  background: #f0f3ff;
  border-color: #d0dcff;
}

.item-content {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.cart-item h4 {
  margin: 0;
  font-size: 0.95rem;
  font-weight: 600;
  color: #1f273f;
  line-height: 1.3;
}

.chef {
  margin: 0;
  font-size: 0.8rem;
  color: #616b78;
}

.item-price {
  margin: 0;
  font-size: 0.95rem;
  font-weight: 700;
  color: #0052cc;
}

.item-controls {
  display: flex;
  align-items: center;
  gap: 8px;
}

.quantity-control {
  display: flex;
  align-items: center;
  border: 1px solid #d0d7e0;
  border-radius: 8px;
  overflow: hidden;
  background: white;
}

.qty-btn {
  width: 28px;
  height: 28px;
  border: none;
  background: white;
  color: #0052cc;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 100ms ease;
}

.qty-btn:hover {
  background: #e8f0ff;
}

.qty-input {
  width: 40px;
  height: 28px;
  border: none;
  border-left: 1px solid #d0d7e0;
  border-right: 1px solid #d0d7e0;
  padding: 0;
  text-align: center;
  font-size: 0.9rem;
  font-weight: 600;
  color: #1f273f;
}

.qty-input:focus {
  outline: none;
  background: #e8f0ff;
}

/* Remove spinner arrows from input */
.qty-input::-webkit-outer-spin-button,
.qty-input::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

.qty-input[type='number'] {
  -moz-appearance: textfield;
}

.btn-remove {
  width: 28px;
  height: 28px;
  border-radius: 6px;
  border: 1px solid #d0d7e0;
  background: white;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 150ms ease;
}

.btn-remove:hover {
  background: #ffebee;
  border-color: #ffcdd2;
}

@media (max-width: 400px) {
  .cart-item {
    grid-template-columns: 1fr;
  }

  .item-controls {
    justify-content: space-between;
  }
}
</style>
