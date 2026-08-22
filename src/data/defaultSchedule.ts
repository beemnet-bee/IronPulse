import { ExerciseDefinition, DailyScheduleTemplate, MealItemTemplate } from '../types';

export const EXERCISES_LIBRARY: Record<string, ExerciseDefinition> = {
  // --- CHEST ---
  'smith-bench-press': {
    id: 'smith-bench-press',
    name: 'Smith Bench Press',
    targetMuscle: 'Chest',
    secondaryMuscles: ['Triceps', 'Shoulders'],
    defaultSets: 2,
    defaultReps: '10',
    equipment: 'Smith Machine & Flat Bench',
    instructions: [
      'Position the flat bench centered under the Smith machine bar.',
      'Lie back so the bar aligns with mid-chest when lowered.',
      'Grip the bar slightly wider than shoulder width and rotate to unrack.',
      'Lower under control to light chest contact, pause briefly, then press explosively back to starting position without locking out elbows aggressively.'
    ],
    tips: ['Keep shoulder blades retracted and pinched into the bench.', 'Maintain slight arch in lower back and feet planted firmly.']
  },
  'cable-standing-high-to-low-fly': {
    id: 'cable-standing-high-to-low-fly',
    name: 'Cable Standing High to Low Fly',
    targetMuscle: 'Chest',
    secondaryMuscles: ['Shoulders'],
    defaultSets: 2,
    defaultReps: '10',
    equipment: 'Dual Cable Pulley Station (High Pulleys)',
    instructions: [
      'Set pulleys above head height. Grab D-handles with an overhand grip.',
      'Step forward with staggered feet for balance, leaning slightly forward with a flat torso.',
      'With a slight bend in the elbows, sweep arms downward and inward in a wide hugging arc.',
      'Squeeze lower and inner chest intensely at bottom, then slowly return under full tension.'
    ],
    tips: ['Focus on bringing the bicep to chest, not just moving the hands.', 'Do not let shoulders roll forward.']
  },
  'dumbbell-bench-press': {
    id: 'dumbbell-bench-press',
    name: 'Dumbbell Bench Press',
    targetMuscle: 'Chest',
    secondaryMuscles: ['Triceps', 'Shoulders'],
    defaultSets: 2,
    defaultReps: '10',
    equipment: 'Flat Bench & Dumbbells',
    instructions: [
      'Sit on bench holding dumbbells on thighs, kick them up as you lie back.',
      'Position dumbbells at chest level with palms angled slightly inward (45 degrees).',
      'Press dumbbells upward along a slight inward arc until arms are extended.',
      'Lower slowly over 2-3 seconds until you feel a deep, safe chest stretch.'
    ],
    tips: ['Keep wrists stacked directly over elbows throughout the press.', 'Tuck elbows at ~45-60 degrees from torso.']
  },
  'lever-seated-fly': {
    id: 'lever-seated-fly',
    name: 'Lever Seated Fly (Pec Deck)',
    targetMuscle: 'Chest',
    secondaryMuscles: ['Shoulders'],
    defaultSets: 3,
    defaultReps: '10',
    equipment: 'Pec Deck / Lever Fly Machine',
    instructions: [
      'Adjust seat height so handles align with mid-chest level.',
      'Press back and head firmly against backrest, grab handles with slight elbow bend.',
      'Bring handles together in a controlled clapping arc, squeezing the chest hard.',
      'Control the eccentric return until you feel a gentle chest stretch.'
    ],
    tips: ['Avoid allowing your shoulders to shrug upward.', 'Keep upper back pinned to pad.']
  },
  'cable-middle-fly': {
    id: 'cable-middle-fly',
    name: 'Cable Middle Fly',
    targetMuscle: 'Chest',
    secondaryMuscles: ['Shoulders'],
    defaultSets: 2,
    defaultReps: '10',
    equipment: 'Cable Station (Chest Height)',
    instructions: [
      'Set pulleys at chest height. Take a handle in each hand and step forward.',
      'With a slight elbow bend, bring handles together directly in front of the sternum.',
      'Hold the peak contraction for 1 full second, then control back to a full chest stretch.'
    ],
    tips: ['Keep core braced to avoid swaying back and forth.', 'Keep chest puffed out high.']
  },
  'low-to-high-cable-pull': {
    id: 'low-to-high-cable-pull',
    name: 'Low to High Cable Pull (Upper Chest Fly)',
    targetMuscle: 'Chest',
    secondaryMuscles: ['Shoulders'],
    defaultSets: 2,
    defaultReps: '10',
    equipment: 'Cable Station (Lowest Setting)',
    instructions: [
      'Attach D-handles to lowest pulley positions.',
      'Stand with staggered stance and palms facing upward or slightly neutral.',
      'Pull cables upward and inward toward eye level in a sweeping upward arc.',
      'Squeeze the clavicular (upper) head of the pecs before slowly lowering.'
    ],
    tips: ['Maintain a tall upright posture.', 'Control the eccentric descent.']
  },

  // --- TRICEPS ---
  'triceps-pushdown': {
    id: 'triceps-pushdown',
    name: 'Triceps Pushdown',
    targetMuscle: 'Triceps',
    secondaryMuscles: ['Forearms'],
    defaultSets: 3,
    defaultReps: '10',
    equipment: 'High Cable Pulley with Straight/V-Bar or Rope',
    instructions: [
      'Stand facing cable, grab attachment with elbows pinned tight against torso.',
      'Keeping upper arms stationary, push attachment downward until arms are fully straight.',
      'Squeeze the triceps at the bottom lock, then return up until forearms reach ~90 degrees.'
    ],
    tips: ['Do not swing shoulders or lean over the bar excessively.', 'Keep elbows glued to your ribs.']
  },
  'triceps-pushdown-15': {
    id: 'triceps-pushdown-15',
    name: 'Triceps Pushdown (High Rep)',
    targetMuscle: 'Triceps',
    secondaryMuscles: ['Forearms'],
    defaultSets: 2,
    defaultReps: '15',
    equipment: 'High Cable Pulley with Straight/V-Bar or Rope',
    instructions: [
      'Same strict technique as standard pushdown with lighter load for high-metabolic stress.',
      'Push down strictly, focusing on constant tension and a strong contraction on each rep.'
    ],
    tips: ['Pace the reps at 2 seconds down, 1 second hold, 2 seconds up.']
  },
  'high-pulley-overhead-triceps-extension': {
    id: 'high-pulley-overhead-triceps-extension',
    name: 'High Pulley Overhead Triceps Extension',
    targetMuscle: 'Triceps',
    secondaryMuscles: ['Forearms'],
    defaultSets: 2,
    defaultReps: '10',
    equipment: 'Cable Machine with Rope attachment',
    instructions: [
      'Attach rope to high pulley, face away from cable and bring rope overhead behind neck.',
      'Take a split stance and lean slightly forward.',
      'Extend forearms forward and overhead, pulling rope ends apart at full lockout.',
      'Slowly allow the rope to return behind your head for a deep triceps stretch.'
    ],
    tips: ['Keep upper arms parallel and still; only move from elbows.', 'Avoid flaring elbows excessively wide.']
  },

  // --- FOREARMS ---
  'over-bench-wrist-curl': {
    id: 'over-bench-wrist-curl',
    name: 'Over Bench Wrist Curl',
    targetMuscle: 'Forearms',
    secondaryMuscles: [],
    defaultSets: 2,
    defaultReps: '10',
    equipment: 'Barbell / Dumbbell & Flat Bench',
    instructions: [
      'Kneel next to bench, resting forearms flat across the pad with wrists hanging off edge, palms facing up.',
      'Let the bar roll down into fingers slightly, then curl fingers and wrists up as high as possible.',
      'Hold the peak contraction at the top for 1 second, then lower under control.'
    ],
    tips: ['Keep forearms firmly planted on bench; do not lift forearms off pad.', 'Use slow, controlled tempo.']
  },
  'cross-body-hammer-curl': {
    id: 'cross-body-hammer-curl',
    name: 'Cross Body Hammer Curl',
    targetMuscle: 'Forearms',
    secondaryMuscles: ['Biceps'],
    defaultSets: 2,
    defaultReps: '10',
    equipment: 'Dumbbells',
    instructions: [
      'Stand holding dumbbells with a neutral grip (palms facing sides).',
      'Curl one dumbbell across your torso towards the opposite pectoral/collarbone.',
      'Squeeze the brachioradialis and forearm at the peak, then lower slowly and repeat on other side.'
    ],
    tips: ['Keep elbow tucked close to body.', 'Do not use torso swing to heave the weight.']
  },
  'over-bench-one-arm-reverse-wrist-curl': {
    id: 'over-bench-one-arm-reverse-wrist-curl',
    name: 'Over Bench One Arm Reverse Wrist Curl',
    targetMuscle: 'Forearms',
    secondaryMuscles: [],
    defaultSets: 2,
    defaultReps: '10',
    equipment: 'Dumbbell & Bench',
    instructions: [
      'Rest forearm flat on bench with wrist hanging off, palm facing down (pronated).',
      'Curl the wrist upward against gravity towards ceiling.',
      'Squeeze forearm extensors at peak, then lower steadily down.'
    ],
    tips: ['Focus on pure wrist extension without forearm lifting.', 'Light weight with strict form is best.']
  },

  // --- BACK ---
  'cable-single-arm-high-row-chest-seated': {
    id: 'cable-single-arm-high-row-chest-seated',
    name: 'Cable Single Arm High Row With Chest Seated',
    targetMuscle: 'Back',
    secondaryMuscles: ['Biceps', 'Shoulders'],
    defaultSets: 2,
    defaultReps: '10',
    equipment: 'High Cable Pulley & Seated Bench with Chest Support',
    instructions: [
      'Sit facing high pulley with chest supported against pad or upright torso.',
      'Grab single D-handle with arm elevated. Pull elbow down and back toward your hip.',
      'Squeeze lat hard at bottom of movement without twisting torso excessively.',
      'Let arm extend fully up and forward to feel a deep lat stretch before initiating next rep.'
    ],
    tips: ['Drive with the elbow, not the hand.', 'Keep chest pushed tall into support.']
  },
  'incline-pushdown': {
    id: 'incline-pushdown',
    name: 'Incline Pushdown (Straight Arm Lat Pushdown)',
    targetMuscle: 'Back',
    secondaryMuscles: ['Triceps', 'Core'],
    defaultSets: 2,
    defaultReps: '10',
    equipment: 'Cable Station with Straight Bar / Rope',
    instructions: [
      'Set cable high, grip bar with overhand grip and hinge hips back with a slight torso lean.',
      'With arms almost fully straight (slight soft elbow), pull bar down in an arc to thighs.',
      'Squeeze lats forcefully at bottom, then return smoothly to head height.'
    ],
    tips: ['Do not bend elbows to turn it into a tricep extension.', 'Keep lats engaged throughout.']
  },
  'straight-back-seated-row': {
    id: 'straight-back-seated-row',
    name: 'Straight Back Seated Row',
    targetMuscle: 'Back',
    secondaryMuscles: ['Biceps', 'Shoulders'],
    defaultSets: 2,
    defaultReps: '10',
    equipment: 'Cable Seated Row Machine / V-Bar Handle',
    instructions: [
      'Sit on machine with feet firmly against footrests and knees slightly bent.',
      'Maintain an upright neutral spine (straight back, chest proud).',
      'Pull handle toward lower abdomen/belly button, retracting shoulder blades.',
      'Pause for 1 second of intense squeeze, then extend arms forward under control.'
    ],
    tips: ['Do not rock aggressively back and forth.', 'Keep shoulders depressed down away from ears.']
  },
  'cable-one-arm-twisting-seated-row': {
    id: 'cable-one-arm-twisting-seated-row',
    name: 'Cable One Arm Twisting Seated Row',
    targetMuscle: 'Back',
    secondaryMuscles: ['Biceps', 'Core'],
    defaultSets: 2,
    defaultReps: '10',
    equipment: 'Low Cable Row with Single Handle',
    instructions: [
      'Sit upright at low cable station, grab handle with one hand with palm facing down.',
      'As you row the handle toward your ribcage, rotate your wrist into a supinated (palm up) or neutral position.',
      'Allow a slight natural torso rotation to maximize lat shortening and squeeze.',
      'Return with control, allowing a full stretch on the working lat.'
    ],
    tips: ['Keep shoulder blade moving smoothly through protraction and retraction.', 'Do not use jerky momentum.']
  },
  'cable-neutral-grip-wide-pulldown': {
    id: 'cable-neutral-grip-wide-pulldown',
    name: 'Cable Neutral Grip Wide Pulldown',
    targetMuscle: 'Back',
    secondaryMuscles: ['Biceps', 'Shoulders'],
    defaultSets: 2,
    defaultReps: '10',
    equipment: 'Lat Pulldown Machine with Wide Neutral Grip Bar',
    instructions: [
      'Adjust thigh pad snug against knees. Grip wide neutral handles.',
      'Lean back very slightly (10-15 degrees) with chest lifted high.',
      'Pull bar down smoothly until it touches upper chest, driving elbows downward.',
      'Control bar all the way back up to full overhead stretch.'
    ],
    tips: ['Pull through your elbows.', 'Avoid swinging your lower back.']
  },
  'lever-lying-t-bar-row': {
    id: 'lever-lying-t-bar-row',
    name: 'Lever Lying T-Bar Row (Chest Supported Row)',
    targetMuscle: 'Back',
    secondaryMuscles: ['Biceps', 'Shoulders'],
    defaultSets: 2,
    defaultReps: '10',
    equipment: 'Chest-Supported T-Bar Row Machine',
    instructions: [
      'Lie chest-down on padded support, grasp handles firmly.',
      'Pull weight up by driving elbows toward the ceiling and pinching scapulae.',
      'Hold at top contraction for a brief pause.',
      'Lower the weight smoothly until back muscles are fully lengthened.'
    ],
    tips: ['Do not hyperextend neck or lift chest off pad.', 'Eliminates lower back strain completely.']
  },

  // --- BICEPS ---
  'dumbbell-incline-curl': {
    id: 'dumbbell-incline-curl',
    name: 'Dumbbell Incline Curl',
    targetMuscle: 'Biceps',
    secondaryMuscles: ['Forearms'],
    defaultSets: 3,
    defaultReps: '10',
    equipment: 'Incline Bench (45-60 deg) & Dumbbells',
    instructions: [
      'Lie back on incline bench with dumbbells hanging down at sides with arms fully extended.',
      'Keep upper arms vertical and curl dumbbells upward, rotating palms up (supinating) on the way up.',
      'Squeeze biceps hard at top without swinging elbows forward.',
      'Lower slowly to a deep stretch at bottom.'
    ],
    tips: ['Upper arms must stay stationary pointing straight down.', 'Emphasizes long head of the bicep.']
  },
  'lever-preacher-curl': {
    id: 'lever-preacher-curl',
    name: 'Lever Preacher Curl',
    targetMuscle: 'Biceps',
    secondaryMuscles: ['Forearms'],
    defaultSets: 2,
    defaultReps: '10',
    equipment: 'Preacher Curl Machine / Lever Station',
    instructions: [
      'Adjust seat so armpits rest snugly over top of preacher pad.',
      'Grip handles with underhand grip and arms resting flat against pad.',
      'Curl handles upward toward chin, contracting biceps tightly.',
      'Lower weight with control until arms are almost fully straight (do not hyperextend elbow).'
    ],
    tips: ['Keep triceps glued to pad to isolate biceps completely.', 'Never bounce at bottom of stroke.']
  },
  'seated-biceps-curl': {
    id: 'seated-biceps-curl',
    name: 'Seated Biceps Curl',
    targetMuscle: 'Biceps',
    secondaryMuscles: ['Forearms'],
    defaultSets: 2,
    defaultReps: '10',
    equipment: 'Upright Bench & Dumbbells',
    instructions: [
      'Sit tall on upright bench holding dumbbells at sides.',
      'Curl weights upward while keeping torso stable and elbows close to ribs.',
      'Squeeze biceps at the top of the movement, then lower with a 3-second negative.'
    ],
    tips: ['Sitting down prevents cheating and momentum.', 'Supinate palms fully as you curl.']
  },
  'cable-one-arm-biceps-curl': {
    id: 'cable-one-arm-biceps-curl',
    name: 'Cable One Arm Biceps Curl',
    targetMuscle: 'Biceps',
    secondaryMuscles: ['Forearms'],
    defaultSets: 2,
    defaultReps: '10',
    equipment: 'Low Cable Pulley & Single D-Handle',
    instructions: [
      'Stand facing low cable pulley holding single handle.',
      'Keep elbow pinned against side of ribcage.',
      'Curl handle upward toward shoulder, maintaining continuous cable tension.',
      'Squeeze at apex and lower smoothly under constant load.'
    ],
    tips: ['Cables provide uninterrupted tension through entire range of motion.']
  },

  // --- SHOULDERS ---
  'cable-one-arm-lateral-raise': {
    id: 'cable-one-arm-lateral-raise',
    name: 'Cable One Arm Lateral Raise',
    targetMuscle: 'Shoulders',
    secondaryMuscles: ['Core'],
    defaultSets: 2,
    defaultReps: '10',
    equipment: 'Low Cable Pulley with D-Handle / Cuff',
    instructions: [
      'Set cable to lowest or knee height. Stand sideways to cable.',
      'Hold pole with inside hand for stability, grip handle with outside hand across body or behind back.',
      'Raise arm out to the side until it reaches shoulder height (parallel to floor).',
      'Lower slowly under constant resistance.'
    ],
    tips: ['Lead with elbow and side delt, not hand or trap.', 'Slight forward lean of 10 degrees is ideal.']
  },
  'lateral-raise': {
    id: 'lateral-raise',
    name: 'Lateral Raise (Dumbbell)',
    targetMuscle: 'Shoulders',
    secondaryMuscles: ['Traps'],
    defaultSets: 2,
    defaultReps: '10',
    equipment: 'Dumbbells',
    instructions: [
      'Stand with feet hip-width apart, holding dumbbells at sides with slight forward lean.',
      'Raise arms laterally out to sides until elbows reach shoulder height.',
      'Pause for a fraction of a second, then lower steadily.'
    ],
    tips: ['Pour water motion: pinkies slightly higher than thumbs.', 'Avoid shrugging shoulders up.']
  },
  'dumbbell-seated-shoulder-press': {
    id: 'dumbbell-seated-shoulder-press',
    name: 'Dumbbell Seated Shoulder Press',
    targetMuscle: 'Shoulders',
    secondaryMuscles: ['Triceps', 'Upper Chest'],
    defaultSets: 2,
    defaultReps: '10',
    equipment: 'Upright / 75-Degree Bench & Dumbbells',
    instructions: [
      'Sit on bench with back firmly against pad. Bring dumbbells to shoulder height, palms forward or semi-neutral.',
      'Press dumbbells directly overhead until arms extend smoothly above head without clanking together.',
      'Lower under control to ear/chin level before next repetition.'
    ],
    tips: ['Keep core braced and lower back supported against bench.', 'Tuck elbows ~30 degrees in scapular plane.']
  },

  // --- LEGS & CALVES ---
  'dumbbell-walking-lunges': {
    id: 'dumbbell-walking-lunges',
    name: 'Dumbbell Walking Lunges',
    targetMuscle: 'Legs',
    secondaryMuscles: ['Calves', 'Core'],
    defaultSets: 2,
    defaultReps: '10',
    equipment: 'Pair of Dumbbells',
    instructions: [
      'Hold dumbbells at sides with tall posture and shoulders back.',
      'Step forward with one leg, lowering hips until both knees form 90-degree angles and back knee hovers just above floor.',
      'Drive through front heel to step forward directly into next stride with opposite leg.'
    ],
    tips: ['Keep front knee aligned over second toe, not caving inward.', 'Maintain upright spine.']
  },
  'lever-lying-leg-curl': {
    id: 'lever-lying-leg-curl',
    name: 'Lever Lying Leg Curl',
    targetMuscle: 'Legs',
    secondaryMuscles: ['Calves'],
    defaultSets: 2,
    defaultReps: '10',
    equipment: 'Lying Leg Curl Machine',
    instructions: [
      'Lie face down on machine with roller pad positioned just below calf muscles (above Achilles).',
      'Grip side handles and keep hips pressed down firmly into bench.',
      'Curl roller up smoothly toward glutes, flexing hamstrings hard at peak.',
      'Lower slowly over 3 seconds to full knee extension without slamming weight stack.'
    ],
    tips: ['Do not lift hips off pad during curl.', 'Dorsiflex ankles (toes pointed toward shins).']
  },
  'lever-seated-leg-curl': {
    id: 'lever-seated-leg-curl',
    name: 'Lever Seated Leg Curl',
    targetMuscle: 'Legs',
    secondaryMuscles: ['Calves'],
    defaultSets: 2,
    defaultReps: '10',
    equipment: 'Seated Leg Curl Machine',
    instructions: [
      'Adjust backrest and position knees in line with machine pivot point.',
      'Lock thigh pad securely over quads. Position ankle pad on lower calves.',
      'Curl legs downward and backward under the seat, squeezing hamstrings at full flexion.',
      'Control return back to starting position.'
    ],
    tips: ['Seated variation provides great hamstring stretch due to hip flexion.']
  },
  'lever-leg-extension': {
    id: 'lever-leg-extension',
    name: 'Lever Leg Extension',
    targetMuscle: 'Legs',
    secondaryMuscles: ['Calves'],
    defaultSets: 2,
    defaultReps: '10',
    equipment: 'Seated Leg Extension Machine',
    instructions: [
      'Sit comfortably on machine with back against pad and knees aligned with machine pivot point.',
      'Hook shins/ankles behind lower roller pad and grasp side handles for support.',
      'Extend legs upward until knees are fully straightened, squeezing quadriceps forcefully at top.',
      'Lower roller smoothly under 3-second negative descent to full deep stretch.'
    ],
    tips: ['Isolates rectus femoris and vastus quad muscles.', 'Do not use explosive swinging momentum.']
  },
  'smith-calf-raise': {
    id: 'smith-calf-raise',
    name: 'Smith Calf Raise',
    targetMuscle: 'Calves',
    secondaryMuscles: ['Legs'],
    defaultSets: 2,
    defaultReps: '10',
    equipment: 'Smith Machine & Calf Block / Step',
    instructions: [
      'Place calf block under Smith bar. Rest bar across upper traps/shoulders.',
      'Stand with balls of feet on edge of block, heels hanging free.',
      'Lower heels as low as possible for a deep 2-second calf stretch.',
      'Drive up onto big toes into maximum calf contraction, holding for 1 second at top.'
    ],
    tips: ['Full range of motion beats heavy bouncing every time.', 'Pause at stretch and peak contraction.']
  },

  // --- CORE ---
  'cable-kneeling-crunch': {
    id: 'cable-kneeling-crunch',
    name: 'Cable Kneeling Crunch',
    targetMuscle: 'Core',
    secondaryMuscles: [],
    defaultSets: 3,
    defaultReps: '10',
    equipment: 'High Cable Pulley with Rope',
    instructions: [
      'Kneel on floor facing high cable, holding rope ends next to temples or ears.',
      'Lock hips stationary above knees; do not sit back onto heels.',
      'Contract abs to curl spine and bring elbows toward thighs/knees.',
      'Exhale completely at bottom crunch, then unfurl spine back to starting position.'
    ],
    tips: ['Flex from the spine and abs, not by hinging at the hips.']
  },
  'lever-ab-coaster-crunch': {
    id: 'lever-ab-coaster-crunch',
    name: 'Lever Ab Coaster Crunch',
    targetMuscle: 'Core',
    secondaryMuscles: [],
    defaultSets: 2,
    defaultReps: '10',
    equipment: 'Ab Coaster Machine',
    instructions: [
      'Rest knees on carriage pad and place forearms on arm pads, gripping handles.',
      'Pull knees up along curved track using abdominal strength.',
      'Squeeze abs firmly at top of curve, then smoothly glide back down.'
    ],
    tips: ['Keep core pulled tight throughout movement.', 'Can swivel seat for obliques.']
  },
  'lever-total-abdominal-crunch': {
    id: 'lever-total-abdominal-crunch',
    name: 'Lever Total Abdominal Crunch',
    targetMuscle: 'Core',
    secondaryMuscles: [],
    defaultSets: 2,
    defaultReps: '10',
    equipment: 'Seated Total Abdominal Machine',
    instructions: [
      'Sit in machine, hooking ankles under lower pads and chest/shoulders under upper pads.',
      'Simultaneously crunch upper body downward and pull knees upward to meet in middle.',
      'Hold contraction for 1 second, then release slowly under control.'
    ],
    tips: ['Focus on pulling ribs toward pelvis in one fluid motion.']
  },
  'captains-chair-straight-leg-raise': {
    id: 'captains-chair-straight-leg-raise',
    name: "Captains Chair Straight Leg Raise",
    targetMuscle: 'Core',
    secondaryMuscles: ['Legs'],
    defaultSets: 2,
    defaultReps: '8',
    equipment: "Captain's Chair / Dip Station",
    instructions: [
      'Step into station, resting forearms on pads and gripping handles firmly.',
      'Let legs hang down straight. Keep back pressed against pad.',
      'Raise legs straight out in front of you until parallel to floor (or higher).',
      'Lower slowly without swinging or using momentum.'
    ],
    tips: ['Tuck pelvis up at the top for maximum lower abdominal recruitment.']
  },

  // --- NECK ---
  'seated-neck-extension': {
    id: 'seated-neck-extension',
    name: 'Seated Neck Extension',
    targetMuscle: 'Neck',
    secondaryMuscles: ['Traps'],
    defaultSets: 2,
    defaultReps: '10',
    equipment: 'Neck Harness / Resistance Band / Hand Resistance',
    instructions: [
      'Sit tall on bench with neck harness or towel/band resistance at back of head.',
      'Carefully nod head forward into chin tuck, feeling gentle stretch.',
      'Extend head backward against mild resistance in a smooth, controlled stroke.',
      'Pause gently at neutral/extension before returning.'
    ],
    tips: ['Always use light controlled resistance; avoid jerky movements.', 'Keep shoulders relaxed.']
  },
  'weighted-lying-neck-flexion': {
    id: 'weighted-lying-neck-flexion',
    name: 'Weighted Lying Neck Flexion',
    targetMuscle: 'Neck',
    secondaryMuscles: ['Core'],
    defaultSets: 2,
    defaultReps: '10',
    equipment: 'Flat Bench & Light Plate with Towel',
    instructions: [
      'Lie face up on bench with head hanging off edge.',
      'Place a light towel on forehead with a light weight plate held securely by hands.',
      'Lower head back gently into extension, then flex neck to bring chin toward chest.',
      'Perform slow, calculated repetitions.'
    ],
    tips: ['Safety first: start with very light weight or bodyweight manual resistance.', 'Never force beyond pain-free range.']
  },
  'lying-side-lifting-head': {
    id: 'lying-side-lifting-head',
    name: 'Lying Side Lifting Head (Neck Lateral Flexion)',
    targetMuscle: 'Neck',
    secondaryMuscles: [],
    defaultSets: 2,
    defaultReps: '10',
    equipment: 'Mat / Bench',
    instructions: [
      'Lie on your side on bench or floor with head unsupported.',
      'Lower head sideways toward shoulder.',
      'Lift head up toward opposite ceiling in a side-flexion motion.',
      'Complete reps, then flip over and repeat for other side.'
    ],
    tips: ['Keep body in straight lateral alignment.', 'Perform with fluid, smooth tempo.']
  },

  // --- CARDIO ---
  'walking-incline-treadmill': {
    id: 'walking-incline-treadmill',
    name: 'Walking on Incline Treadmill',
    targetMuscle: 'Cardio',
    secondaryMuscles: ['Calves', 'Legs'],
    defaultSets: 1,
    defaultReps: "5 min",
    isTimeBased: true,
    equipment: 'Treadmill (Incline 8-12%, Speed 4-5.5 km/h)',
    instructions: [
      'Set treadmill incline between 8% to 12% and speed at comfortable brisk walking pace.',
      'Walk with upright posture, pumping arms naturally without holding handrails.',
      'Drive through heels and engage glutes and calves.'
    ],
    tips: ['Do not lean back or grip the console.', 'Breathe rhythmically.']
  },
  'running-on-treadmill': {
    id: 'running-on-treadmill',
    name: 'Running on Treadmill',
    targetMuscle: 'Cardio',
    secondaryMuscles: ['Legs', 'Calves', 'Core'],
    defaultSets: 1,
    defaultReps: "5 min",
    isTimeBased: true,
    equipment: 'Treadmill',
    instructions: [
      'Transition treadmill speed to a steady jog/run (8-11 km/h).',
      'Maintain light foot strikes (midfoot landing) and keep shoulders relaxed.',
      'Sustain continuous pace for the target duration.'
    ],
    tips: ['Keep cadence quick and light.', 'Focus on deep nasal/diaphragmatic breaths.']
  },

  // --- EVENING ROUTINE ---
  'push-ups': {
    id: 'push-ups',
    name: 'Push-ups',
    targetMuscle: 'Chest',
    secondaryMuscles: ['Triceps', 'Shoulders', 'Core'],
    defaultSets: 2,
    defaultReps: '15',
    equipment: 'Bodyweight / Floor Mat',
    instructions: [
      'Place hands slightly wider than shoulder-width, body in a rigid plank line.',
      'Lower chest until 1-2 inches off floor, keeping elbows at 45 degrees.',
      'Push forcefully away from floor back to top plank position.'
    ],
    tips: ['Do not allow hips to sag or hike.', 'Maintain tight glutes and abs.']
  },
  'hanging-legs': {
    id: 'hanging-legs',
    name: 'Hanging Legs (Hanging Leg Raise)',
    targetMuscle: 'Core',
    secondaryMuscles: ['Forearms', 'Shoulders'],
    defaultSets: 1,
    defaultReps: '10',
    equipment: 'Pull-up Bar',
    instructions: [
      'Hang from pull-up bar with overhand grip and dead-hang active shoulders.',
      'Engage core and raise legs (straight or bent knee) toward hip height or higher.',
      'Lower with strict control without swinging.'
    ],
    tips: ['Prevent swinging by engaging lats and controlling the bottom turnaround.']
  },
  'sit-ups': {
    id: 'sit-ups',
    name: 'Sit-ups',
    targetMuscle: 'Core',
    secondaryMuscles: ['Legs'],
    defaultSets: 1,
    defaultReps: '15',
    equipment: 'Floor Mat',
    instructions: [
      'Lie on back with knees bent at 90 degrees and feet flat on floor.',
      'Cross arms over chest or fingertips by ears.',
      'Engage abs and curl torso all the way up to touch thighs.',
      'Lower down bone-by-bone under tension.'
    ],
    tips: ['Do not yank on back of head with fingers.']
  }
};

export const WEEKLY_SCHEDULE: Record<string, DailyScheduleTemplate> = {
  Monday: {
    day: 'Monday',
    morningWorkout: {
      title: 'Chest + Triceps + Forearm Day',
      timeWindow: '6AM - 7AM',
      focus: 'Chest, Triceps & Forearm Hypertrophy',
      exercises: [
        { exerciseId: 'smith-bench-press', targetSets: 2, targetReps: '10' },
        { exerciseId: 'cable-standing-high-to-low-fly', targetSets: 2, targetReps: '10' },
        { exerciseId: 'dumbbell-bench-press', targetSets: 2, targetReps: '10' },
        { exerciseId: 'triceps-pushdown', targetSets: 3, targetReps: '10' },
        { exerciseId: 'high-pulley-overhead-triceps-extension', targetSets: 2, targetReps: '10' },
        { exerciseId: 'over-bench-wrist-curl', targetSets: 2, targetReps: '10' },
        { exerciseId: 'cross-body-hammer-curl', targetSets: 2, targetReps: '10' },
        { exerciseId: 'over-bench-one-arm-reverse-wrist-curl', targetSets: 2, targetReps: '10' }
      ]
    },
    eveningWorkout: {
      title: 'Evening Bodyweight & Core Session',
      timeWindow: '8PM - 9PM',
      focus: 'Calisthenics & Core Endurance',
      exercises: [
        { exerciseId: 'push-ups', targetSets: 2, targetReps: '15' },
        { exerciseId: 'hanging-legs', targetSets: 1, targetReps: '10' },
        { exerciseId: 'sit-ups', targetSets: 1, targetReps: '15' }
      ]
    }
  },
  Tuesday: {
    day: 'Tuesday',
    morningWorkout: {
      title: 'Back + Biceps + Shoulder Day',
      timeWindow: '6AM - 7AM',
      focus: 'Back Width & Thickness, Biceps Peak & Deltoids',
      exercises: [
        { exerciseId: 'cable-single-arm-high-row-chest-seated', targetSets: 2, targetReps: '10' },
        { exerciseId: 'incline-pushdown', targetSets: 2, targetReps: '10' },
        { exerciseId: 'straight-back-seated-row', targetSets: 2, targetReps: '10' },
        { exerciseId: 'dumbbell-incline-curl', targetSets: 3, targetReps: '10' },
        { exerciseId: 'lever-preacher-curl', targetSets: 2, targetReps: '10' },
        { exerciseId: 'seated-biceps-curl', targetSets: 2, targetReps: '10' },
        { exerciseId: 'cable-one-arm-lateral-raise', targetSets: 2, targetReps: '10' },
        { exerciseId: 'dumbbell-seated-shoulder-press', targetSets: 2, targetReps: '10' }
      ]
    },
    eveningWorkout: {
      title: 'Evening Bodyweight & Core Session',
      timeWindow: '8PM - 9PM',
      focus: 'Calisthenics & Core Endurance',
      exercises: [
        { exerciseId: 'push-ups', targetSets: 2, targetReps: '15' },
        { exerciseId: 'hanging-legs', targetSets: 1, targetReps: '10' },
        { exerciseId: 'sit-ups', targetSets: 1, targetReps: '15' }
      ]
    }
  },
  Wednesday: {
    day: 'Wednesday',
    morningWorkout: {
      title: 'Leg + Core + Neck Day',
      timeWindow: '6AM - 7AM',
      focus: 'Lower Body Strength, Abdominal Density & Neck Stability',
      exercises: [
        { exerciseId: 'dumbbell-walking-lunges', targetSets: 2, targetReps: '10' },
        { exerciseId: 'lever-lying-leg-curl', targetSets: 2, targetReps: '10' },
        { exerciseId: 'lever-seated-leg-curl', targetSets: 2, targetReps: '10' },
        { exerciseId: 'smith-calf-raise', targetSets: 2, targetReps: '10' },
        { exerciseId: 'cable-kneeling-crunch', targetSets: 3, targetReps: '10' },
        { exerciseId: 'lever-ab-coaster-crunch', targetSets: 2, targetReps: '10' },
        { exerciseId: 'lever-total-abdominal-crunch', targetSets: 2, targetReps: '10' },
        { exerciseId: 'seated-neck-extension', targetSets: 2, targetReps: '10' },
        { exerciseId: 'weighted-lying-neck-flexion', targetSets: 2, targetReps: '10' }
      ]
    },
    eveningWorkout: {
      title: 'Evening Bodyweight & Core Session',
      timeWindow: '8PM - 9PM',
      focus: 'Calisthenics & Core Endurance',
      exercises: [
        { exerciseId: 'push-ups', targetSets: 2, targetReps: '15' },
        { exerciseId: 'hanging-legs', targetSets: 1, targetReps: '10' },
        { exerciseId: 'sit-ups', targetSets: 1, targetReps: '15' }
      ]
    }
  },
  Thursday: {
    day: 'Thursday',
    morningWorkout: {
      title: 'Chest + Triceps + Forearm Day',
      timeWindow: '6AM - 7AM',
      focus: 'Chest Fly Isolation, Triceps Volume & Grip Endurance',
      exercises: [
        { exerciseId: 'lever-seated-fly', targetSets: 3, targetReps: '10' },
        { exerciseId: 'cable-middle-fly', targetSets: 2, targetReps: '10' },
        { exerciseId: 'low-to-high-cable-pull', targetSets: 2, targetReps: '10' },
        { exerciseId: 'triceps-pushdown-15', targetSets: 2, targetReps: '15' },
        { exerciseId: 'high-pulley-overhead-triceps-extension', targetSets: 2, targetReps: '10' },
        { exerciseId: 'over-bench-wrist-curl', targetSets: 2, targetReps: '10' },
        { exerciseId: 'cross-body-hammer-curl', targetSets: 2, targetReps: '10' },
        { exerciseId: 'over-bench-one-arm-reverse-wrist-curl', targetSets: 2, targetReps: '10' }
      ]
    },
    eveningWorkout: {
      title: 'Evening Bodyweight & Core Session',
      timeWindow: '8PM - 9PM',
      focus: 'Calisthenics & Core Endurance',
      exercises: [
        { exerciseId: 'push-ups', targetSets: 2, targetReps: '15' },
        { exerciseId: 'hanging-legs', targetSets: 1, targetReps: '10' },
        { exerciseId: 'sit-ups', targetSets: 1, targetReps: '15' }
      ]
    }
  },
  Friday: {
    day: 'Friday',
    morningWorkout: {
      title: 'Back + Biceps + Shoulder Day',
      timeWindow: '6AM - 7AM',
      focus: 'Row Variations, Vertical Pull & Deltoid Development',
      exercises: [
        { exerciseId: 'cable-one-arm-twisting-seated-row', targetSets: 2, targetReps: '10' },
        { exerciseId: 'cable-neutral-grip-wide-pulldown', targetSets: 2, targetReps: '10' },
        { exerciseId: 'lever-lying-t-bar-row', targetSets: 2, targetReps: '10' },
        { exerciseId: 'dumbbell-incline-curl', targetSets: 3, targetReps: '10' },
        { exerciseId: 'lever-preacher-curl', targetSets: 2, targetReps: '10' },
        { exerciseId: 'cable-one-arm-biceps-curl', targetSets: 2, targetReps: '10' },
        { exerciseId: 'lateral-raise', targetSets: 2, targetReps: '10' },
        { exerciseId: 'dumbbell-seated-shoulder-press', targetSets: 2, targetReps: '10' }
      ]
    },
    eveningWorkout: {
      title: 'Evening Bodyweight & Core Session',
      timeWindow: '8PM - 9PM',
      focus: 'Calisthenics & Core Endurance',
      exercises: [
        { exerciseId: 'push-ups', targetSets: 2, targetReps: '15' },
        { exerciseId: 'hanging-legs', targetSets: 1, targetReps: '10' },
        { exerciseId: 'sit-ups', targetSets: 1, targetReps: '15' }
      ]
    }
  },
  Saturday: {
    day: 'Saturday',
    morningWorkout: {
      title: 'Neck + Core + Cardio Day',
      timeWindow: '6AM - 7AM',
      focus: 'Neck Thickness, Deep Core Conditioning & Aerobic Capacity',
      exercises: [
        { exerciseId: 'seated-neck-extension', targetSets: 2, targetReps: '10' },
        { exerciseId: 'lying-side-lifting-head', targetSets: 2, targetReps: '10' },
        { exerciseId: 'weighted-lying-neck-flexion', targetSets: 2, targetReps: '10' },
        { exerciseId: 'lever-total-abdominal-crunch', targetSets: 2, targetReps: '10' },
        { exerciseId: 'captains-chair-straight-leg-raise', targetSets: 2, targetReps: '8' },
        { exerciseId: 'cable-kneeling-crunch', targetSets: 2, targetReps: '10' },
        { exerciseId: 'lever-ab-coaster-crunch', targetSets: 2, targetReps: '10' },
        { exerciseId: 'walking-incline-treadmill', targetSets: 1, targetReps: "5 min" },
        { exerciseId: 'running-on-treadmill', targetSets: 1, targetReps: "5 min" }
      ]
    },
    eveningWorkout: {
      title: 'Evening Bodyweight & Core Session',
      timeWindow: '8PM - 9PM',
      focus: 'Calisthenics & Core Endurance',
      exercises: [
        { exerciseId: 'push-ups', targetSets: 2, targetReps: '15' },
        { exerciseId: 'hanging-legs', targetSets: 1, targetReps: '10' },
        { exerciseId: 'sit-ups', targetSets: 1, targetReps: '15' }
      ]
    }
  },
  Sunday: {
    day: 'Sunday',
    morningWorkout: null, // Rest Day
    eveningWorkout: {
      title: 'Evening Bodyweight & Core Session',
      timeWindow: '8PM - 9PM',
      focus: 'Calisthenics & Core Maintenance',
      exercises: [
        { exerciseId: 'push-ups', targetSets: 2, targetReps: '15' },
        { exerciseId: 'hanging-legs', targetSets: 1, targetReps: '10' },
        { exerciseId: 'sit-ups', targetSets: 1, targetReps: '15' }
      ]
    }
  }
};

export const DAILY_MEALS_SCHEDULE: MealItemTemplate[] = [
  {
    id: 'meal-potato',
    name: 'Boiled Potato',
    portion: '1 x Peeled',
    timeWindow: '5AM - 6AM',
    recommendedTime: '05:30',
    category: 'meal'
  },
  {
    id: 'meal-egg',
    name: 'Boiled Eggs',
    portion: '5 x Egg Whites',
    timeWindow: '8AM - 9AM',
    recommendedTime: '08:30',
    category: 'meal'
  },
  {
    id: 'meal-beans',
    name: 'Boiled Beans',
    portion: '1 Full Cup',
    timeWindow: '6PM - 7PM',
    recommendedTime: '18:30',
    category: 'meal'
  }
];

export const DAILY_WATER_SCHEDULE: MealItemTemplate[] = [
  {
    id: 'water-7am',
    name: 'Water Intake 1',
    portion: '0.5 Liter (500ml)',
    timeWindow: '7:00 AM',
    recommendedTime: '07:00',
    category: 'water',
    amountMl: 500
  },
  {
    id: 'water-9am',
    name: 'Water Intake 2',
    portion: '0.5 Liter (500ml)',
    timeWindow: '9:00 AM',
    recommendedTime: '09:00',
    category: 'water',
    amountMl: 500
  },
  {
    id: 'water-10am',
    name: 'Water Intake 3',
    portion: '0.25 Liter (250ml)',
    timeWindow: '10:00 AM',
    recommendedTime: '10:00',
    category: 'water',
    amountMl: 250
  },
  {
    id: 'water-3pm',
    name: 'Water Intake 4',
    portion: '0.25 Liter (250ml)',
    timeWindow: '3:00 PM',
    recommendedTime: '15:00',
    category: 'water',
    amountMl: 250
  },
  {
    id: 'water-7pm',
    name: 'Water Intake 5',
    portion: '0.5 Liter (500ml)',
    timeWindow: '7:00 PM',
    recommendedTime: '19:00',
    category: 'water',
    amountMl: 500
  },
  {
    id: 'water-8pm',
    name: 'Water Intake 6',
    portion: '0.25 Liter (250ml)',
    timeWindow: '8:00 PM',
    recommendedTime: '20:00',
    category: 'water',
    amountMl: 250
  }
];

export const DEFAULT_MEALS = DAILY_MEALS_SCHEDULE;
export const DEFAULT_WATER_SCHEDULE = DAILY_WATER_SCHEDULE;
export const TOTAL_DAILY_WATER_ML = 2250; // 3 x 0.5L + 3 x 0.25L = 2.25L
