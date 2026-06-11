<template>
  <div class="session-list">
    <div v-if="sessions.length === 0" class="empty-state">
      <div class="empty-state-icon">📭</div>
      <p>No sessions scheduled yet. Add one to get started!</p>
    </div>

    <div v-else>
      <ClassCard
        v-for="session in sessions"
        :key="session.id"
        :session="session"
        @delete="deleteSession"
      />
    </div>
  </div>
</template>

<script>
import ClassCard from './ClassCard.vue'

export default {
  components: {
    ClassCard
  },
  props: {
    sessions: {
      type: Array,
      required: true
    }
  },
  methods: {
    deleteSession(sessionId) {
      this.$emit('delete-session', sessionId)
    }
  }
}
</script>
