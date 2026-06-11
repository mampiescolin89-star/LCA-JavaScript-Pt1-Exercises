<template>
  <div>
    <h2>➕ Add New Class</h2>
    <form @submit.prevent="submitForm">
      <div class="form-group">
        <label for="className">Class Name *</label>
        <input
          v-model="form.name"
          type="text"
          id="className"
          placeholder="e.g., Yoga, Pilates, Spinning"
          :class="{ error: errors.name }"
          @blur="validateField('name')"
        >
        <span v-if="errors.name" class="error-message">{{ errors.name }}</span>
      </div>

      <div class="form-group">
        <label for="coach">Coach Name *</label>
        <input
          v-model="form.coach"
          type="text"
          id="coach"
          placeholder="e.g., John Smith"
          :class="{ error: errors.coach }"
          @blur="validateField('coach')"
        >
        <span v-if="errors.coach" class="error-message">{{ errors.coach }}</span>
      </div>

      <div class="form-group">
        <label for="date">Date *</label>
        <input
          v-model="form.date"
          type="date"
          id="date"
          :class="{ error: errors.date }"
          @blur="validateField('date')"
        >
        <span v-if="errors.date" class="error-message">{{ errors.date }}</span>
      </div>

      <div class="form-group">
        <label for="time">Time *</label>
        <input
          v-model="form.time"
          type="time"
          id="time"
          :class="{ error: errors.time }"
          @blur="validateField('time')"
        >
        <span v-if="errors.time" class="error-message">{{ errors.time }}</span>
      </div>

      <div class="form-group">
        <label for="capacity">Capacity (Max: 100) *</label>
        <input
          v-model.number="form.capacity"
          type="number"
          id="capacity"
          min="1"
          max="100"
          placeholder="e.g., 20"
          :class="{ error: errors.capacity }"
          @blur="validateField('capacity')"
        >
        <span v-if="errors.capacity" class="error-message">{{ errors.capacity }}</span>
      </div>

      <button type="submit" class="btn btn-primary">Add Class</button>
    </form>
  </div>
</template>

<script>
export default {
  data() {
    return {
      form: {
        name: '',
        coach: '',
        date: '',
        time: '',
        capacity: ''
      },
      errors: {
        name: '',
        coach: '',
        date: '',
        time: '',
        capacity: ''
      }
    }
  },
  methods: {
    validateField(field) {
      const value = this.form[field]
      
      switch(field) {
        case 'name':
          this.errors.name = !value || value.trim() === '' ? 'Class name is required' : ''
          break
        case 'coach':
          this.errors.coach = !value || value.trim() === '' ? 'Coach name is required' : ''
          break
        case 'date':
          this.errors.date = !value ? 'Date is required' : ''
          break
        case 'time':
          this.errors.time = !value ? 'Time is required' : ''
          break
        case 'capacity':
          if (!value) {
            this.errors.capacity = 'Capacity is required'
          } else if (value < 1 || value > 100) {
            this.errors.capacity = 'Capacity must be between 1 and 100'
          } else {
            this.errors.capacity = ''
          }
          break
      }
    },
    validateForm() {
      Object.keys(this.form).forEach(field => {
        this.validateField(field)
      })
      
      return Object.values(this.errors).every(error => error === '')
    },
    submitForm() {
      if (!this.validateForm()) {
        return
      }

      this.$emit('add-session', {
        name: this.form.name.trim(),
        coach: this.form.coach.trim(),
        date: this.form.date,
        time: this.form.time,
        capacity: this.form.capacity
      })

      // Reset form
      this.form = {
        name: '',
        coach: '',
        date: '',
        time: '',
        capacity: ''
      }
      this.errors = {
        name: '',
        coach: '',
        date: '',
        time: '',
        capacity: ''
      }
    }
  }
}
</script>
