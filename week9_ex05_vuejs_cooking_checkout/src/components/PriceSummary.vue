<template>
  <div class="price-summary">
    <h3>Order Summary</h3>

    <div class="summary-content">
      <div class="summary-row">
        <span class="label">Subtotal</span>
        <span class="value">{{ formattedSubtotal }}</span>
      </div>

      <div class="summary-row">
        <span class="label">Tax ({{ taxPercentage }}%)</span>
        <span class="value">{{ formattedTax }}</span>
      </div>

      <div class="summary-divider"></div>

      <div class="summary-row total">
        <span class="label">Total</span>
        <span class="value">{{ formattedTotal }}</span>
      </div>
    </div>

    <button
      :disabled="items.length === 0"
      class="btn-checkout"
    >
      Proceed to Checkout
    </button>

    <p v-if="items.length === 0" class="note">
      Add items to your cart to proceed
    </p>
  </div>
</template>

<script setup>
import { defineProps, computed } from 'vue'

const props = defineProps({
  items: {
    type: Array,
    required: true
  },
  coursesMap: {
    type: Object,
    required: true
  },
  taxRate: {
    type: Number,
    required: true
  }
})

const taxPercentage = computed(() => {
  return (props.taxRate * 100).toFixed(0)
})

const subtotal = computed(() => {
  return props.items.reduce((sum, item) => {
    const course = props.coursesMap[item.courseId]
    return sum + (course.price * item.quantity)
  }, 0)
})

const tax = computed(() => {
  return subtotal.value * props.taxRate
})

const total = computed(() => {
  return subtotal.value + tax.value
})

const formattedSubtotal = computed(() => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(subtotal.value)
})

const formattedTax = computed(() => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(tax.value)
})

const formattedTotal = computed(() => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(total.value)
})
</script>

<style scoped>
.price-summary {
  background: linear-gradient(135deg, #0052cc 0%, #003d99 100%);
  border-radius: 16px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  color: white;
}

.price-summary h3 {
  margin: 0 0 12px;
  font-size: 1.1rem;
  font-weight: 600;
}

.summary-content {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.95rem;
}

.summary-row.total {
  font-size: 1.2rem;
  font-weight: 700;
  padding-top: 12px;
}

.label {
  font-weight: 500;
  opacity: 0.95;
}

.value {
  font-weight: 600;
  text-align: right;
}

.summary-divider {
  height: 1px;
  background: rgba(255, 255, 255, 0.3);
  margin: 4px 0;
}

.btn-checkout {
  padding: 12px 16px;
  border-radius: 10px;
  border: 2px solid white;
  background: transparent;
  color: white;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 200ms ease;
}

.btn-checkout:hover:not(:disabled) {
  background: white;
  color: #0052cc;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.btn-checkout:active:not(:disabled) {
  transform: translateY(0);
}

.btn-checkout:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.note {
  margin: 0;
  font-size: 0.8rem;
  opacity: 0.9;
  text-align: center;
}
</style>
