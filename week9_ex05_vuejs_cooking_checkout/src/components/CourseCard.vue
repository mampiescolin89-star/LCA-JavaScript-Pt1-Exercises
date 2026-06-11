<template>
  <article class="course-card" :class="{ soldOut: !course.available }">
    <div class="card-header">
      <h3>{{ course.title }}</h3>
      <span class="level">{{ course.level }}</span>
    </div>

    <p class="chef">Chef {{ course.chef }}</p>
    <p class="description">{{ course.description }}</p>

    <div class="card-footer">
      <div class="price">
        {{ formattedPrice }}
      </div>
      <button
        v-if="!course.available"
        class="btn btn-disabled"
        disabled
      >
        Sold Out
      </button>
      <button
        v-else-if="!inCart"
        class="btn btn-primary"
        @click="handleAddToCart"
      >
        Add to Cart
      </button>
      <div v-else class="quantity-display">
        <span class="qty-label">In cart:</span>
        <span class="qty-value">{{ cartQuantity }}</span>
      </div>
    </div>
  </article>
</template>

<script setup>
import { defineProps, defineEmits, computed } from 'vue'

const props = defineProps({
  course: {
    type: Object,
    required: true
  },
  inCart: {
    type: Boolean,
    default: false
  },
  cartQuantity: {
    type: Number,
    default: 0
  }
})

const emit = defineEmits(['add-to-cart'])

const formattedPrice = computed(() => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(props.course.price)
})

function handleAddToCart() {
  emit('add-to-cart', props.course.id)
}
</script>

<style scoped>
.course-card {
  background: white;
  border-radius: 16px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(31, 45, 63, 0.08);
  display: flex;
  flex-direction: column;
  gap: 12px;
  transition: all 200ms ease;
  border: 2px solid transparent;
}

.course-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(31, 45, 63, 0.12);
  border-color: #e8f0ff;
}

.course-card.soldOut {
  opacity: 0.65;
}

.card-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}

.card-header h3 {
  margin: 0;
  font-size: 1.1rem;
  font-weight: 600;
  line-height: 1.3;
  color: #1f273f;
}

.level {
  display: inline-block;
  padding: 4px 10px;
  border-radius: 6px;
  background: #e8f0ff;
  color: #0052cc;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  white-space: nowrap;
}

.chef {
  margin: 0;
  font-size: 0.9rem;
  color: #616b78;
  font-weight: 500;
}

.description {
  margin: 0;
  font-size: 0.85rem;
  color: #424d5c;
  line-height: 1.5;
  flex: 1;
}

.card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-top: 12px;
  border-top: 1px solid #e8e9f0;
}

.price {
  font-size: 1.3rem;
  font-weight: 700;
  color: #0052cc;
}

.btn {
  padding: 8px 14px;
  border-radius: 8px;
  border: none;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 150ms ease;
}

.btn-primary {
  background: #0052cc;
  color: white;
}

.btn-primary:hover {
  background: #003d99;
  transform: scale(1.02);
}

.btn-primary:active {
  transform: scale(0.98);
}

.btn-disabled {
  background: #d0d7e0;
  color: #626b78;
  cursor: not-allowed;
}

.quantity-display {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  background: #e8f0ff;
  border-radius: 8px;
  font-size: 0.85rem;
}

.qty-label {
  color: #616b78;
  font-weight: 500;
}

.qty-value {
  color: #0052cc;
  font-weight: 700;
  font-size: 1.1rem;
}
</style>
