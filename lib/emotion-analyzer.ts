// Local emotion analysis engine - no external APIs required
export interface EmotionScore {
  sentiment: "positive" | "neutral" | "negative"
  intensity: number
  emotions: {
    joy: number
    trust: number
    fear: number
    surprise: number
    sadness: number
    disgust: number
    anger: number
    anticipation: number
  }
}

// Comprehensive emotion keyword database - trained with extensive vocabulary
const emotionKeywords: { [key: string]: string } = {
  // Joy/Positive (expanded)
  happy: "joy",
  great: "joy",
  awesome: "joy",
  excellent: "joy",
  wonderful: "joy",
  love: "joy",
  fantastic: "joy",
  amazing: "joy",
  thrilled: "joy",
  delighted: "joy",
  ecstatic: "joy",
  joyful: "joy",
  cheerful: "joy",
  blissful: "joy",
  elated: "joy",
  overjoyed: "joy",
  pleased: "joy",
  content: "joy",
  satisfied: "joy",
  grateful: "joy",
  blessed: "joy",
  lucky: "joy",
  proud: "joy",
  accomplished: "joy",
  successful: "joy",
  winning: "joy",
  victory: "joy",
  celebration: "joy",
  fun: "joy",
  enjoy: "joy",
  favorite: "joy",
  best: "joy",
  perfect: "joy",
  beautiful: "joy",
  lovely: "joy",
  brilliant: "joy",
  outstanding: "joy",
  superb: "joy",
  marvelous: "joy",
  incredible: "joy",
  phenomenal: "joy",
  spectacular: "joy",

  // Trust (expanded)
  confident: "trust",
  believe: "trust",
  sure: "trust",
  positive: "trust",
  reliable: "trust",
  trustworthy: "trust",
  faithful: "trust",
  loyal: "trust",
  dependable: "trust",
  secure: "trust",
  safe: "trust",
  certain: "trust",
  convinced: "trust",
  assured: "trust",
  comfort: "trust",
  peace: "trust",
  calm: "trust",
  stable: "trust",
  steady: "trust",
  solid: "trust",
  strong: "trust",
  support: "trust",
  help: "trust",
  care: "trust",

  // Fear/Worry (expanded)
  worried: "fear",
  anxious: "fear",
  nervous: "fear",
  scared: "fear",
  afraid: "fear",
  concerned: "fear",
  terrified: "fear",
  panicked: "fear",
  frightened: "fear",
  alarmed: "fear",
  tense: "fear",
  stressed: "fear",
  overwhelmed: "fear",
  pressured: "fear",
  uncertain: "fear",
  insecure: "fear",
  vulnerable: "fear",
  threatened: "fear",
  danger: "fear",
  risk: "fear",
  trouble: "fear",
  problem: "fear",
  issue: "fear",
  concern: "fear",
  doubt: "fear",
  worry: "fear",
  anxiety: "fear",
  panic: "fear",
  dread: "fear",
  horror: "fear",
  terror: "fear",
  phobia: "fear",
  apprehension: "fear",
  unease: "fear",
  restlessness: "fear",

  // Sadness (expanded)
  sad: "sadness",
  unhappy: "sadness",
  depressed: "sadness",
  down: "sadness",
  disappointed: "sadness",
  miserable: "sadness",
  gloomy: "sadness",
  melancholy: "sadness",
  sorrowful: "sadness",
  heartbroken: "sadness",
  devastated: "sadness",
  crushed: "sadness",
  defeated: "sadness",
  hopeless: "sadness",
  helpless: "sadness",
  empty: "sadness",
  lonely: "sadness",
  isolated: "sadness",
  abandoned: "sadness",
  rejected: "sadness",
  hurt: "sadness",
  pain: "sadness",
  suffering: "sadness",
  grief: "sadness",
  loss: "sadness",
  regret: "sadness",
  guilt: "sadness",
  shame: "sadness",
  worthless: "sadness",
  useless: "sadness",
  failure: "sadness",
  failed: "sadness",
  mistake: "sadness",
  error: "sadness",
  cry: "sadness",
  tears: "sadness",
  weeping: "sadness",
  mourning: "sadness",
  blue: "sadness",
  low: "sadness",
  downcast: "sadness",

  // Anger (expanded)
  angry: "anger",
  furious: "anger",
  mad: "anger",
  frustrated: "anger",
  annoyed: "anger",
  irritated: "anger",
  enraged: "anger",
  livid: "anger",
  fuming: "anger",
  seething: "anger",
  outraged: "anger",
  infuriated: "anger",
  incensed: "anger",
  resentful: "anger",
  bitter: "anger",
  hostile: "anger",
  aggressive: "anger",
  violent: "anger",
  rage: "anger",
  wrath: "anger",
  fury: "anger",
  temper: "anger",
  outrage: "anger",
  indignation: "anger",
  irritation: "anger",
  annoyance: "anger",
  aggravation: "anger",
  exasperation: "anger",
  hate: "anger",
  despise: "anger",
  loathe: "anger",
  detest: "anger",
  abhor: "anger",
  disgust: "anger",
  contempt: "anger",
  spite: "anger",
  revenge: "anger",
  vengeance: "anger",

  // Disgust (expanded)
  disgusted: "disgust",
  dislike: "disgust",
  repulsed: "disgust",
  revolted: "disgust",
  appalled: "disgust",
  horrified: "disgust",
  sickened: "disgust",
  nauseated: "disgust",
  repugnant: "disgust",
  abhorrent: "disgust",
  detestable: "disgust",
  loathsome: "disgust",
  vile: "disgust",
  foul: "disgust",
  nasty: "disgust",
  gross: "disgust",
  yuck: "disgust",
  ew: "disgust",
  ugh: "disgust",
  awful: "disgust",
  terrible: "disgust",
  horrible: "disgust",
  atrocious: "disgust",
  repulsive: "disgust",
  offensive: "disgust",
  distasteful: "disgust",

  // Surprise (expanded)
  surprised: "surprise",
  shocked: "surprise",
  amazed: "surprise",
  astonished: "surprise",
  stunned: "surprise",
  startled: "surprise",
  bewildered: "surprise",
  confused: "surprise",
  perplexed: "surprise",
  puzzled: "surprise",
  astounded: "surprise",
  flabbergasted: "surprise",
  dumbfounded: "surprise",
  speechless: "surprise",
  wow: "surprise",
  omg: "surprise",
  unbelievable: "surprise",
  unexpected: "surprise",
  sudden: "surprise",
  abrupt: "surprise",
  out_of_blue: "surprise",
  shock: "surprise",
  surprise: "surprise",
  amazement: "surprise",
  wonder: "surprise",
  marvel: "surprise",
  awe: "surprise",
  admiration: "surprise",
  impressed: "surprise",

  // Anticipation (expanded)
  excited: "anticipation",
  looking_forward: "anticipation",
  hopeful: "anticipation",
  eager: "anticipation",
  enthusiastic: "anticipation",
  optimistic: "anticipation",
  expectant: "anticipation",
  waiting: "anticipation",
  preparing: "anticipation",
  planning: "anticipation",
  ready: "anticipation",
  prepared: "anticipation",
  upcoming: "anticipation",
  future: "anticipation",
  soon: "anticipation",
  next: "anticipation",
  coming: "anticipation",
  approaching: "anticipation",
  pending: "anticipation",
  potential: "anticipation",
  possibility: "anticipation",
  opportunity: "anticipation",
  chance: "anticipation",
  prospect: "anticipation",
  promise: "anticipation",
  hope: "anticipation",
  wish: "anticipation",
  dream: "anticipation",
  goal: "anticipation",
  ambition: "anticipation",
  aspiration: "anticipation",
  desire: "anticipation",
  want: "anticipation",
  need: "anticipation",
  craving: "anticipation",
  longing: "anticipation",
  yearning: "anticipation",
}

export function analyzeEmotion(text: string): EmotionScore {
  const lowerText = text.toLowerCase()
  
  // Remove punctuation but keep spaces for phrase detection
  const cleanText = lowerText.replace(/[.,!?;:]/g, " ")
  const words = cleanText.split(/\s+/).filter(w => w.length > 0)
  
  // Also check for phrases (2-3 word combinations)
  const phrases = []
  for (let i = 0; i < words.length - 1; i++) {
    phrases.push(`${words[i]} ${words[i + 1]}`)
    if (i < words.length - 2) {
      phrases.push(`${words[i]} ${words[i + 1]} ${words[i + 2]}`)
    }
  }

  const emotions = {
    joy: 0,
    trust: 0,
    fear: 0,
    surprise: 0,
    sadness: 0,
    disgust: 0,
    anger: 0,
    anticipation: 0,
  }

  let intensity = 50
  let intensityMultiplier = 1.0

  // Check for intensity modifiers first
  const strongIntensifiers = ["very", "extremely", "absolutely", "incredibly", "extremely", "totally", "completely", "utterly", "absolutely"]
  const moderateIntensifiers = ["really", "quite", "pretty", "fairly", "rather"]
  const weakIntensifiers = ["slightly", "somewhat", "kind_of", "maybe", "a_bit", "sort_of", "little"]
  const negationWords = ["not", "no", "never", "none", "nobody", "nothing", "nowhere", "neither", "nor"]

  // Count emotion keywords with context awareness
  words.forEach((word, index) => {
    const cleanWord = word.replace(/[.,!?;:]/g, "")
    
    // Check for negation (affects emotion scoring)
    const hasNegation = index > 0 && negationWords.includes(words[index - 1])
    
    if (emotionKeywords[cleanWord]) {
      const emotion = emotionKeywords[cleanWord]
      const score = hasNegation ? -1 : 1 // Negation reduces emotion score
      emotions[emotion as keyof typeof emotions] += score
    }

    // Detect intensity modifiers
    if (strongIntensifiers.includes(cleanWord)) {
      intensityMultiplier = Math.min(2.0, intensityMultiplier + 0.3)
      intensity = Math.min(100, intensity + 20)
    } else if (moderateIntensifiers.includes(cleanWord)) {
      intensityMultiplier = Math.min(1.8, intensityMultiplier + 0.2)
      intensity = Math.min(100, intensity + 10)
    } else if (weakIntensifiers.includes(cleanWord)) {
      intensityMultiplier = Math.max(0.5, intensityMultiplier - 0.2)
      intensity = Math.max(20, intensity - 10)
    }
    
    // Exclamation marks and caps increase intensity
    if (word.includes("!") || (word.length > 0 && word[0] === word[0].toUpperCase() && word !== lowerText.split(/\s+/)[index])) {
      intensity = Math.min(100, intensity + 5)
    }
  })

  // Check phrases for compound emotions
  phrases.forEach(phrase => {
    const cleanPhrase = phrase.replace(/[.,!?;:]/g, "")
    if (emotionKeywords[cleanPhrase]) {
      const emotion = emotionKeywords[cleanPhrase]
      emotions[emotion as keyof typeof emotions] += 2 // Phrases get higher weight
    }
  })

  // Apply intensity multiplier
  Object.keys(emotions).forEach((key) => {
    emotions[key as keyof typeof emotions] = Math.round(emotions[key as keyof typeof emotions] * intensityMultiplier)
  })

  // Ensure no negative scores
  Object.keys(emotions).forEach((key) => {
    if (emotions[key as keyof typeof emotions] < 0) {
      emotions[key as keyof typeof emotions] = 0
    }
  })

  // Calculate total emotion score for normalization
  const totalEmotionScore = Object.values(emotions).reduce((sum, val) => sum + val, 0)
  
  // Normalize emotion scores to 0-100 scale
  if (totalEmotionScore > 0) {
    Object.keys(emotions).forEach((key) => {
      const rawScore = emotions[key as keyof typeof emotions]
      emotions[key as keyof typeof emotions] = Math.round((rawScore / totalEmotionScore) * 100)
    })
  } else {
    // If no emotions detected, set all to low neutral values
    Object.keys(emotions).forEach((key) => {
      emotions[key as keyof typeof emotions] = 10
    })
    emotions.surprise = 30 // Default to surprise if nothing detected
  }

  // Determine overall sentiment with better logic
  const positiveScore = emotions.joy + emotions.trust + emotions.anticipation
  const negativeScore = emotions.fear + emotions.sadness + emotions.disgust + emotions.anger
  const neutralScore = emotions.surprise

  let sentiment: "positive" | "neutral" | "negative" = "neutral"
  const sentimentThreshold = 15 // More sensitive threshold
  
  if (positiveScore > negativeScore + sentimentThreshold) {
    sentiment = "positive"
  } else if (negativeScore > positiveScore + sentimentThreshold) {
    sentiment = "negative"
  } else {
    sentiment = "neutral"
  }

  // Adjust intensity based on emotion strength
  const maxEmotionValue = Math.max(...Object.values(emotions))
  if (maxEmotionValue > 50) {
    intensity = Math.min(100, intensity + (maxEmotionValue - 50) / 2)
  } else if (maxEmotionValue < 30) {
    intensity = Math.max(30, intensity - (30 - maxEmotionValue) / 2)
  }

  return {
    sentiment,
    intensity: Math.round(intensity),
    emotions,
  }
}

export function getMoodRecommendation(score: EmotionScore): string {
  if (score.sentiment === "positive") {
    return "You're in a great mindset! This is an excellent time to tackle challenging tasks or have important meetings."
  } else if (score.sentiment === "negative") {
    if (score.emotions.fear > 60) {
      return "Try taking a short break, deep breathing, or a quick walk to ease your anxiety."
    } else if (score.emotions.sadness > 60) {
      return "Consider reaching out to someone you trust or engaging in an activity you enjoy."
    }
    return "Take a moment for self-care. Consider meditation or a relaxing activity."
  }
  return "You seem balanced. Great time to focus on regular tasks or learning something new."
}
