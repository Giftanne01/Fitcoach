// ================================
// MEAL PLAN DATA
// Organized by goal
// ================================

const MEALS = {

  tone: {
    calories: "Maintenance calories (bodyweight kg × 33)",
    protein: "1.8g per kg of bodyweight",
    carbs: "Moderate — focus on complex carbs",
    fats: "Healthy fats — avocado, nuts, olive oil",
    meals: [
      {
        time: "7:00 AM — Breakfast",
        name: "Protein Oats",
        foods: ["1 cup rolled oats", "1 scoop protein powder", "1 banana", "1 tbsp peanut butter", "250ml milk"],
        macros: { calories: 520, protein: "35g", carbs: "65g", fats: "12g" }
      },
      {
        time: "10:00 AM — Snack",
        name: "Greek Yogurt Bowl",
        foods: ["200g Greek yogurt", "Handful of berries", "1 tbsp honey", "10 almonds"],
        macros: { calories: 280, protein: "18g", carbs: "30g", fats: "8g" }
      },
      {
        time: "1:00 PM — Lunch",
        name: "Grilled Chicken & Rice",
        foods: ["200g grilled chicken breast", "1 cup brown rice", "1 cup steamed broccoli", "1 tbsp olive oil"],
        macros: { calories: 620, protein: "50g", carbs: "65g", fats: "10g" }
      },
      {
        time: "4:00 PM — Pre-Workout",
        name: "Energy Snack",
        foods: ["1 banana", "2 rice cakes", "1 tbsp almond butter"],
        macros: { calories: 250, protein: "6g", carbs: "42g", fats: "7g" }
      },
      {
        time: "7:00 PM — Dinner",
        name: "Salmon & Veggies",
        foods: ["200g grilled salmon", "1 medium sweet potato", "Mixed salad with olive oil"],
        macros: { calories: 580, protein: "45g", carbs: "40g", fats: "18g" }
      },
      {
        time: "9:00 PM — Optional Snack",
        name: "Casein Night Snack",
        foods: ["200g cottage cheese", "Cinnamon", "5 walnut halves"],
        macros: { calories: 200, protein: "24g", carbs: "8g", fats: "8g" }
      }
    ]
  },

  bulk: {
    calories: "Surplus — bodyweight kg × 38-40",
    protein: "2g per kg of bodyweight",
    carbs: "High — rice, pasta, oats, potatoes",
    fats: "Moderate healthy fats",
    meals: [
      {
        time: "7:00 AM — Breakfast",
        name: "Big Gains Breakfast",
        foods: ["4 whole eggs", "2 slices whole grain toast", "1 cup oats", "1 banana", "250ml whole milk"],
        macros: { calories: 820, protein: "45g", carbs: "95g", fats: "22g" }
      },
      {
        time: "10:00 AM — Snack",
        name: "Mass Shake",
        foods: ["2 scoops protein powder", "1 cup oats", "1 banana", "2 tbsp peanut butter", "300ml milk"],
        macros: { calories: 780, protein: "55g", carbs: "88g", fats: "18g" }
      },
      {
        time: "1:00 PM — Lunch",
        name: "Chicken & Pasta",
        foods: ["250g chicken breast", "2 cups pasta", "Tomato sauce", "Parmesan"],
        macros: { calories: 850, protein: "65g", carbs: "100g", fats: "12g" }
      },
      {
        time: "7:00 PM — Dinner",
        name: "Beef & Rice",
        foods: ["200g lean beef mince", "1.5 cups white rice", "Stir fry vegetables", "Soy sauce"],
        macros: { calories: 720, protein: "55g", carbs: "80g", fats: "16g" }
      }
    ]
  },

  cut: {
    calories: "Deficit — bodyweight kg × 26-28",
    protein: "2.2g per kg — keep protein HIGH to preserve muscle",
    carbs: "Low-moderate — earned around workouts",
    fats: "Moderate healthy fats",
    meals: [
      {
        time: "7:00 AM — Breakfast",
        name: "Egg White Scramble",
        foods: ["5 egg whites + 1 whole egg", "Spinach & peppers", "1 slice whole grain toast"],
        macros: { calories: 320, protein: "32g", carbs: "22g", fats: "8g" }
      },
      {
        time: "1:00 PM — Lunch",
        name: "Tuna Salad",
        foods: ["2 cans tuna", "Large mixed salad", "1 tbsp olive oil", "Lemon juice"],
        macros: { calories: 380, protein: "50g", carbs: "10g", fats: "14g" }
      },
      {
        time: "7:00 PM — Dinner",
        name: "Chicken & Vegetables",
        foods: ["200g grilled chicken", "Roasted vegetables", "1/2 cup brown rice"],
        macros: { calories: 480, protein: "48g", carbs: "42g", fats: "8g" }
      }
    ]
  },

  endurance: {
    calories: "Maintenance + slight surplus on training days",
    protein: "1.6g per kg",
    carbs: "HIGH — your body runs on carbs",
    fats: "Moderate",
    meals: [
      {
        time: "7:00 AM — Breakfast",
        name: "Runner's Breakfast",
        foods: ["2 cups oats", "Banana", "Honey", "Orange juice"],
        macros: { calories: 580, protein: "15g", carbs: "110g", fats: "8g" }
      },
      {
        time: "1:00 PM — Lunch",
        name: "Carb Load Lunch",
        foods: ["2 cups pasta", "Grilled chicken", "Tomato sauce", "Whole grain bread"],
        macros: { calories: 720, protein: "45g", carbs: "105g", fats: "10g" }
      }
    ]
  }

};

