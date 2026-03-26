

// ================================
// WORKOUT DATA
// Organized by: goal → location → day split
// ================================

const WORKOUTS = {

  tone: {
    gym: [
      {
        day: "Push Day",
        bodyParts: ["Chest", "Shoulders", "Triceps"],
        exercises: [
          { name: "Bench Press",          sets: 3, reps: "12-15", rest: "60s" },
          { name: "Shoulder Press",        sets: 3, reps: "12-15", rest: "60s" },
          { name: "Incline Dumbbell Press",sets: 3, reps: "12-15", rest: "60s" },
          { name: "Lateral Raises",        sets: 3, reps: "15",    rest: "45s" },
          { name: "Tricep Pushdowns",      sets: 3, reps: "15",    rest: "45s" },
          { name: "Overhead Tricep Ext.",  sets: 3, reps: "12",    rest: "45s" },
        ],
        cardio: { type: "Treadmill intervals", duration: "15 mins", note: "1 min fast / 1 min walk" }
      },
      {
        day: "Pull Day",
        bodyParts: ["Back", "Biceps"],
        exercises: [
          { name: "Lat Pulldown",          sets: 3, reps: "12-15", rest: "60s" },
          { name: "Seated Cable Row",      sets: 3, reps: "12-15", rest: "60s" },
          { name: "Single Arm DB Row",     sets: 3, reps: "12",    rest: "60s" },
          { name: "Face Pulls",            sets: 3, reps: "15",    rest: "45s" },
          { name: "Barbell Curl",          sets: 3, reps: "12",    rest: "45s" },
          { name: "Hammer Curls",          sets: 3, reps: "12",    rest: "45s" },
        ],
        cardio: { type: "Rowing machine", duration: "15 mins", note: "Steady moderate pace" }
      },
      {
        day: "Legs Day",
        bodyParts: ["Quads", "Hamstrings", "Glutes", "Calves"],
        exercises: [
          { name: "Barbell Squat",         sets: 4, reps: "12",    rest: "75s" },
          { name: "Romanian Deadlift",     sets: 3, reps: "12",    rest: "75s" },
          { name: "Leg Press",             sets: 3, reps: "15",    rest: "60s" },
          { name: "Walking Lunges",        sets: 3, reps: "12/leg",rest: "60s" },
          { name: "Leg Curl",              sets: 3, reps: "15",    rest: "45s" },
          { name: "Calf Raises",           sets: 4, reps: "20",    rest: "30s" },
        ],
        cardio: { type: "Stairmaster", duration: "15 mins", note: "Moderate pace" }
      },
      {
        day: "Core & Cardio",
        bodyParts: ["Abs", "Obliques", "Lower Back"],
        exercises: [
          { name: "Plank",                 sets: 3, reps: "45 secs", rest: "30s" },
          { name: "Cable Crunches",        sets: 3, reps: "15",      rest: "45s" },
          { name: "Hanging Leg Raises",    sets: 3, reps: "12",      rest: "45s" },
          { name: "Russian Twists",        sets: 3, reps: "20",      rest: "30s" },
          { name: "Back Extensions",       sets: 3, reps: "15",      rest: "45s" },
        ],
        cardio: { type: "Cycling", duration: "25 mins", note: "Zone 2 — you can hold a conversation" }
      }
    ],

    home: [
      {
        day: "Upper Body",
        bodyParts: ["Chest", "Shoulders", "Triceps", "Biceps"],
        exercises: [
          { name: "Push-ups",              sets: 4, reps: "15-20",  rest: "45s" },
          { name: "Diamond Push-ups",      sets: 3, reps: "12",     rest: "45s" },
          { name: "Pike Push-ups",         sets: 3, reps: "12",     rest: "45s" },
          { name: "Resistance Band Curl",  sets: 3, reps: "15",     rest: "45s" },
          { name: "Tricep Dips (chair)",   sets: 3, reps: "15",     rest: "45s" },
        ],
        cardio: { type: "Jump rope", duration: "15 mins", note: "30s on / 30s rest" }
      },
      {
        day: "Lower Body",
        bodyParts: ["Quads", "Glutes", "Hamstrings", "Calves"],
        exercises: [
          { name: "Bodyweight Squats",     sets: 4, reps: "20",     rest: "45s" },
          { name: "Bulgarian Split Squat", sets: 3, reps: "12/leg", rest: "60s" },
          { name: "Glute Bridges",         sets: 3, reps: "20",     rest: "45s" },
          { name: "Reverse Lunges",        sets: 3, reps: "12/leg", rest: "45s" },
          { name: "Calf Raises",           sets: 4, reps: "25",     rest: "30s" },
        ],
        cardio: { type: "High knees + Jumping jacks circuit", duration: "15 mins", note: "45s on / 15s rest" }
      },
      {
        day: "Core & Mobility",
        bodyParts: ["Abs", "Obliques", "Flexibility"],
        exercises: [
          { name: "Plank",                 sets: 3, reps: "45 secs", rest: "30s" },
          { name: "Bicycle Crunches",      sets: 3, reps: "20",      rest: "30s" },
          { name: "Mountain Climbers",     sets: 3, reps: "30 secs", rest: "30s" },
          { name: "Side Plank",            sets: 3, reps: "30s/side",rest: "30s" },
          { name: "Superman Hold",         sets: 3, reps: "12",      rest: "30s" },
        ],
        cardio: { type: "Brisk walk or light jog", duration: "30 mins", note: "Outside if possible — great for mental health too" }
      }
    ]
  },

  bulk: {
    gym: [
      {
        day: "Chest & Triceps",
        bodyParts: ["Chest", "Triceps"],
        exercises: [
          { name: "Barbell Bench Press",   sets: 4, reps: "6-8",   rest: "90s" },
          { name: "Incline DB Press",      sets: 4, reps: "8-10",  rest: "90s" },
          { name: "Cable Flyes",           sets: 3, reps: "12",    rest: "60s" },
          { name: "Close Grip Bench",      sets: 3, reps: "8-10",  rest: "75s" },
          { name: "Skull Crushers",        sets: 3, reps: "10",    rest: "60s" },
        ],
        cardio: { type: "None (bulk phase)", duration: "Optional 10 min walk", note: "Keep cardio minimal to preserve calories" }
      },
      {
        day: "Back & Biceps",
        bodyParts: ["Back", "Biceps"],
        exercises: [
          { name: "Deadlift",              sets: 4, reps: "5",     rest: "120s" },
          { name: "Barbell Row",           sets: 4, reps: "8",     rest: "90s"  },
          { name: "Pull-ups",              sets: 3, reps: "Max",   rest: "90s"  },
          { name: "Barbell Curl",          sets: 3, reps: "10",    rest: "60s"  },
          { name: "Incline DB Curl",       sets: 3, reps: "10",    rest: "60s"  },
        ],
        cardio: { type: "None (bulk phase)", duration: "Optional 10 min walk", note: "Keep cardio minimal to preserve calories" }
      },
      {
        day: "Legs",
        bodyParts: ["Quads", "Hamstrings", "Glutes", "Calves"],
        exercises: [
          { name: "Barbell Squat",         sets: 5, reps: "5",     rest: "120s" },
          { name: "Leg Press",             sets: 4, reps: "10",    rest: "90s"  },
          { name: "Romanian Deadlift",     sets: 3, reps: "10",    rest: "75s"  },
          { name: "Leg Curl",              sets: 3, reps: "12",    rest: "60s"  },
          { name: "Calf Raises",           sets: 5, reps: "15",    rest: "45s"  },
        ],
        cardio: { type: "None (bulk phase)", duration: "Optional 10 min walk", note: "Keep cardio minimal to preserve calories" }
      },
      {
        day: "Shoulders",
        bodyParts: ["Shoulders", "Traps"],
        exercises: [
          { name: "Overhead Press",        sets: 4, reps: "6-8",   rest: "90s" },
          { name: "Arnold Press",          sets: 3, reps: "10",    rest: "75s" },
          { name: "Lateral Raises",        sets: 4, reps: "15",    rest: "45s" },
          { name: "Rear Delt Flyes",       sets: 3, reps: "15",    rest: "45s" },
          { name: "Shrugs",                sets: 4, reps: "12",    rest: "60s" },
        ],
        cardio: { type: "None (bulk phase)", duration: "Optional 10 min walk", note: "Keep cardio minimal to preserve calories" }
      }
    ],
    home: []
  },

  cut: {
    gym: [
      {
        day: "Full Body A",
        bodyParts: ["Chest", "Back", "Legs"],
        exercises: [
          { name: "Bench Press",           sets: 3, reps: "15",    rest: "45s" },
          { name: "Lat Pulldown",          sets: 3, reps: "15",    rest: "45s" },
          { name: "Goblet Squat",          sets: 3, reps: "15",    rest: "45s" },
          { name: "DB Shoulder Press",     sets: 3, reps: "15",    rest: "45s" },
          { name: "Plank",                 sets: 3, reps: "45s",   rest: "30s" },
        ],
        cardio: { type: "HIIT Treadmill", duration: "20 mins", note: "30s sprint / 90s walk x 8 rounds" }
      },
      {
        day: "Full Body B",
        bodyParts: ["Shoulders", "Arms", "Core"],
        exercises: [
          { name: "Romanian Deadlift",     sets: 3, reps: "15",    rest: "45s" },
          { name: "Cable Row",             sets: 3, reps: "15",    rest: "45s" },
          { name: "Incline DB Press",      sets: 3, reps: "15",    rest: "45s" },
          { name: "Barbell Curl",          sets: 3, reps: "15",    rest: "45s" },
          { name: "Tricep Pushdown",       sets: 3, reps: "15",    rest: "45s" },
        ],
        cardio: { type: "Cycling", duration: "25 mins", note: "Moderate steady state" }
      }
    ],
    home: []
  },

  endurance: {
    gym: [
      {
        day: "Cardio + Upper",
        bodyParts: ["Heart", "Chest", "Back"],
        exercises: [
          { name: "Treadmill Run",         sets: 1, reps: "30 mins", rest: "—" },
          { name: "Push-ups",              sets: 3, reps: "20",      rest: "30s" },
          { name: "Pull-ups",              sets: 3, reps: "Max",     rest: "45s" },
        ],
        cardio: { type: "Run", duration: "30 mins", note: "Aim for consistent pace" }
      }
    ],
    home: []
  }

};