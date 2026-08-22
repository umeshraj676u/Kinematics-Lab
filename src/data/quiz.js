export const QUESTIONS = [
  {
    id: 'q1',
    prompt: 'An object goes A → B at 15 m s⁻¹ and returns B → A at 30 m s⁻¹. Average speed for the round trip is',
    options: ['22.5 m s⁻¹', '20 m s⁻¹', '0', '30 m s⁻¹'],
    correct: 1,
    explain:
      'Equal distances, unequal times. Harmonic-type average: 2 / (1/15 + 1/30) = 20 m s⁻¹. Average velocity is 0.',
  },
  {
    id: 'q2',
    prompt: 'On a v–t graph, the area between the curve and the time axis equals',
    options: ['acceleration', 'distance always', 'displacement (signed)', 'jerk'],
    correct: 2,
    explain:
      'Area under v–t is Δs. Regions below the axis contribute negatively. Distance is the sum of absolute areas.',
  },
  {
    id: 'q3',
    prompt: 'Which equation is valid only for constant acceleration on a straight line?',
    options: ['v = Δs/Δt as an average', 's = si + vt with v constant', 'v² = u² + 2aΔs', 'v is gradient of s–t'],
    correct: 2,
    explain:
      'v² = u² + 2aΔs assumes constant a. Average velocity and “gradient of s–t” are general. s = si + vt needs constant v, not merely constant a.',
  },
  {
    id: 'q4',
    prompt: 'A projectile is launched at 60° with KE = K. At the highest point the kinetic energy is',
    options: ['0', 'K/4', 'K/2', 'K'],
    correct: 1,
    explain:
      'At the top, vy = 0 and vx = u cos 60° = u/2, so speed is halved and KE becomes K/4. Horizontal motion is not stopped by gravity.',
  },
  {
    id: 'q5',
    prompt: 'An object has negative velocity and negative acceleration. It is',
    options: ['slowing down', 'speeding up toward −s', 'at rest', 'in uniform motion'],
    correct: 1,
    explain: 'Same-sign v and a means the speed |v| is increasing. Negative v means motion toward decreasing s.',
  },
  {
    id: 'q6',
    prompt: 'Maximum range on level ground (no air) occurs at launch angle',
    options: ['30°', '45°', '60°', '90°'],
    correct: 1,
    explain: 'R = u² sin(2θ)/g is maximum when sin(2θ) = 1, so 2θ = 90° and θ = 45°.',
  },
  {
    id: 'q7',
    prompt: 'With linear drag F = kv, terminal speed of a dropped mass m is',
    options: ['mgk', 'k/mg', 'mg/k', 'g/k'],
    correct: 2,
    explain: 'Net force zero: mg = kvT ⇒ vT = mg/k.',
  },
  {
    id: 'q8',
    prompt: 'A ball is thrown up at 20 m s⁻¹ and another down at 20 m s⁻¹ from the same height (g = 10). Time gap when they land is',
    options: ['0', '2.0 s', '4.0 s', 'depends on height'],
    correct: 2,
    explain:
      'The upward ball spends 2u/g = 4.0 s extra reversing (2 s up and 2 s back to the launch height) then both have the same downward speed for the remaining fall. Difference is independent of cliff height: 4.0 s.',
  },
]
