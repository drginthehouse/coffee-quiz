# Coffee Personality Quiz - Requirements

## Overview
A "What's Your Coffee Personality?" quiz that recommends coffee drinks based on personality type. Users answer lifestyle questions and receive their results with percentages.

---

## Personality → Coffee Pairings (5 results)

| Personality | Coffee Drink | Tagline |
|-------------|-------------|---------|
| Bold Adventurer | Double Espresso | "You live for intensity" |
| Cozy Classic | Medium Roast Drip | "Comfort in every cup" |
| Zen Minimalist | Black Coffee, Single Origin | "Simple. Clean. Perfect." |
| Night Owl | Red Eye (coffee + espresso shot) | "Sleep is optional" |
| Artisan Snob | Pour-Over, Single Origin | "You know what you like" |

---

## Result Display
**Show all percentages** - Users see their full breakdown (e.g., "50% Bold Adventurer, 30% Cozy Classic, 20% Zen Minimalist") with all corresponding coffee recommendations.

---

## Visual Style
**Bold & Dramatic** (Style 3)
- Dark backgrounds (#0a0a0a)
- High contrast - white text on dark
- Strong, striking typography (Space Grotesk or similar)
- Minimal borders, clean lines
- Uppercase labels with letter-spacing
- Cinematic, premium feel inspired by Vittorio Storaro lighting

---

## Images
**Yes - included for each result**

Located in `/public/` folder:
- `espresso-bold.jpg` - Bold Adventurer
- `coffee-cozy.jpg` - Cozy Classic
- `coffee-minimal.jpg` - Zen Minimalist
- `coffee-night.jpg` - Night Owl
- `coffee-pourover.jpg` - Artisan Snob

Style: Dramatic, warm cinematic lighting (Storaro-inspired)

---

## Icons
**No icons** - text-only answer options for clean look

---

## Quiz Questions (6 questions)

### Q1: What's your ideal Saturday morning?
- Sunrise hike or something adventurous → Bold Adventurer
- Slow morning with a book and blanket → Cozy Classic
- Quiet meditation or yoga → Zen Minimalist
- Sleep in until noon → Night Owl
- Check out that new brunch spot everyone's talking about → Artisan Snob

### Q2: How do you approach a vacation?
- Jam-packed itinerary, see everything → Bold Adventurer
- Cozy cabin, no plans needed → Cozy Classic
- Solo retreat, disconnect completely → Zen Minimalist
- Nightlife and late dinners → Night Owl
- Research the best local spots like a local → Artisan Snob

### Q3: It's Friday night. What are you doing?
- Something spontaneous - concert, road trip, who knows → Bold Adventurer
- Movie night at home with comfort food → Cozy Classic
- Quiet evening, early to bed → Zen Minimalist
- Night's just getting started at 10pm → Night Owl
- That new speakeasy with the craft cocktails → Artisan Snob

### Q4: What's your work style?
- Thrive under pressure, love a challenge → Bold Adventurer
- Steady and reliable, no drama → Cozy Classic
- Focused deep work, no distractions → Zen Minimalist
- Most productive after everyone else leaves → Night Owl
- Quality over quantity, every detail matters → Artisan Snob

### Q5: Pick a meal:
- Street food from a food truck you've never tried → Bold Adventurer
- Mom's recipe, the one that tastes like home → Cozy Classic
- Simple grain bowl, clean ingredients → Zen Minimalist
- Late-night diner at 2am → Night Owl
- Chef's tasting menu, the full experience → Artisan Snob

### Q6: How do you recharge?
- Doing something active - sports, hiking, moving → Bold Adventurer
- Comfort zone: familiar places, familiar people → Cozy Classic
- Solitude and silence → Zen Minimalist
- Staying up late with my own thoughts → Night Owl
- Learning something new, going down rabbit holes → Artisan Snob

---

## Technical Notes
- Built with Next.js
- Each answer maps to one personality
- Tally answers at end, calculate percentages
- Show all results sorted by percentage (highest first)
- Display coffee recommendation + tagline + image for each result
