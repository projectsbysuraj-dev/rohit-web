import { createClient } from '@supabase/supabase-js';
import { db } from './firebase';
import { ref, set, get } from 'firebase/database';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || 'https://cyyglqdmwxxreabyvcou.supabase.co';
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_3xbPir8YTl8WM5F8WYYClA_mlombla5';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export interface SupabaseUserData {
  id: string;
  name: string;
  phone: string;
  email: string;
  password?: string;
  created_at?: string;
}

// Local storage helper for fallback cache
function getLocalUsers(): Record<string, SupabaseUserData> {
  try {
    const data = localStorage.getItem('rohit_supabase_users');
    return data ? JSON.parse(data) : {};
  } catch (e) {
    return {};
  }
}

function saveLocalUser(user: SupabaseUserData) {
  try {
    const users = getLocalUsers();
    users[user.phone] = user;
    localStorage.setItem('rohit_supabase_users', JSON.stringify(users));
  } catch (e) {}
}

// Signup with Supabase & DB sync
export async function registerWithSupabase(name: string, phone: string, password: string) {
  const cleanPhone = phone.trim().replace(/\D/g, '');
  const syntheticEmail = `${cleanPhone}@user.app`;
  const userId = `sp_${cleanPhone}_${Date.now()}`;

  const userData: SupabaseUserData = {
    id: userId,
    name: name,
    phone: cleanPhone,
    email: syntheticEmail,
    password: password,
    created_at: new Date().toISOString(),
  };

  // 1. Save to local storage cache immediately
  saveLocalUser(userData);

  // 2. Save to Firebase Realtime DB for fallback cross-device sync
  try {
    await set(ref(db, `supabase_users/${cleanPhone}`), userData);
  } catch (fbErr) {
    console.log('Firebase user save notice:', fbErr);
  }

  let supabaseAuthSuccess = false;
  let supabaseTableSuccess = false;
  let errorDetails = '';

  // 3. Supabase Auth signup
  try {
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email: syntheticEmail,
      password: password,
      options: {
        data: {
          full_name: name,
          phone: cleanPhone,
          password: password,
        },
      },
    });

    if (authData?.user) {
      userData.id = authData.user.id;
      supabaseAuthSuccess = true;
    } else if (authError) {
      errorDetails = authError.message;
      console.warn('Supabase Auth Notice:', authError.message);
    }
  } catch (err: any) {
    console.warn('Supabase Auth Catch:', err);
  }

  // 4. Supabase 'users' table insert
  try {
    const { error: tableError } = await supabase.from('users').upsert([
      {
        id: userData.id,
        name: name,
        phone: cleanPhone,
        email: syntheticEmail,
        password: password,
        created_at: new Date().toISOString(),
      },
    ], { onConflict: 'phone' });

    if (!tableError) {
      supabaseTableSuccess = true;
    } else {
      console.warn('Supabase Table Upsert Notice:', tableError.message);
      if (!errorDetails) errorDetails = tableError.message;
    }
  } catch (tableCatch: any) {
    console.warn('Supabase Table Catch:', tableCatch);
  }

  return {
    success: true,
    user: userData,
    supabaseAuthSuccess,
    supabaseTableSuccess,
    errorDetails,
  };
}

// Login with Supabase, Firebase & Local Cache
export async function loginWithSupabase(phone: string, password: string) {
  const cleanPhone = phone.trim().replace(/\D/g, '');
  const syntheticEmail = `${cleanPhone}@user.app`;

  // 1. Direct Supabase Auth login
  try {
    const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
      email: syntheticEmail,
      password: password,
    });

    if (authData?.user) {
      const metadata = authData.user.user_metadata || {};
      const loggedUser: SupabaseUserData = {
        id: authData.user.id,
        name: metadata.full_name || metadata.name || `User ${cleanPhone.slice(-4)}`,
        phone: cleanPhone,
        email: syntheticEmail,
      };
      saveLocalUser(loggedUser);
      return {
        success: true,
        user: loggedUser,
        source: 'Supabase Auth',
      };
    } else if (authError) {
      console.log('Supabase Auth login attempt notice:', authError.message);
    }
  } catch (authErr) {
    console.log('Supabase Auth login attempt catch:', authErr);
  }

  // 2. Check Supabase REST 'users' table
  try {
    const { data: tableUsers, error: tableErr } = await supabase
      .from('users')
      .select('*')
      .eq('phone', cleanPhone)
      .limit(1);

    if (tableUsers && tableUsers.length > 0) {
      const u = tableUsers[0];
      if (u.password && u.password !== password) {
        return {
          success: false,
          error: 'Password galat hai! Kripya sahi password darj karein.',
        };
      }
      const loggedUser: SupabaseUserData = {
        id: u.id || `sp_${cleanPhone}`,
        name: u.name || `User ${cleanPhone.slice(-4)}`,
        phone: cleanPhone,
        email: syntheticEmail,
      };
      saveLocalUser(loggedUser);
      return {
        success: true,
        user: loggedUser,
        source: 'Supabase Users Table',
      };
    }
  } catch (spTableErr) {
    console.log('Supabase table select notice:', spTableErr);
  }

  // 3. Check Firebase Realtime DB for user record
  try {
    const snapshot = await get(ref(db, `supabase_users/${cleanPhone}`));
    if (snapshot.exists()) {
      const fbUser = snapshot.val() as SupabaseUserData;
      if (fbUser && fbUser.password) {
        if (fbUser.password === password) {
          saveLocalUser(fbUser);
          return {
            success: true,
            user: fbUser,
            source: 'Database Cache',
          };
        } else {
          return {
            success: false,
            error: 'Password galat hai! Kripya sahi password darj karein.',
          };
        }
      } else if (fbUser) {
        saveLocalUser(fbUser);
        return {
          success: true,
          user: fbUser,
          source: 'Database Cache',
        };
      }
    }
  } catch (fbFetchErr) {
    console.log('Firebase fetch user notice:', fbFetchErr);
  }

  // 4. Check LocalStorage cache
  const localUsers = getLocalUsers();
  if (localUsers[cleanPhone]) {
    const lUser = localUsers[cleanPhone];
    if (lUser.password && lUser.password !== password) {
      return {
        success: false,
        error: 'Password galat hai! Kripya sahi password darj karein.',
      };
    }
    return {
      success: true,
      user: lUser,
      source: 'Local Cache',
    };
  }

  // 5. User not found
  return {
    success: false,
    error: 'Yeh Mobile Number registered nahi hai. Kripya pehle Sign Up karein.',
  };
}

// Delete user from Supabase, Firebase & Local cache
export async function deleteUserFromSupabase(phone?: string, userId?: string, email?: string) {
  const cleanPhone = phone ? phone.trim().replace(/\D/g, '') : '';

  // 1. Delete from Supabase REST 'users' table
  try {
    if (cleanPhone) {
      const { error: err1 } = await supabase.from('users').delete().eq('phone', cleanPhone);
      if (err1) console.warn('Supabase delete phone notice:', err1.message);
    }
    if (userId) {
      const { error: err2 } = await supabase.from('users').delete().eq('id', userId);
      if (err2) console.warn('Supabase delete id notice:', err2.message);
    }
    if (email) {
      const { error: err3 } = await supabase.from('users').delete().eq('email', email);
      if (err3) console.warn('Supabase delete email notice:', err3.message);
    }
  } catch (e) {
    console.warn('Supabase table delete catch:', e);
  }

  // 2. Delete from Firebase RTDB cached users
  try {
    if (cleanPhone) {
      await set(ref(db, `supabase_users/${cleanPhone}`), null);
    }
    if (userId) {
      await set(ref(db, `users/${userId}`), null);
    }
  } catch (e) {
    console.warn('Firebase RTDB user delete catch:', e);
  }

  // 3. Remove from LocalStorage cache
  try {
    const users = getLocalUsers();
    if (cleanPhone && users[cleanPhone]) {
      delete users[cleanPhone];
    }
    if (userId && users[userId]) {
      delete users[userId];
    }
    localStorage.setItem('rohit_supabase_users', JSON.stringify(users));
  } catch (e) {}
}

