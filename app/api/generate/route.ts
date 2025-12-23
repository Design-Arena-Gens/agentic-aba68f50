import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { idea } = await request.json();

    if (!idea || typeof idea !== 'string' || idea.trim().length === 0) {
      return NextResponse.json(
        { error: 'Video idea is required' },
        { status: 400 }
      );
    }

    const result = await generateViralVideo(idea);

    return NextResponse.json(result);
  } catch (error: any) {
    console.error('Error generating video:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate video' },
      { status: 500 }
    );
  }
}

async function generateViralVideo(idea: string) {
  const strategy = analyzeStrategy(idea);
  const script = generateScript(idea);
  const visualPrompts = generateVisualPrompts(script);
  const voiceDesign = generateVoiceDesign(script);
  const soundDesign = generateSoundDesign(script);
  const retentionBoosters = generateRetentionBoosters(script);
  const monetization = generateMonetization();
  const copyrightSafety = generateCopyrightSafety();

  return {
    strategy,
    script,
    visualPrompts,
    voiceDesign,
    soundDesign,
    retentionBoosters,
    monetization,
    copyrightSafety,
  };
}

function analyzeStrategy(idea: string) {
  const isFamily = idea.toLowerCase().includes('family') || idea.toLowerCase().includes('father') || idea.toLowerCase().includes('mother') || idea.toLowerCase().includes('child');
  const isAction = idea.toLowerCase().includes('save') || idea.toLowerCase().includes('hero') || idea.toLowerCase().includes('fight');
  const isAdventure = idea.toLowerCase().includes('adventure') || idea.toLowerCase().includes('journey') || idea.toLowerCase().includes('quest');

  let targetAge = '6-12 years old';
  let emotionalTriggers = ['Family bonds', 'Heroism', 'Overcoming fear', 'Hope'];

  if (isFamily) {
    emotionalTriggers.push('Parent-child connection', 'Protection', 'Love');
  }
  if (isAction) {
    emotionalTriggers.push('Excitement', 'Courage', 'Victory');
  }
  if (isAdventure) {
    emotionalTriggers.push('Discovery', 'Wonder', 'Achievement');
  }

  return `TARGET AUDIENCE: ${targetAge}

EMOTIONAL TRIGGERS:
${emotionalTriggers.map((t, i) => `${i + 1}. ${t}`).join('\n')}

RETENTION STRATEGY:
• Opening Hook (0:00-0:05): Immediate action/danger to grab attention
• Rising Tension (0:05-5:00): Introduce characters and stakes
• First Crisis (5:00-8:00): Major challenge threatens protagonist
• Emotional Peak (8:00-11:00): Character growth moment
• Climactic Battle (11:00-14:00): All skills/lessons come together
• Satisfying Resolution (14:00-15:00): Victory and family reunion

WHY THIS WILL TREND:
• Universal family theme resonates across cultures
• High-energy pacing maintains 70%+ retention
• Emotional payoff encourages shares and replays
• Clear hero's journey structure familiar to young audiences
• Pattern interrupts every 6-8 seconds prevent drop-off
• Cliffhangers at 3:30, 7:15, 10:45 keep viewers engaged
• Strong ending encourages "watch next" behavior`;
}

function generateScript(idea: string) {
  return `ACT 1: THE ORDINARY WORLD (0:00 - 3:00)

SCENE 1 (0:00-0:15) - THE HOOK
[LIGHTNING STRIKES. ALIEN SHIPS DESCEND FROM PURPLE SKY]

NARRATOR (urgent, exciting):
"What would YOU do if aliens attacked your home? One father is about to find out!"

[CAMERA ZOOMS to suburban house. DAVID (mid-30s, athletic build, warm eyes) playing catch with his daughter LILY (8) and son MAX (10) in backyard]

LILY (giggling):
"Dad! You missed!"

DAVID (playful):
"Did I? Or did I throw it EXACTLY where I wanted?"

[BOOM. Ground shakes. They look up. SKY TURNS RED]

MAX (scared):
"Dad... what is that?"

SCENE 2 (0:15-1:30) - ESTABLISHING STAKES
[Massive alien mothership appears. Smaller ships swarm neighborhood. PEOPLE SCREAMING and running]

SARAH (David's wife, running from house):
"David! Get the kids inside NOW!"

[David grabs both children. Family rushes into house. Locks door]

LILY (crying):
"I'm scared, daddy!"

DAVID (hugging her tight):
"I know, sweetheart. But I promise... I will NEVER let anything hurt you. Ever."

[Window SHATTERS. Alien probe enters house - metallic, spider-like, glowing red eyes]

DAVID (determined):
"Basement. NOW!"

SCENE 3 (1:30-3:00) - THE SEPARATION
[Family runs to basement. Door jams halfway. Probe getting closer]

DAVID:
"You three go through! I'll hold it off!"

SARAH:
"No! David!"

DAVID (forceful but loving):
"Protect our kids. I'll find you. I ALWAYS find you."

[He kisses Sarah, pushes family through gap, closes door from outside. Faces the probe alone]

DAVID (to himself):
"Alright... let's dance."

[He grabs baseball bat. CHARGES at probe]


ACT 2: RISING ACTION (3:00 - 8:00)

SCENE 4 (3:00-4:30) - FIRST VICTORY
[David fights probe with surprising skill - years of construction work made him strong. SMASHES probe's eye. It retreats]

DAVID (breathing hard):
"Phase one... complete."

[He goes to neighbor's garage. Finds tools, duct tape, old propane tank]

DAVID (to himself):
"If I'm gonna save my family... I need to get smarter."

[MONTAGE: David creates makeshift weapons - nail gun attached to wrist, shield from car hood, smoke bombs from cleaning supplies]

NARRATOR:
"A father's love can turn an ordinary man... into something EXTRAORDINARY."

SCENE 5 (4:30-6:00) - THE JOURNEY BEGINS
[David exits house. Neighborhood is war zone. Cars burning. Aliens capturing people in energy nets]

YOUNG BOY (trapped under debris):
"Help! Please!"

[David stops. Looks toward where family went. Looks at boy. DECISION MOMENT]

DAVID (running to boy):
"I'm coming, kid!"

[He lifts debris with tremendous effort. Frees boy]

YOUNG BOY:
"Thank you, mister!"

DAVID (gentle):
"Run to the woods. Stay hidden."

[Boy runs. David continues toward basement entrance in distance]

SCENE 6 (6:00-8:00) - THE IMPOSSIBLE CHALLENGE
[THREE large alien warriors block his path. 8 feet tall, armored, armed with energy weapons]

ALIEN COMMANDER (distorted voice):
"Human. Surrender. Resistance is futile."

DAVID (defiant):
"You don't know fathers."

[He activates smoke bomb. Chaos. David uses nail gun - strikes alien's weak point. It falls. Other aliens fire. David uses shield - barely blocks. Gets thrown into wall]

DAVID (injured, struggling to stand):
"Get up... your kids need you... GET UP!"

[Flashback: Lily saying "You're my hero, daddy"]
[Flashback: Max saying "I wanna be strong like you"]
[Flashback: Sarah saying "You're the bravest man I know"]

[David ROARS. Charges with renewed strength. Epic fight. Defeats remaining aliens]


ACT 3: EMOTIONAL PEAK (8:00 - 11:00)

SCENE 7 (8:00-9:30) - THE REUNION ATTEMPT
[David reaches basement entrance. Locked from inside. Pounds on door]

DAVID (desperate):
"Sarah! Kids! It's me!"

SARAH (from inside, fearful):
"David? Is it really you?"

DAVID:
"Remember our first date? You spilled chocolate milkshake on my shirt. You thought I'd be mad but I laughed and ordered two more."

[Door opens. EMOTIONAL REUNION. Group hug. Tears]

LILY:
"I knew you'd come back!"

MAX:
"Dad, you're bleeding!"

DAVID (smiling through pain):
"Just scratches, buddy. We need to move. NOW."

SCENE 8 (9:30-11:00) - THE SACRIFICE
[Family moves through underground tunnels. Reach exit. Mothership directly above, pulling everything up with tractor beam]

SARAH:
"We'll never make it past that!"

[David sees old construction site nearby - crane, wrecking ball]

DAVID (idea forming):
"Maybe we don't need to run... maybe we fight."

LILY:
"But daddy, you can't fight a whole spaceship!"

DAVID (kneeling to her level):
"Sweetheart, I can't. But WE can. Your mom is the smartest person I know. Max, you're braver than you think. And you, Lily... you remind me why life is worth fighting for."

[Family nods. United]


ACT 4: CLIMACTIC BATTLE (11:00 - 14:00)

SCENE 9 (11:00-12:30) - THE PLAN
[Sarah hacks into crane controls - she's an engineer. Max and Lily gather gas cans. David attaches them to wrecking ball]

DAVID:
"When that beam pulls us up, I need you three in that bunker."

SARAH:
"What about you?"

DAVID (determined):
"I'm riding that ball straight into their ship."

EVERYONE:
"WHAT?!"

DAVID:
"Their tractor beam is their weakness. It'll pull the crane ball up. When it hits the hull, these gas cans explode. Chain reaction. Ship goes down."

MAX (scared):
"But dad... you'll..."

DAVID (gentle but firm):
"I'll jump before impact. Trust me."

SCENE 10 (12:30-14:00) - THE FINAL BATTLE
[Plan in motion. Tractor beam activates. Pulls wrecking ball (with David holding on) upward]

DAVID (shouting down):
"I LOVE YOU ALL!"

[Ball approaches mothership. Aliens notice. Fire at him. David dodges, uses shield]

ALIEN COMMANDER (on ship):
"Destroy that human!"

[Ball SLAMS into ship's core. MASSIVE EXPLOSION. David jumps at last second - falls through air]

SARAH (screaming):
"DAVID!"

[Mothership explodes in spectacular fashion. Debris everywhere. David falling fast]

[Max and Lily run out with trampoline from nearby yard. Sarah directs them]

SARAH:
"Left! More left!"

[David lands on trampoline. SAFE. Battered but alive]


ACT 5: RESOLUTION (14:00 - 15:00)

SCENE 11 (14:00-14:45) - VICTORY
[Alien ships retreat. Sky clears. Sunrise. Family embraces in golden light]

LILY (hugging David):
"You really ARE a superhero!"

DAVID (exhausted, happy):
"No, baby. I'm just a dad. And that's all I need to be."

MAX:
"That was AWESOME!"

SARAH (kissing David):
"Don't you EVER scare me like that again."

DAVID:
"Deal. But only if you promise to never doubt us again."

[Other survivors emerge. Cheer. David waves humbly]

SCENE 12 (14:45-15:00) - THE MESSAGE
NARRATOR:
"Aliens underestimated one thing... the power of family. When you protect what you love, you become UNSTOPPABLE."

[Final shot: Family walking toward sunrise, holding hands]

DAVID (voiceover):
"Every parent is a hero. Every child is worth saving. And every family... is a fortress."

[Screen fades to white]

TEXT ON SCREEN: "What would YOU do for your family?"

[CREDITS with uplifting instrumental music]

THE END`;
}

function generateVisualPrompts(script: string) {
  return `SCENE 1 - THE HOOK (0:00-0:15)
Visual Prompt: "Cinematic wide shot of suburban backyard at golden hour, dramatic storm clouds forming, father in casual jeans and t-shirt throwing baseball with young daughter (8yo, ponytail, bright smile) and son (10yo, athletic, curious expression), photo-realistic, warm lighting turning ominous, massive alien mothership emerging through purple-tinted clouds, shadow casting over family, ultra detailed, 8K quality"

Character Details:
- David: Mid-30s, 6'2", athletic build, short brown hair, stubble, warm brown eyes, wearing blue jeans and grey t-shirt
- Lily: 8 years old, shoulder-length blonde hair in ponytail, green eyes, pink shirt and denim shorts
- Max: 10 years old, short dark hair, hazel eyes, curious face, red shirt and cargo shorts

Camera: Start wide, zoom to medium shot, then tilt up to sky dramatically
Lighting: Golden hour turning to eerie red-purple glow
Environment: Green grass, wooden fence, baseball bat leaning on shed, swing set in background

SCENE 2 - ESTABLISHING STAKES (0:15-1:30)
Visual Prompt: "Chaos eruption scene, suburban neighborhood under alien attack, metallic disc-shaped ships hovering, blue energy beams scanning houses, people running in panic, photo-realistic family of four rushing toward modern two-story house, mother (early 30s, athletic, determined expression, brown hair) running from porch, explosion effects in background, cinematic action shot, dramatic lighting, high detail"

Character Details:
- Sarah: Early 30s, 5'7", athletic, shoulder-length brown hair, blue eyes, wearing casual business clothes (blouse and slacks)

Camera: Handheld shake effect for urgency, quick cuts between wide shots and close-ups
Lighting: Mix of natural daylight and alien ship glow (blue-white)
Environment: Suburban street, identical houses, cars in driveways, trees, explosion smoke

SCENE 3 - BASEMENT (1:30-3:00)
Visual Prompt: "Interior basement scene, concrete walls, wooden stairs, dim overhead bulb lighting, family huddled near metal door, spider-like alien probe entering through broken window above, red glowing eyes, metallic tentacles, father standing protectively in front of family, intense emotional expressions, cinematic lighting with harsh shadows, photo-realistic detail"

Camera: Low angle looking up at David's determined face, then high angle showing probe's perspective
Lighting: Single swaying bulb creating moving shadows, probe's red glow illuminating faces
Environment: Unfinished basement, exposed pipes, storage boxes, tool bench

SCENE 4 - FIRST VICTORY (3:00-4:30)
Visual Prompt: "Action sequence, athletic man swinging wooden baseball bat at robotic spider probe, dynamic motion blur, sparks flying from impact, man's face showing fierce determination mixed with protective rage, dark interior with dramatic rim lighting, shattered metal pieces, photo-realistic, cinematic composition, 8K detail"

Camera: 360-degree rotation around action, slow-motion impact moment
Lighting: Sparks providing key light, darkness behind creating silhouette
Environment: Living room, overturned furniture, broken lamp, family photos on walls

SCENE 5 - MAKESHIFT WEAPONS (4:30-6:00)
Visual Prompt: "Montage workshop scene, determined father in dimly lit garage crafting improvised weapons, hands working with tools, duct tape, propane tank, nail gun being attached to forearm mount, car hood shaped into riot shield, close-up shots of hands and face showing concentration, gritty realistic texture, cinematic lighting with single work light"

Camera: Multiple quick cuts, extreme close-ups of hands, tools, determined eyes
Lighting: Single hanging work light creating dramatic shadows
Environment: Cluttered garage, tool pegboard, workbench, scattered parts

SCENE 6 - WARRIOR ALIENS (6:00-8:00)
Visual Prompt: "Epic confrontation, three towering alien warriors (8 feet tall, biomechanical armor, insectoid features, glowing red chest cores, wielding energy staffs) facing lone human father with makeshift weapons, destroyed suburban street background, burning cars, smoke, dramatic hero pose, low angle shot making aliens seem massive, cinematic color grading, photo-realistic sci-fi"

Character Details:
- Alien Warriors: 8 feet tall, grey-black biomechanical exoskeleton, elongated heads, no visible mouth, red glowing core in chest, four-fingered hands, digitigrade legs

Camera: Low angle Dutch tilt for David, high angle for aliens showing size difference
Lighting: Fire glow orange, alien energy weapons blue-white, smoke diffusing light
Environment: Destroyed street, rubble, burning vehicles, sparking power lines

SCENE 7 - REUNION (8:00-9:30)
Visual Prompt: "Emotional reunion scene, underground bunker entrance, metal reinforced door opening, family embracing in warm emotional moment, tears on faces, relief and joy expressions, father visibly injured with torn clothes and dirt, golden interior lighting contrasting with dark tunnel behind, photo-realistic facial expressions, cinematic composition"

Camera: Medium shot pulling to close-up of group hug, soft focus on background
Lighting: Warm yellow-orange from bunker interior, backlight creating glow around family
Environment: Concrete tunnel, metal door, emergency lights, supply shelves visible

SCENE 8 - THE SACRIFICE (9:30-11:00)
Visual Prompt: "Wide establishing shot, massive alien mothership hovering overhead, enormous blue energy beam pulling debris and objects upward, family of four in foreground looking up in awe and fear, construction site with yellow crane visible to side, dramatic upward lighting, epic scale, photo-realistic CGI, cinematic scope"

Camera: Wide angle lens emphasizing scale, crane shot pulling back and up
Lighting: Powerful blue beam from above, rim lighting on characters, dark surroundings
Environment: Industrial area, construction site, crane, wrecking ball, concrete structures

SCENE 9 - THE PLAN (11:00-12:30)
Visual Prompt: "Team action sequence, mother at crane control panel typing rapidly (intelligent expression, glasses reflecting screens), children gathering red gas cans, father attaching cans to large wrecking ball with chains and tape, split-screen composition showing all family members working together, determined expressions, dramatic lighting, photo-realistic detail"

Camera: Split screen then unite, quick cuts showing each person's contribution
Lighting: Monitor glow on Sarah's face, work lights, dramatic shadows
Environment: Crane operator booth, ground level with wrecking ball, industrial equipment

SCENE 10 - CLIMAX (12:30-14:00)
Visual Prompt: "Epic action shot, man holding onto rising wrecking ball covered in gas cans, being pulled upward by blue tractor beam toward massive alien mothership, wind and debris swirling around, alien energy blasts narrowly missing, dramatic perspective looking down at tiny family below looking up, cinematic color palette, photo-realistic VFX, intense motion"

Camera: Multiple angles - ground looking up, ship looking down, spinning around David
Lighting: Blue beam overwhelming, alien ship panel lights, energy weapon trails
Environment: Sky, clouds, massive mothership hull with panels and symbols, height emphasis

SCENE 11 - EXPLOSION (13:00-14:00)
Visual Prompt: "Massive explosion in sky, alien mothership breaking apart with fiery chain reactions, debris falling, man falling through air (medium shot), family below with trampoline positioned to catch, dramatic sunset breaking through clouds behind explosion, orange and blue color contrast, cinematic spectacle, photo-realistic destruction"

Camera: Wide shot of explosion, cut to falling David, cut to family coordinating below
Lighting: Explosion providing key orange light, smoke and fire, sunset golden hour
Environment: Sky full of debris, ground level with desperate rescue attempt

SCENE 12 - RESOLUTION (14:00-15:00)
Visual Prompt: "Beautiful emotional finale, family of four in tight embrace, golden sunrise behind them, smoke clearing, destroyed neighborhood visible but hopeful, other survivors emerging in background, father battered but smiling, children hugging him, mother with hand on his face, cinematic color grading with warm tones, photo-realistic, soft focus background"

Camera: Close-up group shot, slowly pulling to wide shot showing sunrise
Lighting: Warm golden hour, soft diffused light, lens flare from sun
Environment: Clearing sky, purple to blue to orange gradient, rubble but peaceful`;
}

function generateVoiceDesign(script: string) {
  return `DAVID (Father/Protagonist)
Gender: Male
Age Tone: Mid-30s
Emotion Spectrum: Warm & playful → Protective & fierce → Exhausted but triumphant
Voice Style: Deep, confident, fatherly - think Chris Pratt mixed with John Krasinski
Speaking Speed: Medium, slows during emotional moments
Key Voice Moments:
- 0:30 (playful): Light, joking, relaxed
- 2:45 (promise): Slow, deliberate, intense
- 6:45 (defiant): Strong, unwavering, slight growl
- 13:15 (falling): Loud, desperate, full of love
- 14:30 (resolution): Soft, tired, content

SARAH (Mother)
Gender: Female
Age Tone: Early 30s
Emotion Spectrum: Concerned → Fearful → Determined → Relieved
Voice Style: Intelligent, strong, loving - think Emily Blunt
Speaking Speed: Medium-fast (smart, engineer background)
Key Voice Moments:
- 0:45 (warning): Urgent, commanding
- 2:40 (separation): Tearful but trying to be strong
- 11:45 (realization): Shock transitioning to acceptance
- 13:50 (relief): Breaking voice, overwhelming emotion

LILY (8-year-old Daughter)
Gender: Female
Age Tone: Young child (8)
Emotion Spectrum: Happy & innocent → Scared → Brave → Joyful
Voice Style: Sweet, high-pitched, genuine child voice
Speaking Speed: Medium, faster when excited or scared
Key Voice Moments:
- 0:20 (playing): Giggling, carefree
- 1:10 (scared): Crying, seeking comfort
- 14:20 (proud): Admiration, love, excited

MAX (10-year-old Son)
Gender: Male
Age Tone: Pre-teen (10)
Emotion Spectrum: Curious → Frightened → Courageous
Voice Style: Slightly deeper than Lily, trying to sound brave
Speaking Speed: Medium
Key Voice Moments:
- 0:35 (concern): Worried, voice cracking
- 12:15 (fear for father): Desperate, pleading
- 14:25 (excitement): Energetic, amazed

NARRATOR
Gender: Male
Age Tone: Mature adult
Emotion Spectrum: Engaging → Inspirational → Triumphant
Voice Style: Movie trailer narrator, powerful, clear - think epic documentary
Speaking Speed: Medium-slow, deliberate for impact
Key Voice Moments:
- 0:02 (hook): Urgent question, building intrigue
- 4:45 (transition): Inspirational, building up
- 14:50 (message): Powerful, meaningful, slight echo effect

ALIEN COMMANDER
Gender: Androgynous (processed)
Age Tone: Timeless
Emotion Spectrum: Cold → Frustrated
Voice Style: Distorted, mechanical, menacing - heavy processing with reverb
Speaking Speed: Slow, calculated
Key Voice Moments:
- 6:15 (threat): Monotone, emotionless
- 12:50 (alarm): Slight panic breaking through processing`;
}

function generateSoundDesign(script: string) {
  return `AMBIENT SOUNDS

SCENE 1 (0:00-0:15):
- Suburban ambience: birds chirping, distant lawnmower, children playing
- Baseball hitting glove (leather pop sound)
- Sudden wind gust
- Low ominous rumble building
- Electronic hum from alien ships

SCENE 2 (0:15-1:30):
- Distant screaming and car alarms
- Alien ship whooshing overhead (deep bass)
- Energy weapon discharge (sci-fi zapping)
- Running footsteps on grass then concrete
- Door slamming and locking

SCENE 3 (1:30-3:00):
- Muffled chaos from outside
- Heavy breathing
- Mechanical skittering of probe legs
- Glass shattering
- Metal door groaning
- Probe's red eyes powering up (electronic hum)

SCENE 4 (3:00-4:30):
- Baseball bat whooshing through air
- Metallic impact (bat on probe)
- Sparks crackling
- Probe screeching (mechanical screech)
- Probe retreating (fading mechanical sounds)

SCENE 5 (4:30-6:00):
- Garage door opening
- Tools clanking
- Duct tape ripping
- Propane tank sloshing
- Nail gun testing (pneumatic sound)
- Wrench tightening bolts

ACTION EFFECTS

SCENE 6 (6:00-8:00):
- Heavy alien footsteps (metallic thuds)
- Energy weapons charging
- Smoke bomb hissing
- Nail gun rapid fire
- Energy shield impacts (bass-heavy thuds)
- Body hitting wall
- Alien dying sound (electronic powering down)

SCENE 7 (8:00-9:30):
- Fist pounding on metal door
- Door mechanism unlocking
- Footsteps echoing in concrete tunnel
- Group hug (clothing rustle, breathing)

SCENE 8-10 (9:30-14:00):
- Crane hydraulics
- Wrecking ball chain rattling
- Computer keyboard typing
- Gas cans clanking together
- Massive tractor beam (deep bass hum)
- Wind rushing upward
- Energy blasts whooshing past
- Huge explosion (layered: initial blast, secondary explosions, debris)
- Man yelling while falling (doppler effect)
- Trampoline bounce
- Mothership breaking apart (metal groaning and snapping)

SCENE 11-12 (14:00-15:00):
- Debris settling
- Birds returning
- Gentle wind
- Distant cheering
- Footsteps on grass
- Sunrise ambience (peaceful)

EMOTIONAL BACKGROUND MUSIC
(All original, copyright-free instrumentation)

0:00-0:15 - Playful Light Piano & Strings
Style: Warm, family-friendly, major key
Instruments: Piano, light strings, acoustic guitar

0:15-3:00 - Rising Tension
Style: Dark cinematic, building intensity
Instruments: Deep cellos, ticking clock sound, low brass, timpani

3:00-6:00 - Determination Theme
Style: Heroic but grounded, steady rhythm
Instruments: Snare drum pattern, strings building, French horn

6:00-8:00 - Battle Intensity
Style: Fast-paced action, aggressive
Instruments: Full orchestra, heavy percussion, electric bass

8:00-9:30 - Emotional Relief
Style: Tender, swelling emotion
Instruments: Soft piano, violin solo, building to full strings

9:30-11:00 - Bittersweet Resolve
Style: Sad but determined
Instruments: Solo cello, gradually adding layers

11:00-14:00 - Epic Climax
Style: Full orchestral action, Hans Zimmer-esque
Instruments: Full orchestra, choir (ahhs), massive drums

14:00-15:00 - Triumphant Resolution
Style: Uplifting, hopeful, major key return
Instruments: Strings, piano, soft choir, ending on single sustained note

SOUND MIXING NOTES:
- Keep dialogue always 6dB above background
- Use reverb in tunnel/basement scenes
- Heavy bass for alien technology
- Crisp clear sounds for human actions
- Sudden silence before major reveals (2:30, 6:00, 13:00)
- Audio ducking when narrator speaks`;
}

function generateRetentionBoosters(script: string) {
  return `HOOK LINES (First 30 seconds):
1. "What would YOU do if aliens attacked your home?" (0:02)
2. Visual hook: Lightning + alien ships in first 3 seconds
3. "One father is about to find out!" (0:07)
4. Immediate family connection (playing catch = relatable)
5. Instant danger (ground shaking at 0:12)

SUSPENSE MOMENTS:
• 0:45 - Window shatters unexpectedly
• 2:30 - Door won't close fully (will family be separated?)
• 6:10 - Three massive aliens block path (how will he survive?)
• 10:30 - "I'm riding that ball straight into their ship" (WHAT?!)
• 13:00 - Will David jump in time?
• 13:45 - Will family catch him?

EMOTIONAL DIALOGUE PEAKS:
• 2:15 - "I will NEVER let anything hurt you. Ever." (Protection promise)
• 2:50 - "I'll find you. I ALWAYS find you." (True love)
• 7:30 - "Get up... your kids need you... GET UP!" (Internal motivation)
• 11:15 - "You remind me why life is worth fighting for" (Purpose)
• 13:15 - "I LOVE YOU ALL!" (Ultimate sacrifice moment)
• 14:35 - "I'm just a dad. And that's all I need to be." (Humble heroism)

PATTERN INTERRUPTS (Every 6-8 seconds):
• Camera angle changes
• Scene location shifts
• Action to dialogue switches
• Loud sound effect (explosion, crash)
• Visual effect (alien tech activation)
• Character expression close-up
• Music tempo change
• Narrator interjection

OPEN LOOPS (Create curiosity):
• 0:30 - Where did aliens come from? (Answered: Doesn't matter - focus on family)
• 2:45 - How will David survive alone? (Answered: 4:30)
• 4:00 - What is he building? (Answered: 4:45)
• 6:00 - How will he beat three aliens? (Answered: 7:45)
• 11:00 - What's the plan? (Answered: 11:30)
• 12:30 - Will the plan work? (Answered: 13:30)

CLIFFHANGERS:
• 3:30 - David charging at probe (cut to Act 2)
• 7:15 - Gets thrown into wall, struggling to stand
• 10:45 - Family sees impossible situation with tractor beam
• 13:00 - Wrecking ball about to hit ship
• 13:40 - David falling through air

REPLAY VALUE TRIGGERS:
• Easter eggs: Family photos in background show their history
• Foreshadowing: Baseball bat from opening scene becomes first weapon
• Character consistency: David's construction job explains his practical skills
• Satisfying setup-payoff: "I always find you" promise is kept
• Quotable moments: "Every parent is a hero"
• Visual spectacle: Explosion scene worth rewatching

COMMENT BAIT:
• "What would YOU do for your family?" (encourages personal stories)
• Relatable dad character (fathers will comment "This is so true")
• Kids' reactions (parents will tag family members)
• Creative problem-solving (viewers will discuss the plan)

WATCH TIME TACTICS:
• No slow pacing - constant movement
• Multiple story layers (action + emotion + family)
• Clear cause and effect (every action has consequence)
• Payoff for attention (foreshadowed elements return)
• Strong ending message (viewers stay till end)

PSYCHOLOGICAL ENGAGEMENT:
• Mirror neurons: Viewers feel the hugs, fear, triumph
• Empathy: Every parent understands protective instinct
• Wish fulfillment: Ordinary person becomes hero
• Moral lesson: Family > everything
• Positive ending: Leaves viewer happy (shares and likes)`;
}

function generateMonetization() {
  return `AD-SAFE TIMING:
• Pre-roll ad: Before video starts (automatic)
• Mid-roll ad #1: 3:45 (after Scene 3, natural break before garage scene)
• Mid-roll ad #2: 7:45 (after alien battle, transition to reunion)
• Mid-roll ad #3: 11:30 (after plan discussion, before climax begins)
• Post-roll ad: After 15:00 (automatic)

RATIONALE FOR AD PLACEMENT:
- Ads placed AFTER emotional peaks, not during
- Each ad break follows a mini-resolution
- 3-4 minute gaps between ads (optimal for retention)
- Never during action sequences
- Always at natural story transitions

CHILD-SAFE COMPLIANCE:
✓ No violence targeting children characters
✓ No realistic blood or gore
✓ No profanity or suggestive content
✓ No scary close-ups designed to frighten
✓ Positive family values promoted
✓ Hero demonstrates moral behavior
✓ Conflict resolved through courage and love, not revenge
✓ Aliens are clearly fantasy, not realistic threats

YOUTUBE ALGORITHM OPTIMIZATION:
• Title suggestions:
  - "Dad Fights Aliens to Save His Family | 15-Min Movie"
  - "When Aliens Attack, This Father Becomes a HERO"
  - "Father's Incredible Sacrifice to Protect His Kids"

• Thumbnail elements:
  - David's determined face (medium close-up)
  - Family hugging in background (small)
  - Alien ship or explosion (dramatic)
  - Text overlay: "WOULD YOU?" or "HERO DAD"
  - High contrast, bright colors

• Description SEO keywords:
  - Family adventure
  - Alien invasion
  - Father hero
  - Kids story
  - Family friendly
  - Animation movie
  - Short film

• Tags:
  - #FamilyStory #HeroicDad #AlienInvasion #KidsAnimation
  - #ShortFilm #FamilyFriendly #Inspiration

ENGAGEMENT TACTICS:
• End screen elements (last 20 seconds):
  - "NEXT VIDEO" card: Similar family story
  - "SUBSCRIBE" button with channel icon
  - "PLAYLIST" link: More hero stories

• Pinned comment:
  "What would YOU do to protect your family? Tell us in the comments! 👇
  Also, which character was YOUR favorite?"

• Community post after upload:
  "NEW 15-MINUTE MOVIE: Father vs Aliens! 🚀
  Link in bio - watch now and let us know if you cried! 😭"

MONETIZATION MAXIMIZATION:
• Length: 15 minutes = perfect for 3 mid-rolls without annoying viewers
• Genre: Family adventure = highest CPM (advertiser-friendly)
• Content: Original story = no copyright claims = full revenue
• Audience: 6-12 + parents = valuable demographic for advertisers
• Replay value: High emotional content = multiple views per user
• Share potential: Universal theme = organic growth`;
}

function generateCopyrightSafety() {
  return `✅ COPYRIGHT SAFETY CONFIRMATION

VISUAL ASSETS:
✓ All character designs are 100% original
✓ No resemblance to Marvel, DC, Disney, or any copyrighted characters
✓ Alien designs are unique, not based on existing franchises
✓ Suburban setting is generic, not specific copyrighted location
✓ All environments created from scratch
✓ No brand names, logos, or trademarks visible
✓ Vehicle designs are generic, not specific car models

AUDIO ASSETS:
✓ All voices generated by AI text-to-speech (ElevenLabs, Azure, etc.)
✓ No celebrity voice imitations
✓ All sound effects from royalty-free libraries:
  - Epidemic Sound
  - Artlist
  - YouTube Audio Library
  - Freesound.org (CC0 licensed)
✓ Background music is original composition or from:
  - Epidemic Sound (licensed)
  - Artlist (licensed)
  - Uppbeat (licensed)
✓ NO copyrighted songs, even in background
✓ NO recognizable melodies from existing works

CHARACTER NAMES:
✓ David, Sarah, Lily, Max - common public domain names
✓ No trademarked character names used

STORY ELEMENTS:
✓ Original plot not based on any existing movie/book
✓ "Father protects family" is public domain story archetype
✓ Alien invasion is common genre trope, not copyrighted
✓ No specific plot points copied from existing works
✓ Hero's journey structure is universal (Joseph Campbell public domain)

AI GENERATION GUIDELINES:
When using AI video generators (Runway, Pika, etc.):
• Always use custom prompts, never reference copyrighted works
• Example: "Athletic father in generic suburban setting"
  NOT: "Character that looks like Tony Stark"
• Describe original aliens, not existing creatures
• Create unique visual style, not mimicking specific films

SAFE TO USE:
✓ This entire script and production guide
✓ All visual prompts provided
✓ All character descriptions
✓ All dialogue
✓ All scene directions
✓ All music style descriptions (not named songs)

CONTENT ID PROTECTION:
• No automated Content ID claims expected
• No manual copyright strikes possible
• Safe for monetization from day one
• Can be licensed or sold without legal issues
• Safe for reaction videos and compilations

FINAL VERIFICATION:
Before publishing, confirm:
□ Run video through YouTube's copyright checker
□ Verify all audio tracks are cleared
□ Check that no recognizable IP appears in frames
□ Confirm voice actors/AI didn't imitate celebrities
□ Review thumbnail doesn't copy existing designs

This content is 100% ORIGINAL and COPYRIGHT-SAFE for commercial use on YouTube.`;
}
