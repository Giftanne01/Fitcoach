
import { auth, db } from './firebase.js';
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-auth.js";
import { doc, setDoc, getDoc } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-firestore.js";

// ================================
// AUTH GUARD + LOAD PROFILE
// ================================
onAuthStateChanged(auth, async (user) => {
  if (!user) {
    window.location.href = 'login.html';
    return;
  }

  try {
    // Try loading from Firestore first
    const docRef = doc(db, 'users', user.uid);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      const profile = docSnap.data().profile;

      // Update localStorage cache
      localStorage.setItem('fitcoach_profile', JSON.stringify(profile));

      loadProfile(profile);
      showDashboard(profile);

    } else {
      // No Firestore data — check localStorage
      const saved = localStorage.getItem('fitcoach_profile');
      if (saved) {
        const profile = JSON.parse(saved);
        loadProfile(profile);
        showDashboard(profile);
      }
      // Otherwise show the profile form
    }

  } catch (error) {
    console.error('Error loading profile:', error);

    // Fall back to localStorage
    const saved = localStorage.getItem('fitcoach_profile');
    if (saved) {
      const profile = JSON.parse(saved);
      loadProfile(profile);
      showDashboard(profile);
    }
  }
});



// ================================
// LOGO — GO HOME
// ================================
document.getElementById('logo').addEventListener('click', () => {
  const saved = localStorage.getItem('fitcoach_profile');
  if (saved) loadProfile(JSON.parse(saved));

  document.getElementById('dashboard').style.display = 'none';
  document.getElementById('profile-section').style.display = 'block';

  window.scrollTo({ top: 0, behavior: 'smooth' });
});


// ================================
// SAVE PROFILE — to Firestore
// ================================
document.getElementById('save-profile-btn').addEventListener('click', async () => {
  console.log('Current user:', auth.currentUser);
  const checkedDays = [...document.querySelectorAll('.day-chip input:checked')]
    .map(cb => cb.value);

  const profile = {
    name:     document.getElementById('name').value.trim(),
    age:      document.getElementById('age').value,
    weight:   document.getElementById('weight').value,
    height:   document.getElementById('height').value,
    goal:     document.getElementById('goal').value,
    location: document.getElementById('location').value,
    days:     checkedDays
  };

  if (!profile.name || !profile.age || !profile.weight || !profile.goal || !profile.location || profile.days.length === 0) {
    alert('Please fill in all fields and select at least one workout day!');
    return;
  }

  const user = auth.currentUser;

  try {
    // Save to Firestore
    await setDoc(doc(db, 'users', user.uid), { profile });

    // Also save to localStorage as cache
    localStorage.setItem('fitcoach_profile', JSON.stringify(profile));

    showDashboard(profile);
    showToast('✅ Profile saved to the cloud!');

  } catch (error) {
    console.error('Error saving profile:', error);
    // Fall back to localStorage only
    localStorage.setItem('fitcoach_profile', JSON.stringify(profile));
    showDashboard(profile);
  }

  try {
  await setDoc(doc(db, 'users', user.uid), { profile });
  console.log('Saved to Firestore! UID:', user.uid); // ← ADD THIS
  localStorage.setItem('fitcoach_profile', JSON.stringify(profile));
  showDashboard(profile);
  showToast('✅ Profile saved to the cloud!');
} catch (error) {
  console.error('Firestore error:', error); // ← check this
  localStorage.setItem('fitcoach_profile', JSON.stringify(profile));
  showDashboard(profile);
}
});


// ================================
// EDIT PROFILE BUTTON
// ================================
document.getElementById('edit-profile-btn').addEventListener('click', () => {
  const saved = localStorage.getItem('fitcoach_profile');
  if (saved) loadProfile(JSON.parse(saved));
  document.getElementById('dashboard').style.display = 'none';
  document.getElementById('profile-section').style.display = 'block';
});

// ================================
// LOAD PROFILE INTO FORM
// ================================
function loadProfile(profile) {
  document.getElementById('name').value     = profile.name;
  document.getElementById('age').value      = profile.age;
  document.getElementById('weight').value   = profile.weight;
  document.getElementById('height').value   = profile.height;
  document.getElementById('goal').value     = profile.goal;
  document.getElementById('location').value = profile.location;

  document.querySelectorAll('.day-chip input').forEach(cb => {
    cb.checked = profile.days.includes(cb.value);
  });
}

// ================================
// SHOW DASHBOARD
// ================================
function showDashboard(profile) {
  document.getElementById('profile-section').style.display = 'none';
  document.getElementById('dashboard').style.display = 'block';

  renderStats(profile);
  renderWorkoutPlan(profile);
  renderMealPlan(profile);
  renderAccountability(profile);
  renderProgressTracker(profile);
  renderHealthMetrics(profile);
  startAccountability(profile);
}

// ================================
// RENDER STATS
// ================================
function renderStats(profile) {
  const goalLabels = {
    bulk: 'Build Muscle',
    cut: 'Lose Weight',
    tone: 'Maintain & Tone',
    endurance: 'Endurance'
  };

  const locationLabels = {
    gym: 'Gym',
    home: 'Home',
    both: 'Gym & Home'
  };

  document.getElementById('dashboard-name').textContent = profile.name.toUpperCase();
  document.getElementById('stat-goal').textContent     = goalLabels[profile.goal] || profile.goal;
  document.getElementById('stat-weight').textContent   = profile.weight + ' kg';
  document.getElementById('stat-age').textContent      = profile.age + ' yrs';
  document.getElementById('stat-days').textContent     = profile.days.length + ' days';
  document.getElementById('stat-location').textContent = locationLabels[profile.location] || profile.location;
}

// ================================
// RENDER WORKOUT PLAN
// ================================
function renderWorkoutPlan(profile) {
  const container = document.getElementById('workout-plan-container');
  container.innerHTML = '';

  // Pick workout list based on goal and location
  const goal = profile.goal;
  const loc = profile.location === 'both' ? 'gym' : profile.location;

  const workoutDays = WORKOUTS[goal]?.[loc];

  if (!workoutDays || workoutDays.length === 0) {
    container.innerHTML = '<p style="color:var(--text-muted)">No workout data for this combination yet.</p>';
    return;
  }

  // Map available days to workout days
  const availableDays = profile.days;

  availableDays.forEach((day, index) => {
    const workout = workoutDays[index % workoutDays.length];

    const block = document.createElement('div');
    block.className = 'workout-day';

    block.innerHTML = `
      <div class="workout-day-header">
        <h3> ${day} — ${workout.day}</h3>
        <div class="body-parts">
          ${workout.bodyParts.map(bp => `<span class="body-part-tag">${bp}</span>`).join('')}
        </div>
      </div>
      <div class="workout-day-body">
        <table class="exercise-table">
          <thead>
            <tr>
              <th>EXERCISE</th>
              <th>SETS</th>
              <th>REPS</th>
              <th>REST</th>
            </tr>
          </thead>
          <tbody>
            ${workout.exercises.map(ex => `
              <tr>
                <td>${ex.name}</td>
                <td>${ex.sets}</td>
                <td>${ex.reps}</td>
                <td>${ex.rest}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
        <div class="cardio-note">
          🏃 <strong>Cardio:</strong> ${workout.cardio.type} — ${workout.cardio.duration} 
          <span style="color:var(--text-muted)"> | ${workout.cardio.note}</span>
        </div>
      </div>
    `;

    container.appendChild(block);
  });
}

// ================================
// RENDER MEAL PLAN
// ================================
function renderMealPlan(profile) {
  const mealData = MEALS[profile.goal];
  if (!mealData) return;

  // Diet summary
  document.getElementById('diet-summary').innerHTML = `
     <span>Calories:</span> ${mealData.calories}<br>
     <span>Protein:</span> ${mealData.protein}<br>
     <span>Carbs:</span> ${mealData.carbs}<br>
     <span>Fats:</span> ${mealData.fats}
  `;

  // Meals
  const container = document.getElementById('meal-plan-container');
  container.innerHTML = '';

  mealData.meals.forEach(meal => {
    const card = document.createElement('div');
    card.className = 'meal-card';
    card.innerHTML = `
      <div>
        <p class="meal-time">${meal.time}</p>
        <p class="meal-name">${meal.name}</p>
        <p class="meal-foods">${meal.foods.join(', ')}</p>
      </div>
      <div class="meal-macros">
        <strong>${meal.macros.calories} kcal</strong>
        P: ${meal.macros.protein} | C: ${meal.macros.carbs} | F: ${meal.macros.fats}
      </div>
    `;
    container.appendChild(card);
  });
}

// ================================
// RENDER ACCOUNTABILITY
// ================================
function renderAccountability(profile) {
  // Encouragement messages
  const messages = [
    ` LET'S GET IT ${profile.name.toUpperCase()}! No excuses today.`,
    ` You didn't come this far to only come this far.`,
    ` Every rep is a deposit into your future self.`,
    ` The pain you feel today is the strength you feel tomorrow.`,
    `Champions aren't born. They're built. Rep by rep.`,
    ` Your only competition is who you were yesterday.`,
    ` Tired? Good. That means it's working.`,
    ` Stay focused. Stay hungry. Stay dangerous.`
  ];

  const randomMsg = messages[Math.floor(Math.random() * messages.length)];
  document.getElementById('encouragement-box').textContent = randomMsg;

  // Water tracker — 8 glasses base, +1 per workout day
  const waterGoal = 8 + Math.floor(profile.days.length / 2);
  document.getElementById('water-goal').textContent = `Goal: ${waterGoal} glasses today`;

  const cupsContainer = document.getElementById('water-cups');
  cupsContainer.innerHTML = '';

  for (let i = 0; i < waterGoal; i++) {
    const cup = document.createElement('span');
    cup.className = 'water-cup';
    cup.textContent = '💧';
    cup.title = `Glass ${i + 1}`;

    cup.addEventListener('click', () => {
      cup.classList.toggle('drunk');
    });

    cupsContainer.appendChild(cup);
  }
}

// ================================
// TOAST NOTIFICATION SYSTEM
// ================================
function showToast(message, duration = 5000) {
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-message');

  toastMsg.textContent = message;
  toast.classList.add('show');

  // Auto hide after duration
  setTimeout(() => {
    toast.classList.remove('show');
  }, duration);
}

// Close button
document.getElementById('toast-close').addEventListener('click', () => {
  document.getElementById('toast').classList.remove('show');
});

// ================================
// WATER REMINDER — every 45 mins
// ================================
function startWaterReminder() {
  const waterMessages = [
    '💧 Hey! Time to drink a glass of water!',
    '💧 Hydration check! Grab that water bottle.',
    '💧 Your muscles need water to grow. Drink up!',
    '💧 Water break! Don\'t forget to stay hydrated.',
    '💧 Pro tip: Drink water BEFORE you feel thirsty.'
  ];

  // Show first reminder after 45 minutes, then every 45 mins
  setInterval(() => {
    const msg = waterMessages[Math.floor(Math.random() * waterMessages.length)];
    showToast(msg, 8000);
  }, 45 * 60 * 1000); // 45 minutes
}

// ================================
// ENCOURAGEMENT — every 30 mins
// ================================
function startEncouragementReminder(profile) {
  const messages = [
    `⚡${profile.name}, you're building something great. Keep going!`,
    `No one who ever gave their best regretted it.`,
    ` Small progress is still progress. Show up today.`,
    ` You vs You. Who's winning today?`,
    ` The only bad workout is the one that didn't happen.`,
    `Stay locked in ${profile.name}. The results are coming.`,
    ` Discipline is doing it even when you don't feel like it.`,
    `Beast mode isn't a feeling. It's a decision.`
  ];

  setInterval(() => {
    const msg = messages[Math.floor(Math.random() * messages.length)];
    showToast(msg, 6000);

    // Also update the encouragement box on dashboard
    const box = document.getElementById('encouragement-box');
    if (box) box.textContent = msg;

  }, 30 * 60 * 1000); // 30 minutes
}

// ================================
// WORKOUT DAY REMINDER
// ================================
function checkWorkoutDay(profile) {
  const days = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const today = days[new Date().getDay()];

  if (profile.days.includes(today)) {
    // It's a workout day!
    setTimeout(() => {
      showToast(`🏋️ Today is a WORKOUT DAY ${profile.name.toUpperCase()}! No excuses. Get it done! `, 10000);
    }, 3000); // Show 3 seconds after page loads
  } else {
    setTimeout(() => {
      showToast(`Rest day today ${profile.name}. Recover well, eat clean, sleep hard.`, 6000);
    }, 3000);
  }
}

// ================================
// START ALL REMINDERS
// ================================
function startAccountability(profile) {
  checkWorkoutDay(profile);
  startWaterReminder();
  startEncouragementReminder(profile);
}

// ================================
// PROGRESS TRACKER
// ================================
function renderProgressTracker(profile) {
  populateWorkoutSelect(profile);
  renderStreaks();
  renderHistory();
}

// Populate the workout dropdown with user's actual workouts
function populateWorkoutSelect(profile) {
  const select = document.getElementById('log-workout-select');
  const goal = profile.goal;
  const loc = profile.location === 'both' ? 'gym' : profile.location;
  const workouts = WORKOUTS[goal]?.[loc] || [];

  workouts.forEach(w => {
    const option = document.createElement('option');
    option.value = w.day;
    option.textContent = w.day + ' — ' + w.bodyParts.join(', ');
    select.appendChild(option);
  });
}

// ================================
// LOG WORKOUT — to Firestore
// ================================
document.getElementById('log-workout-btn').addEventListener('click', async () => {
  const select = document.getElementById('log-workout-select');
  const workout = select.value;

  if (!workout) {
    showToast('⚠️ Please select a workout to log!');
    return;
  }

  const today = new Date().toISOString().split('T')[0];
  const user = auth.currentUser;

  // Get existing logs
  const logs = JSON.parse(localStorage.getItem('fitcoach_logs') || '[]');

  const alreadyLogged = logs.find(l => l.date === today);
  if (alreadyLogged) {
    showToast('✅ You already logged a workout today. Beast!');
    return;
  }

  const newLog = { date: today, workout, completed: true };
  logs.push(newLog);

  // Save to localStorage
  localStorage.setItem('fitcoach_logs', JSON.stringify(logs));

  // Save to Firestore
  try {
    await setDoc(doc(db, 'users', user.uid), { logs }, { merge: true });
  } catch (error) {
    console.error('Error saving log:', error);
  }

  showToast(`🔥 WORKOUT LOGGED! ${workout} — DONE! Beast mode activated!`, 6000);
  renderStreaks();
  renderHistory();
});

  // Get existing logs
  const logs = JSON.parse(localStorage.getItem('fitcoach_logs') || '[]');

  
// Calculate and render streaks
function renderStreaks() {
  const logs = JSON.parse(localStorage.getItem('fitcoach_logs') || '[]');

  // Total workouts
  document.getElementById('total-workouts').textContent = logs.length;

  // This week count
  const oneWeekAgo = new Date();
  oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
  const thisWeek = logs.filter(l => new Date(l.date) >= oneWeekAgo);
  document.getElementById('this-week-count').textContent = thisWeek.length;

  // Streak — count consecutive days ending today
  let streak = 0;
  const today = new Date();

  for (let i = 0; i < 365; i++) {
    const checkDate = new Date(today);
    checkDate.setDate(today.getDate() - i);
    const dateStr = checkDate.toISOString().split('T')[0];

    if (logs.find(l => l.date === dateStr)) {
      streak++;
    } else {
      break; // Streak broken
    }
  }

  document.getElementById('streak-count').textContent = streak;
}

// Render workout history list
function renderHistory() {
  const logs = JSON.parse(localStorage.getItem('fitcoach_logs') || '[]');
  const container = document.getElementById('workout-history');

  if (logs.length === 0) {
    container.innerHTML = '<div class="no-history">No workouts logged yet. Complete your first session! </div>';
    return;
  }

  // Show most recent first
  const sorted = [...logs].reverse().slice(0, 10);

  container.innerHTML = sorted.map(log => `
    <div class="history-item">
      <div>
        <p class="history-date">${formatDate(log.date)}</p>
        <p class="history-workout">${log.workout}</p>
      </div>
      <span class="history-badge">DONE</span>
    </div>
  `).join('');
}

// Format date nicely
function formatDate(dateStr) {
  const date = new Date(dateStr + 'T00:00:00');
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

// ================================
// BMI & CALORIE CALCULATOR
// ================================
function renderHealthMetrics(profile) {
  const weight = parseFloat(profile.weight);
  const height = parseFloat(profile.height);
  const age    = parseFloat(profile.age);
  const days   = profile.days.length;

  if (!weight || !height || !age) return;

  // --- BMI ---
  const heightM = height / 100; // convert cm to meters
  const bmi = weight / (heightM * heightM);
  const bmiRounded = bmi.toFixed(1);

  document.getElementById('bmi-value').textContent = bmiRounded;

  // BMI Category
  let bmiTag = '';
  let bmiColor = '';
  let bmiPercent = 0;

  if (bmi < 18.5) {
    bmiTag = 'Underweight';
    bmiColor = '#4fc3f7';
    bmiPercent = (bmi / 18.5) * 25;
  } else if (bmi < 25) {
    bmiTag = ' Normal Weight';
    bmiColor = 'var(--success)';
    bmiPercent = 25 + ((bmi - 18.5) / 6.5) * 25;
  } else if (bmi < 30) {
    bmiTag = ' Overweight';
    bmiColor = 'var(--warning)';
    bmiPercent = 50 + ((bmi - 25) / 5) * 25;
  } else {
    bmiTag = ' Obese';
    bmiColor = 'var(--accent)';
    bmiPercent = Math.min(95, 75 + ((bmi - 30) / 10) * 25);
  }

  document.getElementById('bmi-tag').textContent = bmiTag;

  // Animate the BMI bar
  setTimeout(() => {
    const bar = document.getElementById('bmi-bar');
    bar.style.width = bmiPercent + '%';
    bar.style.background = bmiColor;
  }, 300);

  // --- TDEE (Mifflin-St Jeor) ---
  // Using a neutral formula (average of male/female)
  const bmr = (10 * weight) + (6.25 * height) - (5 * age);

  // Activity multiplier based on training days
  let multiplier = 1.2; // sedentary
  if (days >= 1 && days <= 2) multiplier = 1.375;
  else if (days >= 3 && days <= 4) multiplier = 1.55;
  else if (days >= 5 && days <= 6) multiplier = 1.725;
  else if (days === 7) multiplier = 1.9;

  const tdee = Math.round(bmr * multiplier);

  document.getElementById('tdee-value').textContent = tdee.toLocaleString();

  // Calorie breakdown by goal
  const goalAdjustments = {
    bulk:      { label: 'Bulking surplus',  adjust: +300, color: 'var(--warning)' },
    cut:       { label: 'Cutting deficit',  adjust: -400, color: 'var(--accent)'  },
    tone:      { label: 'Maintenance',      adjust: 0,    color: 'var(--success)' },
    endurance: { label: 'Endurance fuel',   adjust: +100, color: '#4fc3f7'        }
  };

  const adj = goalAdjustments[profile.goal];
  const targetCalories = tdee + adj.adjust;

  document.getElementById('calorie-breakdown').innerHTML = `
    <div class="calorie-row">
      <span>Base Metabolic Rate</span>
      <span>${Math.round(bmr)} kcal</span>
    </div>
    <div class="calorie-row">
      <span>Maintenance (TDEE)</span>
      <span>${tdee.toLocaleString()} kcal</span>
    </div>
    <div class="calorie-row">
      <span>${adj.label}</span>
      <span style="color:${adj.color}">${adj.adjust > 0 ? '+' : ''}${adj.adjust} kcal</span>
    </div>
    <div class="calorie-row">
      <span><strong>Your Daily Target</strong></span>
      <span><strong>${targetCalories.toLocaleString()} kcal</strong></span>
    </div>
  `;

  // --- Health Insight ---
  const idealWeightMin = Math.round(18.5 * heightM * heightM);
  const idealWeightMax = Math.round(24.9 * heightM * heightM);

  let insight = '';

  if (bmi < 18.5) {
    insight = `Your ideal weight range is ${idealWeightMin}–${idealWeightMax}kg. You're ${Math.round(idealWeightMin - weight)}kg below the healthy range. Focus on eating at a calorie surplus and building lean muscle.`;
  } else if (bmi < 25) {
    insight = `You're in the healthy BMI range! Your ideal weight is between ${idealWeightMin}–${idealWeightMax}kg and you're right in it. Focus on maintaining this through consistent training and clean eating.`;
  } else if (bmi < 30) {
    insight = `Your ideal weight range is ${idealWeightMin}–${idealWeightMax}kg. You're ${Math.round(weight - idealWeightMax)}kg above it. A ${Math.abs(adj.adjust)} kcal daily deficit with your current training plan will get you there.`;
  } else {
    insight = `Your ideal weight range is ${idealWeightMin}–${idealWeightMax}kg. You're on a journey — stay consistent, trust the process, and celebrate every small win. You've got this! `;
  }

  document.getElementById('health-insight').textContent = insight;
}

// ================================
// LOGOUT
// ================================

document.getElementById('logout-btn').addEventListener('click', async () => {
  await signOut(auth);
  localStorage.removeItem('fitcoach_profile');
  window.location.href = 'login.html';
});

// ================================
// NAV SMOOTH SCROLL
// ================================
document.getElementById('nav-workout')?.addEventListener('click', () => {
  document.getElementById('workout-plan-container')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

document.getElementById('nav-meals')?.addEventListener('click', () => {
  document.getElementById('meal-plan-container')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

document.getElementById('nav-progress')?.addEventListener('click', () => {
  document.getElementById('streak-count')?.closest('.card')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
});