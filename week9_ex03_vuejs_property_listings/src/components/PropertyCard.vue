<template>
  <article class="property-card">
    <div class="image-frame">
      <img :src="property.image" :alt="property.title" />
      <span v-if="!property.available" class="badge unavailable">Not Available</span>
      <button class="favorite-button" @click="emitToggleFavorite">
        <span v-if="property.favorite">★</span>
        <span v-else>☆</span>
      </button>
    </div>

    <div class="property-content">
      <div class="top-line">
        <p class="type-pill">{{ property.type }}</p>
        <p class="price">R{{ property.price }}/night</p>
      </div>
      <h2>{{ property.title }}</h2>
      <p class="location">{{ property.location }}</p>
      <p class="availability" v-if="property.available">Available now</p>
    </div>
  </article>
</template>

<script>
export default {
  name: 'PropertyCard',
  props: {
    property: {
      type: Object,
      required: true,
    },
  },
  methods: {
    emitToggleFavorite() {
      this.$emit('toggle-favorite', this.property.id)
    },
  },
}
</script>

<style scoped>
.property-card {
  background: white;
  border-radius: 28px;
  overflow: hidden;
  box-shadow: 0 24px 80px rgba(15, 23, 42, 0.06);
  display: flex;
  flex-direction: column;
  min-height: 100%;
}

.image-frame {
  position: relative;
  min-height: 220px;
  overflow: hidden;
}

.image-frame img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.badge {
  position: absolute;
  top: 1rem;
  left: 1rem;
  background: rgba(15, 23, 42, 0.92);
  color: white;
  padding: 0.45rem 0.8rem;
  border-radius: 999px;
  font-size: 0.85rem;
  font-weight: 700;
}

.favorite-button {
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: rgba(255, 255, 255, 0.9);
  border: none;
  width: 2.8rem;
  height: 2.8rem;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
  color: #2563eb;
}

.property-content {
  padding: 1.4rem 1.5rem 1.7rem;
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
}

.top-line {
  display: flex;
  justify-content: space-between;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.type-pill {
  background: #e0f2fe;
  color: #0369a1;
  padding: 0.5rem 0.8rem;
  border-radius: 999px;
  font-weight: 700;
  font-size: 0.9rem;
}

.price {
  font-weight: 700;
  color: #0f172a;
}

h2 {
  margin: 0;
  font-size: 1.3rem;
}

.location {
  margin: 0;
  color: #475569;
}

.availability {
  margin: 0;
  font-weight: 600;
  color: #16a34a;
}
</style>
