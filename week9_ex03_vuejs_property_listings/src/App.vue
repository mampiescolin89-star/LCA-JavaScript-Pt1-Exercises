<template>
  <div class="app-shell">
    <header class="hero">
      <div>
        <p class="eyebrow">Homes & Beyond</p>
        <h1>Cape Town stay finder</h1>
        <p class="subtitle">Discover curated short-term rentals with instant search and price sorting.</p>
      </div>
      <div class="stats-card">
        <span>{{ filteredCount }}</span>
        <small>filtered properties</small>
      </div>
    </header>

    <section class="controls">
      <div class="search-field">
        <label for="search">Search</label>
        <input
          id="search"
          type="search"
          placeholder="Search by title or location"
          v-model="searchQuery"
        />
      </div>

      <div class="actions-row">
        <button class="sort-button" @click="toggleSortOrder">
          Sort: {{ sortLabel }}
        </button>
        <button class="bookmark-toggle" @click="showOnlyFavorites = !showOnlyFavorites">
          {{ showOnlyFavorites ? 'Show all' : 'Show favorites' }}
        </button>
      </div>
    </section>

    <section class="cards-grid">
      <PropertyCard
        v-for="property in filteredAndSortedProperties"
        :key="property.id"
        :property="property"
        @toggle-favorite="toggleFavorite"
      />
      <p v-if="filteredAndSortedProperties.length === 0" class="empty-state">
        No properties match your search.
      </p>
    </section>
  </div>
</template>

<script>
import { ref, computed } from 'vue'
import PropertyCard from './components/PropertyCard.vue'

export default {
  name: 'App',
  components: { PropertyCard },
  setup() {
    const searchQuery = ref('')
    const sortOrder = ref('low-to-high')
    const showOnlyFavorites = ref(false)

    const properties = ref([
      {
        id: 1,
        title: 'Sea Point Studio',
        location: 'Sea Point',
        price: 120,
        type: 'Studio',
        available: true,
        image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80',
        favorite: false,
      },
      {
        id: 2,
        title: 'City Bowl Loft',
        location: 'City Bowl',
        price: 195,
        type: 'Loft',
        available: true,
        image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80',
        favorite: false,
      },
      {
        id: 3,
        title: 'V&A Waterfront Escape',
        location: 'Waterfront',
        price: 275,
        type: 'Apartment',
        available: false,
        image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=900&q=80',
        favorite: false,
      },
      {
        id: 4,
        title: 'Clifton Guest Suite',
        location: 'Clifton',
        price: 340,
        type: 'Suite',
        available: true,
        image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80',
        favorite: false,
      },
      {
        id: 5,
        title: 'Hout Bay Hideaway',
        location: 'Hout Bay',
        price: 160,
        type: 'Cottage',
        available: true,
        image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80',
        favorite: false,
      },
    ])

    const filteredProperties = computed(() => {
      const query = searchQuery.value.trim().toLowerCase()
      return properties.value.filter((property) => {
        const matchesText = [property.title, property.location]
          .join(' ')
          .toLowerCase()
          .includes(query)
        const matchesFavorite = showOnlyFavorites.value ? property.favorite : true
        return matchesText && matchesFavorite
      })
    })

    const filteredAndSortedProperties = computed(() => {
      const sorted = [...filteredProperties.value]
      if (sortOrder.value === 'low-to-high') {
        sorted.sort((a, b) => a.price - b.price)
      } else {
        sorted.sort((a, b) => b.price - a.price)
      }
      return sorted
    })

    const toggleSortOrder = () => {
      sortOrder.value = sortOrder.value === 'low-to-high' ? 'high-to-low' : 'low-to-high'
    }

    const sortLabel = computed(() => {
      return sortOrder.value === 'low-to-high' ? 'Price: Low → High' : 'Price: High → Low'
    })

    const filteredCount = computed(() => filteredAndSortedProperties.value.length)

    const toggleFavorite = (id) => {
      const property = properties.value.find((item) => item.id === id)
      if (property) {
        property.favorite = !property.favorite
      }
    }

    return {
      searchQuery,
      filteredAndSortedProperties,
      toggleSortOrder,
      sortLabel,
      filteredCount,
      toggleFavorite,
      showOnlyFavorites,
    }
  },
}
</script>

<style scoped>
:root {
  color-scheme: dark;
}

.app-shell {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1.5rem 4rem;
  font-family: 'Inter', system-ui, sans-serif;
  color: #0f172a;
}

.hero {
  display: grid;
  gap: 1rem;
  margin-bottom: 2rem;
  align-items: center;
}

.eyebrow {
  text-transform: uppercase;
  letter-spacing: 0.18em;
  color: #3b82f6;
  font-weight: 700;
  margin-bottom: 0.5rem;
}

h1 {
  font-size: clamp(2.1rem, 2.5vw, 3rem);
  margin: 0;
}

.subtitle {
  max-width: 44rem;
  color: #475569;
}

.stats-card {
  background: #eef2ff;
  padding: 1rem 1.25rem;
  border-radius: 18px;
  display: inline-flex;
  flex-direction: column;
  gap: 0.25rem;
  text-align: left;
}

.stats-card span {
  font-size: 1.8rem;
  font-weight: 700;
}

.controls {
  display: grid;
  gap: 1rem;
  margin-bottom: 2rem;
}

.search-field {
  display: grid;
  gap: 0.5rem;
}

label {
  font-weight: 600;
}

input[type='search'] {
  border: 1px solid #cbd5e1;
  border-radius: 14px;
  padding: 0.95rem 1rem;
  font-size: 1rem;
  outline: none;
}

.actions-row {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

button {
  border: none;
  cursor: pointer;
  border-radius: 999px;
  padding: 0.85rem 1.25rem;
  font-weight: 600;
}

.sort-button {
  background: #2563eb;
  color: white;
}

.bookmark-toggle {
  background: #f8fafc;
  color: #1e293b;
  border: 1px solid #cbd5e1;
}

.cards-grid {
  display: grid;
  gap: 1.5rem;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
}

.empty-state {
  grid-column: 1 / -1;
  color: #64748b;
  font-size: 1rem;
  text-align: center;
}
</style>
