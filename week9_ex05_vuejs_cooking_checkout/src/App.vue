<template>
  <div class="app-shell">
    <header class="topbar">
      <div>
        <p class="eyebrow">Cooking Masterclass</p>
        <h1>Cooking Classes Checkout</h1>
      </div>
      <div class="cart-indicator" :class="{ active: cartItems.length > 0 }">
        <span class="icon">🛒</span>
        <strong>{{ cartItems.length }}</strong>
      </div>
    </header>

    <div class="checkout-container">
      <!-- Catalog Section -->
      <section class="catalog-section">
        <h2>Available Classes</h2>
        <div class="course-grid">
          <CourseCard
            v-for="course in courses"
            :key="course.id"
            :course="course"
            :in-cart="isInCart(course.id)"
            :cart-quantity="getCartQuantity(course.id)"
            @add-to-cart="addToCart"
          />
        </div>
      </section>

      <!-- Cart Section -->
      <section class="cart-section">
        <CartPanel
          :items="cartItems"
          :courses-map="coursesMap"
          @update-quantity="updateQuantity"
          @remove-item="removeFromCart"
          @clear-cart="clearCart"
        />
        <PriceSummary
          :items="cartItems"
          :courses-map="coursesMap"
          :tax-rate="TAX_RATE"
        />
      </section>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import CourseCard from './components/CourseCard.vue'
import CartPanel from './components/CartPanel.vue'
import PriceSummary from './components/PriceSummary.vue'

const TAX_RATE = 0.08 // 8% tax

const courses = ref([
  {
    id: 1,
    title: 'Plant-Based Comfort Food',
    chef: 'Maya Carter',
    level: 'Beginner',
    price: 59,
    available: true,
    description: 'Learn to turn seasonal vegetables into indulgent, satisfying meals.'
  },
  {
    id: 2,
    title: 'Sushi Rolling Techniques',
    chef: 'Kaito Nakamura',
    level: 'Intermediate',
    price: 79,
    available: false,
    description: 'Master the art of sushi rice, nori wrapping, and clean presentation.'
  },
  {
    id: 3,
    title: 'Italian Pasta Essentials',
    chef: 'Luca Romano',
    level: 'Beginner',
    price: 49,
    available: true,
    description: 'Make fresh pastas, sauces, and the perfect pairing for every dish.'
  },
  {
    id: 4,
    title: 'Artisan Baking Basics',
    chef: 'Nina Patel',
    level: 'Intermediate',
    price: 69,
    available: true,
    description: 'Create breads, pastries, and sweet treats with professional techniques.'
  },
  {
    id: 5,
    title: 'Modern Plating Workshop',
    chef: 'Elias Chen',
    level: 'Advanced',
    price: 99,
    available: true,
    description: 'Design restaurant-style plates with balance, colour, and texture.'
  }
])

const cartItems = ref([])

const coursesMap = computed(() => {
  const map = {}
  courses.value.forEach(course => {
    map[course.id] = course
  })
  return map
})

function addToCart(courseId) {
  const course = courses.value.find(c => c.id === courseId)
  if (!course || !course.available) return

  const existingItem = cartItems.value.find(item => item.courseId === courseId)
  if (existingItem) {
    existingItem.quantity++
  } else {
    cartItems.value.push({
      courseId,
      quantity: 1
    })
  }
  saveCart()
}

function updateQuantity(courseId, quantity) {
  const item = cartItems.value.find(item => item.courseId === courseId)
  if (item) {
    if (quantity > 0) {
      item.quantity = quantity
    } else {
      removeFromCart(courseId)
    }
    saveCart()
  }
}

function removeFromCart(courseId) {
  cartItems.value = cartItems.value.filter(item => item.courseId !== courseId)
  saveCart()
}

function clearCart() {
  cartItems.value = []
  saveCart()
}

function isInCart(courseId) {
  return cartItems.value.some(item => item.courseId === courseId)
}

function getCartQuantity(courseId) {
  const item = cartItems.value.find(item => item.courseId === courseId)
  return item ? item.quantity : 0
}

function saveCart() {
  localStorage.setItem('cookingCartItems', JSON.stringify(cartItems.value))
}

function loadCart() {
  const saved = localStorage.getItem('cookingCartItems')
  if (saved) {
    try {
      cartItems.value = JSON.parse(saved)
    } catch (e) {
      console.error('Error loading cart:', e)
    }
  }
}

onMounted(() => {
  loadCart()
})
</script>

<style>
:root {
  color-scheme: light;
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  background: #f3f4ff;
  color: #1f273f;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
}

.app-shell {
  min-height: 100vh;
  padding: 40px 24px;
  max-width: 1400px;
  margin: 0 auto;
}

.topbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 32px;
}

.eyebrow {
  margin: 0 0 8px;
  font-size: 0.9rem;
  color: #616b78;
  text-transform: uppercase;
  letter-spacing: 0.16em;
}

.topbar h1 {
  margin: 0;
  font-size: clamp(2rem, 3vw, 3rem);
  line-height: 1.05;
  max-width: 760px;
}

.cart-indicator {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  border-radius: 999px;
  padding: 14px 20px;
  background: white;
  font-weight: 600;
  font-size: 1.1rem;
  box-shadow: 0 4px 12px rgba(31, 45, 63, 0.08);
  transition: all 200ms ease;
}

.cart-indicator.active {
  background: #e8f0ff;
  color: #0052cc;
}

.cart-indicator .icon {
  font-size: 1.4rem;
}

.checkout-container {
  display: grid;
  grid-template-columns: 1fr 380px;
  gap: 32px;
}

.catalog-section h2 {
  margin: 0 0 24px;
  font-size: 1.5rem;
  color: #1f273f;
}

.course-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 24px;
}

.cart-section {
  display: flex;
  flex-direction: column;
  gap: 24px;
  height: fit-content;
  position: sticky;
  top: 24px;
}

@media (max-width: 1024px) {
  .checkout-container {
    grid-template-columns: 1fr;
  }

  .cart-section {
    position: static;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 24px;
  }
}

@media (max-width: 768px) {
  .app-shell {
    padding: 24px 16px;
  }

  .topbar {
    flex-direction: column;
    align-items: flex-start;
  }

  .checkout-container {
    grid-template-columns: 1fr;
  }

  .course-grid {
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  }

  .cart-section {
    grid-template-columns: 1fr;
    gap: 16px;
  }
}

@media (max-width: 480px) {
  .course-grid {
    grid-template-columns: 1fr;
  }
}
</style>
