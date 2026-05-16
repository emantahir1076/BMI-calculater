/* =====================
   UNIT SYSTEM STATE
======================== */
let currentUnit = 'metric';

function switchUnit(unit) {
  currentUnit = unit;

  const metricBtn   = document.getElementById('metricBtn');
  const imperialBtn = document.getElementById('imperialBtn');
  const weightUnit  = document.getElementById('weightUnit');
  const heightUnit  = document.getElementById('heightUnit');
  const heightCm    = document.getElementById('heightCm');
  const heightImp   = document.getElementById('heightImperial');

  if (unit === 'metric') {
    metricBtn.classList.add('active');
    imperialBtn.classList.remove('active');
    weightUnit.textContent = 'kg';
    heightUnit.textContent = 'cm';
    heightCm.style.display  = 'block';
    heightImp.style.display = 'none';
  } else {
    imperialBtn.classList.add('active');
    metricBtn.classList.remove('active');
    weightUnit.textContent = 'lbs';
    heightUnit.textContent = 'ft / in';
    heightCm.style.display  = 'none';
    heightImp.style.display = 'flex';
  }

  clearErrors();
}

/* =====================
   VALIDATION HELPERS
======================== */
function setError(inputId, errorId, msg) {
  const input = document.getElementById(inputId);
  const err   = document.getElementById(errorId);
  if (input)  input.classList.add('error');
  if (err)    err.textContent = msg;
}

function clearErrors() {
  ['age', 'weight', 'heightCm', 'heightFt', 'heightIn'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.remove('error');
  });
  ['ageError', 'weightError', 'heightError'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = '';
  });
}

function validate(age, weightKg, heightM) {
  let ok = true;

  if (!age || isNaN(age) || age < 5 || age > 120) {
    setError('age', 'ageError', 'Enter a valid age between 5 and 120.');
    ok = false;
  }
  if (!weightKg || isNaN(weightKg) || weightKg < 1 || weightKg > 500) {
    setError('weight', 'weightError', 'Enter a valid weight.');
    ok = false;
  }
  if (!heightM || isNaN(heightM) || heightM < 0.5 || heightM > 3) {
    setError('heightCm', 'heightError', 'Enter a valid height.');
    ok = false;
  }
  return ok;
}

/* =====================
   BMI CATEGORY & DATA
======================== */
function getCategory(bmi) {
  if (bmi < 18.5) return 'underweight';
  if (bmi < 25)   return 'normal';
  if (bmi < 30)   return 'overweight';
  return 'obese';
}

function getCategoryLabel(cat) {
  return { underweight: 'Underweight', normal: 'Normal Weight', overweight: 'Overweight', obese: 'Obese' }[cat];
}

function getCategoryClass(cat) {
  return { underweight: 'cat-underweight', normal: 'cat-normal', overweight: 'cat-overweight', obese: 'cat-obese' }[cat];
}

function getGaugePercent(bmi) {
  // Map BMI to a 0-100% position on the gauge
  // Scale: <18.5 (0-25%), 18.5-25 (25-50%), 25-30 (50-75%), >30 (75-100%)
  if (bmi <= 18.5) return Math.max(2, (bmi / 18.5) * 25);
  if (bmi <= 25)   return 25 + ((bmi - 18.5) / 6.5) * 25;
  if (bmi <= 30)   return 50 + ((bmi - 25) / 5) * 25;
  return Math.min(98, 75 + ((bmi - 30) / 10) * 25);
}

/* =====================
   ADVICE DATA
======================== */
const ADVICE = {
  underweight: {
    summary: (name, bmi, gender) =>
      `Your BMI of <strong>${bmi}</strong> falls in the <strong>Underweight</strong> range (below 18.5). This may indicate insufficient calorie or nutrient intake. Being underweight can affect energy levels, immunity, and bone health. The good news is that with a structured plan, you can reach a healthy weight safely.`,
    cards: [
      { icon: '🍽️', title: 'Increase Calorie Intake',   text: 'Aim for 300–500 extra calories per day through nutrient-dense foods like nuts, avocado, whole grains, dairy, and lean proteins.' },
      { icon: '💪', title: 'Strength Training',          text: 'Resistance exercises like weightlifting help build muscle mass, which adds healthy weight and improves overall strength.' },
      { icon: '🥛', title: 'Protein-Rich Foods',         text: 'Include eggs, chicken, fish, legumes, and dairy in every meal. Protein is the building block of muscle tissue.' },
      { icon: '🍌', title: 'Healthy Snacking',           text: 'Add calorie-dense snacks between meals: peanut butter on toast, trail mix, smoothies with milk, banana, and oats.' },
      { icon: '🩺', title: 'Consult a Doctor',           text: 'Unexplained low weight can be linked to underlying conditions. A healthcare provider can check for thyroid issues or deficiencies.' },
      { icon: '😴', title: 'Rest & Recovery',            text: 'Quality sleep (7–9 hrs) is critical for muscle growth and hormone regulation that supports weight gain.' },
    ]
  },
  normal: {
    summary: (name, bmi, gender) =>
      `Your BMI of <strong>${bmi}</strong> falls in the <strong>Normal / Healthy Weight</strong> range (18.5–24.9). Great job! You are at a healthy weight for your height. Maintaining this range reduces your risk of chronic diseases. Focus on sustaining your current healthy lifestyle.`,
    cards: [
      { icon: '🥗', title: 'Balanced Diet',              text: 'Continue eating a variety of fruits, vegetables, whole grains, lean proteins, and healthy fats to maintain your weight.' },
      { icon: '🏃', title: 'Stay Active',                text: 'Aim for at least 150 minutes of moderate aerobic activity per week (e.g., brisk walking, cycling, swimming).' },
      { icon: '💧', title: 'Stay Hydrated',              text: 'Drink 8–10 glasses of water daily. Proper hydration supports metabolism, digestion, and overall energy levels.' },
      { icon: '🧘', title: 'Manage Stress',              text: 'Chronic stress can disrupt hormones and lead to weight changes. Practice mindfulness, yoga, or deep breathing regularly.' },
      { icon: '🛌', title: 'Prioritise Sleep',           text: 'Consistent, quality sleep supports healthy weight maintenance by regulating hunger hormones like leptin and ghrelin.' },
      { icon: '📊', title: 'Regular Check-ups',          text: 'Even at a healthy BMI, routine health check-ups help catch cholesterol, blood pressure, or blood sugar issues early.' },
    ]
  },
  overweight: {
    summary: (name, bmi, gender) =>
      `Your BMI of <strong>${bmi}</strong> falls in the <strong>Overweight</strong> range (25–29.9). This may increase the risk of heart disease, type 2 diabetes, and joint problems over time. However, even modest weight loss of 5–10% of body weight can significantly improve your health markers.`,
    cards: [
      { icon: '🥦', title: 'Eat a Calorie Deficit',      text: 'Reduce daily intake by 300–500 calories by cutting processed foods, sugary drinks, and refined carbs. Focus on whole foods.' },
      { icon: '🚶', title: 'Daily Movement',             text: 'Start with 30 minutes of walking daily. Gradually increase to include jogging, cycling, or swimming for cardio benefit.' },
      { icon: '📏', title: 'Portion Control',            text: 'Use smaller plates, avoid eating from packets, and chew slowly. Your brain needs 20 minutes to register fullness.' },
      { icon: '🚫', title: 'Cut Sugary Beverages',       text: 'Replace sodas, juices, and energy drinks with water, herbal teas, or black coffee. Liquid calories add up fast.' },
      { icon: '💪', title: 'Add Resistance Training',    text: 'Building muscle through weightlifting boosts your resting metabolism, helping you burn more calories even at rest.' },
      { icon: '🩺', title: 'Seek Professional Guidance', text: 'A dietitian or doctor can create a personalised plan. They can also screen for insulin resistance or hormonal causes.' },
    ]
  },
  obese: {
    summary: (name, bmi, gender) =>
      `Your BMI of <strong>${bmi}</strong> falls in the <strong>Obese</strong> range (30 or above). Obesity significantly raises the risk of heart disease, diabetes, sleep apnea, and joint disease. It is important to seek professional support and take gradual, sustainable steps toward a healthier weight. Every small improvement counts.`,
    cards: [
      { icon: '🩺', title: 'Medical Consultation',       text: 'Work with a doctor to rule out underlying conditions (thyroid, PCOS, insulin resistance) and get a safe weight-loss plan.' },
      { icon: '🥗', title: 'Whole-Food Diet',            text: 'Focus on vegetables, lean protein, whole grains, and healthy fats. Eliminate ultra-processed foods and fast food as much as possible.' },
      { icon: '🚶', title: 'Start Gently',               text: 'Begin with low-impact exercises: walking, water aerobics, or cycling. Even 10-minute walks 3x a day make a real difference.' },
      { icon: '📓', title: 'Track Your Intake',          text: 'Use a food diary or app to monitor calories and identify patterns. Awareness is the first step to meaningful change.' },
      { icon: '🧠', title: 'Behavioural Support',        text: 'Cognitive behavioural therapy (CBT) and support groups address emotional eating, which is often a core contributor to obesity.' },
      { icon: '😴', title: 'Improve Sleep Quality',      text: 'Poor sleep raises the hunger hormone ghrelin. Aim for 7–9 hours of sleep and address any sleep apnea with a specialist.' },
    ]
  }
};

/* =====================
   MAIN CALCULATE FUNCTION
======================== */
document.getElementById('bmiForm').addEventListener('submit', function (e) {
  e.preventDefault();
  clearErrors();

  // Gather inputs
  const age    = parseFloat(document.getElementById('age').value);
  const gender = document.querySelector('input[name="gender"]:checked').value;
  let weightKg, heightM;

  if (currentUnit === 'metric') {
    weightKg = parseFloat(document.getElementById('weight').value);
    const cm = parseFloat(document.getElementById('heightCm').value);
    heightM  = cm / 100;
  } else {
    const lbs    = parseFloat(document.getElementById('weight').value);
    const ft     = parseFloat(document.getElementById('heightFt').value) || 0;
    const inIn   = parseFloat(document.getElementById('heightIn').value) || 0;
    weightKg = lbs * 0.453592;
    heightM  = (ft * 12 + inIn) * 0.0254;
  }

  if (!validate(age, weightKg, heightM)) return;

  // Calculate BMI
  const rawBmi = weightKg / (heightM * heightM);
  const bmi    = rawBmi.toFixed(1);
  const cat    = getCategory(rawBmi);

  // Update result card
  document.getElementById('bmiValue').textContent    = bmi;
  const catEl = document.getElementById('bmiCategory');
  catEl.textContent = getCategoryLabel(cat);
  catEl.className   = 'bmi-category ' + getCategoryClass(cat);

  // Update gauge
  const pct    = getGaugePercent(rawBmi);
  document.getElementById('gaugeNeedle').style.left = pct + '%';

  // Summary
  const advice = ADVICE[cat];
  document.getElementById('resultSummary').innerHTML = advice.summary(gender, bmi, gender);

  // Advice cards
  const grid = document.getElementById('adviceGrid');
  grid.innerHTML = advice.cards.map((c, i) => `
    <div class="advice-card" style="animation-delay:${i * 0.07}s">
      <div class="advice-icon">${c.icon}</div>
      <div class="advice-title">${c.title}</div>
      <div class="advice-text">${c.text}</div>
    </div>
  `).join('');

  // Show result section
  const section = document.getElementById('resultSection');
  section.classList.add('visible');
  setTimeout(() => section.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
});