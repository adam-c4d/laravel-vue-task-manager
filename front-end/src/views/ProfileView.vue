<script setup lang="ts">
import DeleteAccountForm from '@/components/profile/DeleteAccountForm.vue'
import UpdatePasswordForm from '@/components/profile/UpdatePasswordForm.vue'
import UpdateProfileForm from '@/components/profile/UpdateProfileForm.vue'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
</script>

<template>
  <div class="page-head"><h1>Profile</h1></div>

  <div class="card page-card">
    <!-- After a page refresh the user takes a moment to load (see AppLayout) -->
    <div v-if="auth.userError" class="alert" role="alert">
      {{ auth.userError }}
      <button type="button" class="plain" @click="auth.fetchUser()">Reload</button>
    </div>
    <p v-else-if="!auth.user" class="muted wait">Loading...</p>

    <template v-else>
      <section>
        <div>
          <h2>Profile information</h2>
          <p class="muted">Your name, and the email you log in with.</p>
        </div>
        <UpdateProfileForm :user="auth.user" />
      </section>
      <section>
        <div>
          <h2>Update password</h2>
          <p class="muted">Changing it logs you out on your other devices.</p>
        </div>
        <UpdatePasswordForm :user="auth.user" />
      </section>
      <section>
        <div>
          <h2>Delete account</h2>
          <p class="muted">This deletes your account and all of your tasks. It can't be undone.</p>
        </div>
        <DeleteAccountForm />
      </section>
    </template>
  </div>
</template>

<style scoped>
/* The heading on the left, its form on the right. They stack when there is no room */
section { display: flex; flex-wrap: wrap; gap: 20px 48px; padding: 24px 0; }
section > :first-child { flex: 1 1 220px; }
section > :last-child { flex: 2 1 320px; min-width: 0; }
h2 { margin-bottom: 6px; line-height: 1.2; }
.wait { padding: 16px 0; }
</style>
