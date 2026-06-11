<template>
  <div>
    <header class="header">
      <h1>💪 FlexZone Fitness</h1>
      <p>Class Schedule Manager</p>
    </header>

    <div class="container">
      <!-- Add Class Form -->
      <div class="card">
        <ClassForm @add-session="addSession" />
      </div>

      <!-- Sessions List -->
      <div class="card">
        <h2>📅 Scheduled Sessions</h2>
        <div class="session-count">
          <p>{{ totalSessions }}</p>
          <span>Total Classes</span>
        </div>
        <ClassList 
          :sessions="sessions" 
          @delete-session="deleteSession"
        />
      </div>
    </div>
  </div>
</template>

<script>
import ClassForm from './components/ClassForm.vue'
import ClassList from './components/ClassList.vue'

export default {
  components: {
    ClassForm,
    ClassList
  },
  data() {
    return {
      sessions: [
        {
          id: 1,
          name: 'Morning Yoga',
          coach: 'Sarah Johnson',
          date: '2024-12-20',
          time: '07:00',
          capacity: 20
        },
        {
          id: 2,
          name: 'Spin Class',
          coach: 'Mike Chen',
          date: '2024-12-20',
          time: '18:00',
          capacity: 15
        }
      ],
      nextId: 3
    }
  },
  computed: {
    totalSessions() {
      return this.sessions.length
    }
  },
  methods: {
    addSession(newSession) {
      this.sessions.push({
        id: this.nextId++,
        ...newSession
      })
    },
    deleteSession(sessionId) {
      this.sessions = this.sessions.filter(session => session.id !== sessionId)
    }
  }
}
</script>
