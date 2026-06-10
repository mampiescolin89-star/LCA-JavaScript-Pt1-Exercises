<template>
  <div class="app-shell">
    <header class="hero">
      <div class="hero-copy">
        <p class="eyebrow">Cape Town Food Fest</p>
        <h1>Celebrate food, music, and community in a single weekend.</h1>
        <p>
          Choose your ticket tier and explore the best festival experience for your appetite. From street food favourites to VIP chef lounge access, every pass is crafted for maximum flavour.
        </p>
      </div>
      <div class="hero-stats">
        <div>
          <strong>3</strong>
          <span>Ticket options</span>
        </div>
        <div>
          <strong>25+</strong>
          <span>Local chefs</span>
        </div>
        <div>
          <strong>2</strong>
          <span>Live stages</span>
        </div>
        <div>
          <strong>{{ favouriteCount }}</strong>
          <span>Favourited tiers</span>
        </div>
      </div>
    </header>

    <section class="cards-intro">
      <div>
        <p class="section-label">Ticket tiers</p>
        <h2>Find the pass that fits your festival vibe.</h2>
      </div>
      <p class="section-copy">
        Favourite the ticket tier that best matches your style and compare benefits at a glance.
      </p>
    </section>

    <section class="ticket-grid">
      <TicketCard
        v-for="ticket in tickets"
        :key="ticket.id"
        :ticket="ticket"
        :favourited="favourites.includes(ticket.id)"
        @toggle-favourite="toggleFavourite"
      />
    </section>

    <footer class="page-footer">
      <p>
        This landing page is a foundation for future ticketing systems and demonstrates an engaging Vue 3 component-based experience.
      </p>
    </footer>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import TicketCard from './components/TicketCard.vue'

const tickets = ref([
  {
    id: 1,
    name: 'Bronze Pass',
    price: 39,
    description: 'General admission for food lovers who want a fun festival day.',
    benefits: ['Street food sampling', 'Live music access', 'Festival map'],
    featured: false
  },
  {
    id: 2,
    name: 'Silver Pass',
    price: 69,
    description: 'Premium experience with priority entry and a free drink voucher.',
    benefits: ['Reserved seating', 'Free drink', 'Fast entry'],
    featured: true
  },
  {
    id: 3,
    name: 'Gold Pass',
    price: 99,
    description: 'VIP access with chef lounge visits and exclusive performance views.',
    benefits: ['VIP lounge', 'Meet the chefs', 'Front-row stage access'],
    featured: false
  }
])

const favourites = ref([])

const favouriteCount = computed(() => favourites.value.length)

function toggleFavourite(ticketId) {
  const index = favourites.value.indexOf(ticketId)
  if (index === -1) {
    favourites.value.push(ticketId)
  } else {
    favourites.value.splice(index, 1)
  }
}
</script>

<style>
:root {
  color-scheme: light;
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  background: #f7f8fc;
  color: #161c2d;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
}

.app-shell {
  max-width: 1200px;
  margin: 0 auto;
  padding: 32px 24px 48px;
}

.hero {
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: 24px;
  align-items: start;
  margin-bottom: 40px;
  padding: 32px;
  border-radius: 32px;
  background: linear-gradient(135deg, #fdf3e7 0%, #fff7f2 100%);
  box-shadow: 0 26px 60px rgba(22, 28, 45, 0.08);
}

.eyebrow {
  margin: 0 0 16px;
  color: #d25530;
  text-transform: uppercase;
  letter-spacing: 0.18em;
  font-weight: 800;
}

.hero h1 {
  margin: 0;
  font-size: clamp(2.1rem, 2.8vw, 3.4rem);
  line-height: 1.02;
  max-width: 700px;
}

.hero p {
  margin: 20px 0 0;
  max-width: 680px;
  color: #4e566f;
  line-height: 1.8;
}

.hero-stats {
  display: grid;
  gap: 18px;
}

.hero-stats div {
  padding: 20px 24px;
  border-radius: 24px;
  background: white;
  box-shadow: inset 0 0 0 1px rgba(22, 28, 45, 0.06);
}

.hero-stats strong {
  display: block;
  font-size: 2rem;
  color: #1f2937;
}

.hero-stats span {
  color: #6e748d;
  font-size: 0.95rem;
}

.cards-intro {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 24px;
}

.section-label {
  margin: 0 0 8px;
  text-transform: uppercase;
  letter-spacing: 0.16em;
  color: #8f95aa;
  font-size: 0.85rem;
}

.cards-intro h2 {
  margin: 0;
  font-size: clamp(1.75rem, 2.5vw, 2.6rem);
  line-height: 1.08;
}

.section-copy {
  margin: 0;
  color: #5d637b;
  max-width: 520px;
  line-height: 1.75;
}

.ticket-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 24px;
}

.page-footer {
  margin-top: 40px;
  padding: 24px;
  border-radius: 24px;
  background: #ffffff;
  color: #52586e;
  box-shadow: 0 18px 40px rgba(22, 28, 45, 0.06);
}

.page-footer p {
  margin: 0;
  line-height: 1.75;
}

@media (max-width: 860px) {
  .hero {
    grid-template-columns: 1fr;
  }

  .cards-intro {
    flex-direction: column;
  }
}

@media (max-width: 620px) {
  .app-shell {
    padding: 24px 16px 32px;
  }

  .hero {
    padding: 24px;
  }
}
</style>
