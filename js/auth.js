/* ==========================================================================
   Comsue Gaming — Client-Side Auth, Registration & Session Helper
   ========================================================================== */

(() => {
  'use strict';

  const AUTH_KEY = 'comsue_gaming_auth_user_v1';
  const USERS_KEY = 'comsue_gaming_users_v1';

  const DEFAULT_USERS = [
    {
      username: 'napat_dev',
      email: 'napat@comsue.gg',
      password: '123456',
      createdAt: 1700000000000
    }
  ];

  function loadUsers() {
    try {
      const raw = localStorage.getItem(USERS_KEY);
      if (!raw) {
        localStorage.setItem(USERS_KEY, JSON.stringify(DEFAULT_USERS));
        return [...DEFAULT_USERS];
      }
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : [...DEFAULT_USERS];
    } catch {
      return [...DEFAULT_USERS];
    }
  }

  function saveUsers(users) {
    try {
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
    } catch {
      // Ignore storage quota issues
    }
  }

  const ComsueAuth = {
    getUsers() {
      return loadUsers();
    },

    getUser() {
      try {
        const raw = localStorage.getItem(AUTH_KEY) || sessionStorage.getItem(AUTH_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        return parsed && parsed.username ? parsed : null;
      } catch {
        return null;
      }
    },

    register({ username, email, password }) {
      const cleanUsername = String(username || '').trim();
      const cleanEmail = String(email || '').trim().toLowerCase();
      const cleanPassword = String(password || '');

      if (cleanUsername.length < 3) {
        return { ok: false, error: 'Account name must be at least 3 characters.' };
      }
      if (!/^[a-zA-Z0-9_]+$/.test(cleanUsername)) {
        return { ok: false, error: 'Account name can only contain letters, numbers, and underscores.' };
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
        return { ok: false, error: 'Please enter a valid email address.' };
      }
      if (cleanPassword.length < 4) {
        return { ok: false, error: 'Password must be at least 4 characters.' };
      }

      const users = loadUsers();
      const usernameExists = users.some(
        (u) => u.username.toLowerCase() === cleanUsername.toLowerCase()
      );
      if (usernameExists) {
        return { ok: false, error: `Account name "${cleanUsername}" is already taken.` };
      }

      const emailExists = users.some((u) => u.email.toLowerCase() === cleanEmail);
      if (emailExists) {
        return { ok: false, error: 'This email address is already registered.' };
      }

      const newUser = {
        username: cleanUsername,
        email: cleanEmail,
        password: cleanPassword,
        createdAt: Date.now()
      };
      users.push(newUser);
      saveUsers(users);

      return { ok: true, user: newUser };
    },

    authenticate(identifier, password, remember = true) {
      const cleanId = String(identifier || '').trim().toLowerCase();
      const cleanPassword = String(password || '');
      if (!cleanId || !cleanPassword) {
        return { ok: false, error: 'Please enter your account name and password.' };
      }

      const users = loadUsers();
      const matched = users.find(
        (u) =>
          (u.username.toLowerCase() === cleanId || u.email.toLowerCase() === cleanId) &&
          u.password === cleanPassword
      );

      if (!matched) {
        return {
          ok: false,
          error: 'Please check your account name/email and password and try again.'
        };
      }

      this.login(matched.username, remember, matched.email);
      return { ok: true, user: matched };
    },

    login(username, remember = true, email = '') {
      const cleanName = String(username || '').trim();
      if (!cleanName) return null;
      const payload = JSON.stringify({
        username: cleanName,
        email: email || '',
        loggedInAt: Date.now()
      });
      localStorage.removeItem(AUTH_KEY);
      sessionStorage.removeItem(AUTH_KEY);
      if (remember) {
        localStorage.setItem(AUTH_KEY, payload);
      } else {
        sessionStorage.setItem(AUTH_KEY, payload);
      }
      return { username: cleanName };
    },

    logout() {
      localStorage.removeItem(AUTH_KEY);
      sessionStorage.removeItem(AUTH_KEY);
      window.location.replace('login.html');
    },

    requireAuth() {
      if (!this.getUser()) {
        window.location.replace('login.html');
        return false;
      }
      return true;
    },

    redirectIfAuthenticated() {
      if (this.getUser()) {
        window.location.replace('index.html');
        return true;
      }
      return false;
    }
  };

  window.ComsueAuth = ComsueAuth;
})();
