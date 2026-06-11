<template>
  <div class="session-item">
    <div class="session-details">
      <div class="session-title">{{ session.name }}</div>
      <div class="session-info">
        <strong>Coach:</strong> {{ session.coach }}
      </div>
      <div class="session-info">
        <strong>Date:</strong> {{ formatDate(session.date) }}
      </div>
      <div class="session-info">
        <strong>Time:</strong> {{ session.time }}
      </div>
      <div class="session-info">
        <strong>Capacity:</strong> {{ session.capacity }} spots
      </div>
    </div>
    <button class="btn btn-danger" @click="handleDelete">Delete</button>
  </div>
</template>

<script>
export default {
  props: {
    session: {
      type: Object,
      required: true
    }
  },
  methods: {
    formatDate(dateString) {
      const options = { year: 'numeric', month: 'short', day: 'numeric' }
      return new Date(dateString).toLocaleDateString('en-US', options)
    },
    handleDelete() {
      if (confirm(`Are you sure you want to delete "${this.session.name}"?`)) {
        this.$emit('delete', this.session.id)
      }
    }
  }
}
</script>
