<template>
  <article class="ticket-card" :class="{ featured: ticket.featured }">
    <div class="ticket-promo" v-if="ticket.featured">Featured</div>

    <div class="ticket-header">
      <div>
        <p class="tier-name">{{ ticket.name }}</p>
        <p class="tier-description">{{ ticket.description }}</p>
      </div>
      <button class="favourite-button" @click="toggleFavourite" :aria-pressed="favourited">
        <span class="heart" :class="{ active: favourited }">♥</span>
        <span>{{ favourited ? 'Favourited' : 'Favourite' }}</span>
      </button>
    </div>

    <div class="ticket-price">
      <span class="price">{{ formattedPrice }}</span>
      <span class="price-label">per ticket</span>
    </div>

    <ul class="benefits">
      <li v-for="(benefit, index) in ticket.benefits" :key="index">{{ benefit }}</li>
    </ul>

    <button class="cta-button">Notify Me</button>
  </article>
</template>

<script setup>
import { defineProps, defineEmits, computed } from 'vue'

const props = defineProps({
  ticket: {
    type: Object,
    required: true
  },
  favourited: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['toggle-favourite'])

const formattedPrice = computed(() => {
  return new Intl.NumberFormat('en-ZA', {
    style: 'currency',
    currency: 'ZAR',
    maximumFractionDigits: 0
  }).format(props.ticket.price)
})

function toggleFavourite() {
  emit('toggle-favourite', props.ticket.id)
}
</script>

<style scoped>
.ticket-card {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 28px;
  border-radius: 28px;
  background: white;
  box-shadow: 0 20px 48px rgba(22, 28, 45, 0.08);
  border: 1px solid rgba(22, 28, 45, 0.06);
  position: relative;
  overflow: hidden;
  transition: transform 180ms ease, border-color 180ms ease, box-shadow 180ms ease;
}

.ticket-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 28px 56px rgba(22, 28, 45, 0.12);
}

.ticket-card.featured {
  border-color: #ffb77d;
  background: linear-gradient(180deg, #fff9f1 0%, #ffffff 100%);
}

.ticket-card.featured::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at top right, rgba(255, 183, 125, 0.2), transparent 32%);
  pointer-events: none;
}

.ticket-promo {
  align-self: flex-start;
  padding: 8px 16px;
  border-radius: 999px;
  background: #ffad57;
  color: white;
  font-weight: 700;
  letter-spacing: 0.06em;
  font-size: 0.8rem;
}

.ticket-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
}

.tier-name {
  margin: 0 0 10px;
  font-size: 1.4rem;
  font-weight: 800;
}

.tier-description {
  margin: 0;
  color: #5c6075;
  line-height: 1.65;
}

.favourite-button {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  border: none;
  border-radius: 999px;
  padding: 12px 18px;
  background: #f3f6ff;
  color: #2d3562;
  font-weight: 700;
  cursor: pointer;
  transition: background 150ms ease, color 150ms ease;
}

.favourite-button:hover {
  background: #e6ecff;
}

.heart {
  display: inline-flex;
  width: 26px;
  height: 26px;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  background: #d9dfff;
  color: #5c6caa;
  transition: transform 150ms ease, background 150ms ease, color 150ms ease;
}

.heart.active {
  background: #ffcdc0;
  color: #d63f21;
  transform: scale(1.1);
}

.ticket-price {
  display: flex;
  align-items: baseline;
  gap: 14px;
}

.price {
  margin: 0;
  font-size: 2rem;
  font-weight: 800;
}

.price-label {
  color: #7a7f99;
  font-weight: 700;
}

.benefits {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 12px;
}

.benefits li {
  padding: 16px 18px;
  border-radius: 18px;
  background: #f6f7ff;
  color: #4a5165;
}

.cta-button {
  border: none;
  border-radius: 999px;
  padding: 16px 20px;
  background: #d64d26;
  color: white;
  font-weight: 800;
  cursor: pointer;
  transition: transform 150ms ease, background 150ms ease;
}

.cta-button:hover {
  background: #b53f1f;
  transform: translateY(-1px);
}
</style>
