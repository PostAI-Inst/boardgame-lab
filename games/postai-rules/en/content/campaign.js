// Original interactive fiction for Post-AI Institute. All cities, events and rules are fictional.
// Deterministic content: the renderer never asks a language model to invent consequences.
export const campaign = {
  id: 'presence',
  title: 'I’m Still Here',
  subtitle: 'Life After AI · Season One',
  description: 'Chengwan, 2041. Your brother’s move is complete. So why hasn’t he come home? An extra dinner leads you into a district the city lists as vacant. Six chapters, three ways home. Each comes at a price.',
  start: 'p01',
  characters: [
    { name: 'Su He', role: 'You · Utilities field inspector', description: 'You know water, cooling and automation. You know what a meter can’t tell you, too. Tonight you just want your brother home for dinner.' },
    { name: 'Xiaoche', role: 'Your brother · Community care aide', description: 'He keeps things running for people who slip through the cracks. On paper he’s moved. In person he’s still in the old neighborhood.' },
    { name: 'Meng Wan', role: 'Your mother', description: 'With care robots taking turns, she can travel and go out without waiting for her children to come home. She treasures that freedom.' },
    { name: 'Lan', role: 'Community care robot', description: 'It knows a hundred household routines. Its permissions are narrow. Sometimes its hesitation gets in your way. Sometimes it protects someone.' },
    { name: 'Zhou Ke', role: 'Public services coordinator', description: 'He knows what a valid signature proves. He also knows someone has to pay for an extra bed.' }
  ],
  rules: [
    { id: 'r01', number: '01', title: 'Present in person', text: 'Receiving an agent does not count as a person’s arrival. Family members must confirm each separately.', issuer: 'Chengwan Relocation Center', scope: 'Household moves · Physical arrival', explanation: 'An agent, a remote body and a person can arrive separately. Combine the receipts and other services may mistake readiness for occupancy.' },
    { id: 'r02', number: '02', title: 'Materials in transit', text: 'Request a freeze on material transfers before reversing a move.', issuer: 'Housing Fabrication Co-op', scope: 'Furniture recovery and room conversion', explanation: 'Your dismantled furniture may already be part of someone else’s order. Stop new commitments first to see what can still be undone.' },
    { id: 'r03', number: '03', title: 'A familiar voice', text: 'Speaking in a relative’s voice confers no right to change their decisions.', issuer: 'Family agent agreement', scope: 'Proxy bodies and family calls', explanation: 'A familiar tone makes talking easier. Authority still depends on the specific task.' },
    { id: 'r04', number: '04', title: 'Knock even if vacant', text: 'Check vacant addresses in person. Silence alone cannot establish vacancy.', issuer: 'Utilities field manual', scope: 'Departing households', explanation: 'The register tracks services. Check it against doorbells, witnesses and independent records.' },
    { id: 'r05', number: '05', title: 'Meters can’t name names', text: 'If demand conflicts with the register, investigate before cutting supplies.', issuer: 'District systems team', scope: 'Water, heat and ventilation', explanation: 'Leaks, machinery and airflow can all skew readings. Meters offer leads, never a head count.' },
    { id: 'r06', number: '06', title: 'An unclaimed meal', text: 'Do not reclaim an unconfirmed meal before the pickup deadline.', issuer: 'Shared kitchen agreement', scope: 'Late pickups and temporary care', explanation: 'A missing receipt may mean poor reception or limited mobility. Treat silence as refusal and the slowest to answer lose out first.' },
    { id: 'r07', number: '07', title: 'Hand over before deleting', text: 'Preserve proof of ongoing care until disputed cases have been handed over.', issuer: 'Care Co-op · Old policy', scope: 'Historical links', explanation: 'This protects residents. It still needs limits on which private records survive and for how long.' },
    { id: 'r08', number: '08', title: 'Consent in small doses', text: 'Authorize each transfer separately by purpose, recipient and duration.', issuer: 'Care Co-op · New policy', scope: 'Cross-household transfers', explanation: 'Privacy and continuity both matter. A few facts can prove service without exposing an entire family history.' },
    { id: 'r09', number: '09', title: 'Unfinished work', text: 'While anyone still has a task on site, a remote receipt alone cannot authorize unattended operation.', issuer: 'Workshop safety agreement', scope: 'Zone handover', explanation: 'Stopping one machine tells you little about the next bay. Check that work is done and people are clear in each zone.' },
    { id: 'r10', number: '10', title: 'Both are valid', text: 'Keep conflicting valid instructions separate. Neither agent involved may reconcile them alone.', issuer: 'Interdistrict protocol', scope: 'Commitments across services', explanation: 'Genuine signatures may cover different times, people and obligations. Erase the conflict and you erase the evidence needed to resolve it.' },
    { id: 'r11', number: '11', title: 'Control and responsibility', text: 'If your control request was denied, do not certify that you can take over.', issuer: 'Maintenance crew addendum', scope: 'Manual takeover', explanation: 'Responsibility requires control. Signing after the fact can’t restore lost access.' },
    { id: 'r12', number: '12', title: 'Temporary has a limit', text: 'Emergency plans must specify capacity, relief staff and what happens at expiry.', issuer: 'Public services emergency team', scope: 'Heat wave care', explanation: 'Help can start immediately. Without a successor, a temporary favor quietly becomes a permanent duty.' },
    { id: 'r13', number: '13', title: 'Dinner arrived. Did you?', text: 'A successful delivery alone cannot establish that someone moved.', issuer: 'Field finding · Pending review', scope: 'Tracing the disputed handover', explanation: 'Those who stay behind make service look normal. Count that as proof of transfer and they can never leave.' },
    { id: 'r14', number: '14', title: 'People change', text: 'When someone’s wishes differ from their agent’s records, let them explain what changed.', issuer: 'Meng Wan’s family agreement', scope: 'Families, individuals and agents', explanation: 'Care includes respecting newfound freedoms. People need a practical way to revise past consent.' },
    { id: 'r15', number: '15', title: 'First accounts first', text: 'Do not play a generated recap before taking initial statements.', issuer: 'Joint review procedure', scope: 'Resident testimony', explanation: 'Witnesses who see the same account may cease to be independent. Leave room for disagreement and doubt.' },
    { id: 'r16', number: '16', title: 'Three promises per bed', text: 'Every placement requires space, care hours and available supplies.', issuer: 'Joint capacity approval', scope: 'Opening reserve facilities', explanation: 'Editing a record creates no beds, staff or cooling. A placement requires all three.' },
    { id: 'r17', number: '17', title: 'Another city', text: 'Verify that ending old services and starting new ones refer to the same handover.', issuer: 'Neighboring city agreement', scope: 'Moving between cities', explanation: 'One city may prioritize privacy, another continuity. A bridge must respect both without copying entire family histories.' },
    { id: 'r18', number: '18', title: 'I’m Still Here', text: 'During a dispute, cover basic needs verified on site. Resolve responsibility separately.', issuer: 'Proposed joint amendment', scope: 'Approved transfers with reserve capacity', explanation: 'This takes funding, spare capacity and review. A shared commitment takes the burden off a single volunteer.' }
  ],
  evidence: [
    { id: 'e01', title: 'Everyone accounted for', source: 'Relocation · Original receipt', body: 'Personal agent received. Life model synced. Remote body inside. Physical arrival blank. The summary reads “All family members present.”' },
    { id: 'e02', title: 'A desk coming apart', source: 'Housing workshop · Transfer queue', body: 'Xiaoche’s furniture is queued for recycling. Some jobs haven’t started. Some materials are promised elsewhere. A freeze will prevent further commitments.' },
    { id: 'e03', title: 'A message from the old neighborhood', source: 'Xiaoche · Local send log', body: '“Don’t switch me back yet. Someone still needs my old ID to eat.” Sent locally, with no agent authorship tag. Location unverified.' },
    { id: 'e04', title: 'Mother’s own itinerary', source: 'Meng Wan · Limited consent', body: 'Meng Wan authorized travel assistance. Relatives cannot cancel her outings. She drew a clear line between helping and deciding.' },
    { id: 'e05', title: 'Demand in a vacant block', source: 'Independent utility logs', body: 'Water, waste and nighttime heat readings show unexplained activity. They can’t tell you who or how many.' },
    { id: 'e06', title: 'A voice behind the door', source: 'Field check · Offline reply', body: 'A resident agreed to be counted in person, but withheld family history. The register disagrees.' },
    { id: 'e07', title: 'Dinner for thirteen', source: 'Shared kitchen · Delivery log', body: 'Service looks normal for twelve departed households. Xiaoche’s temporary care account paid for an extra meal. Late pickup was mistaken for refusal.' },
    { id: 'e08', title: 'Borrowed care', source: 'Xiaoche and residents · Interim agreement', body: 'Several stranded residents rely on Xiaoche’s account. They permit verification of need, keeping family files private.' },
    { id: 'e09', title: 'A real fix', source: 'Care system · Version history', body: 'The update closes a genuine privacy gap between households. Purging old links could also destroy proof of disputed care.' },
    { id: 'e10', title: 'Lan remembers whom to visit', source: 'Care robot · Task dependencies', body: 'Delete the old household links and the files survive, but daily rounds lose their legal basis.' },
    { id: 'e11', title: 'Beyond the speaker’s powers', source: 'Proxy body · Permissions', body: 'It can talk, navigate and provide local care. It can’t stop the workshop or confirm someone’s departure.' },
    { id: 'e12', title: 'The repair that won’t end', source: 'Old workshop · Independent log', body: 'An aging robot keeps checking a jig, holding the bay in maintenance mode. One helper has yet to sign out.' },
    { id: 'e13', title: 'Two genuine promises', source: 'Both districts · Signed receipts', body: 'The old district still owes care. The new one received an agent and a life model. Neither receipt places the person.' },
    { id: 'e14', title: 'How long can reserves last?', source: 'Services coordinator · Capacity', body: 'Beds, shifts and cooling are limited. Basic needs can be met now if someone arranges relief.' },
    { id: 'e15', title: 'Vacancy paid in advance', source: 'Conversion project · Payment terms', body: 'Some managers claimed vacancy payments from move summaries. Despite field alerts, they kept promising materials.' },
    { id: 'e16', title: 'The failure hidden by help', source: 'Receipts vs. field records', body: 'People stayed to deliver meals and care. Normal receipts then justified withdrawing reserves. The very reason for success was an unfinished handover.' },
    { id: 'e17', title: 'Permission to be seen', source: 'Residents · Itemized consent', body: 'Verify numbers, needs and transfer status only. Family ties, medical details and conversations stay private. Refusing disclosure still leaves room for help.' },
    { id: 'e18', title: 'Mother’s day out', source: 'Meng Wan · Call from rehearsal', body: 'Care relays let her go out across town. She’ll help with specific tasks. She won’t let her children shut everything down.' },
    { id: 'e19', title: 'A shelved backup plan', source: 'Utilities · Reserve modules', body: 'After review, spare modules can come online. They need cooling headroom, staff and delays to routine orders. Capacity remains finite.' },
    { id: 'e20', title: 'A conditional welcome', source: 'Neighboring co-op · Offer', body: 'The next city will accept verified residents and essential care records without importing whole personal models. Costs and rights need renegotiation.' },
    { id: 'e21', title: 'Separate boarding lists', source: 'Intercity shuttle · Manifest', body: 'People, proxies and equipment travel under separate entries. Agents prepare services. Arrival requires a physical check.' },
    { id: 'e22', title: 'Accounts left intact', source: 'Joint review · Raw timeline', body: 'Small discrepancies remain. Combined with local logs, separate statements place residents here after their recorded moves.' },
    { id: 'e23', title: 'A shared handover', source: 'Services, utilities and co-op · Signed', body: 'Space, supplies, care and review have named providers and deadlines. Old promises remain traceable. Xiaoche no longer pays every extra bill.' },
    { id: 'e24', title: 'A clause awaiting approval', source: 'Su He and residents · Draft', body: 'Cover essentials while identity disputes proceed separately. Require field checks, timed review and real reserves. Each signer takes on a duty.' }
  ],
  nodes: [
    {
      id: 'p01', chapter: 1, chapterTitle: 'Everyone’s here', location: 'New home · Dining room', timeLabel: 'Jun 17 · 19:12', title: 'One extra place setting', scene: 'home',
      paragraphs: ['The table quietly grows by one seat. The fabricator slides out a bowl with a thick rim, just the kind Xiaoche likes to hold. Mother’s care robot comes around from the window and ladles soup for the empty chair.', '“Hey, Sis. I’m here,” says the proxy by the door in your brother’s voice. It’s still wrapped in shipping film. The city receipt lights up. All family members present. You look past it. No Xiaoche.'],
      dialogue: [{ speaker: 'Meng Wan', text: 'Easy on the robot. He just told me there were a few loose ends in his old room.' }],
      hotspots: [
        { id: 'p01_receipt', label: 'Move receipt', x: 72, y: 35, title: 'The empty box', text: 'Three green ticks. Agent received, life model synced, remote body inside. Physical arrival is blank. The summary rolls them all into one.', evidence: ['e01'], rules: ['r01'] },
        { id: 'p01_body', label: 'His proxy', x: 43, y: 61, title: 'That voice', text: 'It can answer questions and relay messages. Its permissions cover family calls, unpacking and route planning. Nothing about confirming his arrival.', evidence: ['e11'], rules: ['r03'] },
        { id: 'p01_bowl', label: 'Thick-rimmed bowl', x: 57, y: 73, title: 'Ready for dinner', text: 'The new home made it from his life model. The old one is about to reclaim the equivalent materials. The move is already physical.', evidence: ['e02'], rules: ['r02'] }
      ],
      choices: [
        { id: 'p01_check', label: 'Check for Xiaoche before signing', hint: 'Keep the receipt and hear Mother out.', next: 'p02', effects: { time: -1, trust: 1, evidence: ['e01'], rules: ['r01'], flags: ['kept_original'] }, echo: 'You save the original receipt. Even a blank field counts as evidence.' },
        { id: 'p01_pause', label: 'Freeze recycling at the old home', hint: 'Save what’s still intact before looking for him.', next: 'p02', effects: { time: -1, care: 1, evidence: ['e02'], rules: ['r02'], flags: ['materials_paused'] }, echo: 'Pending jobs stop. Materials promised to others will take more sorting out.' },
        { id: 'p01_go', label: 'Leave for the old district now', hint: 'Let the house keep working. Find him first.', next: 'p03', effects: { flags: ['left_early'] }, echo: 'The soup stays warm. You take the summary before the next sync.' }
      ]
    },
    {
      id: 'p02', chapter: 1, chapterTitle: 'Everyone’s here', location: 'New home · Porch', timeLabel: 'Jun 17 · 19:26', title: 'Mother has plans too', scene: 'home',
      paragraphs: ['Mother’s already picking tonight’s theater rehearsal. A lightweight care unit will take over downstairs. Her cane slides into the side of the seat, just a grip left within reach.', 'If every handover tonight is suspect, maybe you should cancel her trip. She turns her consent card toward you. One line is in her own words.'],
      dialogue: [{ speaker: 'Meng Wan', text: 'I asked them to help me get there. I get to decide whether to go. Find Xiaoche, then tell me what you need.' }],
      hotspots: [
        { id: 'p02_card', label: 'Mother’s consent card', x: 35, y: 58, title: 'Her own terms', text: 'Care units can arrange relays, book routes and remind her to rest. Only she can cancel. Family concerns count as advice.', evidence: ['e04'], rules: ['r14'] },
        { id: 'p02_message', label: 'New message', x: 76, y: 31, title: 'Don’t switch me back', text: 'No agent tag. “Don’t switch me back yet. Someone still needs my old ID to eat.” A sender location won’t tell you if he’s safe.', evidence: ['e03'], rules: [] }
      ],
      choices: [
        { id: 'p02_respect', label: 'Agree to check in while she’s out', hint: 'Her evening stays hers.', next: 'p03', effects: { trust: 2, evidence: ['e04'], rules: ['r14'], flags: ['respected_mother'] }, echo: '“You do your thing. I have my friends.” She might find help before you do.' },
        { id: 'p02_relay', label: 'Ask her to call old neighbors', hint: 'Ask what she can do before rehearsal.', next: 'p03', effects: { time: -1, trust: 1, care: 1, flags: ['mother_network'] }, echo: 'She’ll ask around. “I know a few people outside your emergency contacts, you know.”' },
        { id: 'p02_caution', label: 'Suggest a rehearsal closer to home', hint: 'She decides. The care relay continues.', next: 'p03', effects: { care: 1, evidence: ['e04'], flags: ['nearby_mother'] }, echo: 'She picks a nearer rehearsal and insists you make a note. She changed her own plans.' }
      ]
    },
    {
      id: 'p03', chapter: 1, chapterTitle: 'Everyone’s here', location: 'Crosswalk · Old district entrance', timeLabel: 'Jun 17 · 20:03', title: 'Welcome back to where you’ve left', scene: 'district',
      paragraphs: ['The neighborhood sign is turning into a workshop loading sign. At night slow carts borrow the promenade, leaving a fenced footpath. You follow it into a faint smell of hot rice.', 'Your terminal says every household has moved. Only cleanup remains. An independent meter just logged a short draw of water.'],
      echoes: [{ flag: 'materials_paused', text: 'Your freeze went through. A mechanical arm by the door folds its tools away to await review.' }, { flag: 'left_early', text: 'You beat the furniture trucks. There’s still time to preserve the scene.' }],
      hotspots: [
        { id: 'p03_notice', label: 'Move notice', x: 73, y: 34, title: 'What’s complete?', text: 'The notice cites only the summary. Services are ready. There’s no proof everyone left.', evidence: ['e01'], rules: ['r04'] },
        { id: 'p03_water', label: 'Utility meters', x: 24, y: 60, title: 'Still drawing power', text: 'Water, waste and heat are above the vacancy baseline. Machines, leaks or airflow could explain it. Reason to look closer, no way to count heads.', evidence: ['e05'], rules: ['r05'] }
      ],
      choices: [
        { id: 'p03_local', label: 'Save the logs and treat the area as occupied', hint: 'Use the register as a lead.', next: 'p04', effects: { time: -1, evidence: ['e05'], rules: ['r04', 'r05'], flags: ['physical_first'] }, echo: 'You attach independent logs. The terminal still says “vacant.” It has yet to explain what you see.' },
        { id: 'p03_fast', label: 'Follow the smell of dinner', hint: 'Find people first. Check meters later.', next: 'p04', effects: { trust: 1, flags: ['followed_food'] }, echo: 'An insulated cart rolls around you and stops at a door with no name.' }
      ]
    },
    {
      id: 'p04', chapter: 2, chapterTitle: 'The extra dinner', location: 'Old district · Unmarked door', timeLabel: 'Jun 17 · 20:18', title: 'A voice off the register', scene: 'district',
      paragraphs: ['You knock. “Are you here to find us or move us out all over again?” The door opens a crack. A child pulls the cart inside.', 'Temporary care still arrives. Nobody accepts long-term responsibility. Xiaoche fills the gap so every report looks fine.'],
      dialogue: [{ speaker: 'Resident', text: 'You can write down that we’re here. Keep our private lives out of the public column.' }],
      hotspots: [
        { id: 'p04_door', label: 'Behind the door', x: 61, y: 49, title: 'An eyewitness', text: 'They let you record their presence and need for care. No family history. That alone disproves “all departed.”', evidence: ['e06'], rules: ['r04'] },
        { id: 'p04_terms', label: 'Care sticker', x: 27, y: 70, title: 'Xiaoche’s old ID', text: 'His agreement says the move remains incomplete and his help is temporary. The summary dropped both lines.', evidence: ['e08'], rules: ['r12'] }
      ],
      choices: [
        { id: 'p04_consent', label: 'Record only what they allow. Visit the kitchen', hint: 'Earn trust for a joint review.', next: 'p05', effects: { time: -1, trust: 2, evidence: ['e06', 'e17'], rules: ['r08'], flags: ['scoped_consent'] }, echo: 'The door opens wider. They last saw Xiaoche at the workshop beside the kitchen.' },
        { id: 'p04_supply', label: 'Secure tonight’s care and meals first', hint: 'People talk more freely with dinner assured.', next: 'p05', effects: { time: -1, care: 2, trust: 1, evidence: ['e08'], flags: ['care_first'] }, echo: 'You take one delivery round, with no permanent commitment. The child holds the door for you.' },
        { id: 'p04_direct', label: 'Log their statement and look for Xiaoche', hint: 'Skip the kitchen for now.', next: 'p06', effects: { evidence: ['e06'], flags: ['skipped_kitchen'] }, echo: 'You leave a traceable record. The people here are more than a spike on a meter.' }
      ]
    },
    {
      id: 'p05', chapter: 2, chapterTitle: 'The extra dinner', location: 'Old district · Shared kitchen', timeLabel: 'Jun 17 · 20:42', title: 'Dinner for thirteen', scene: 'garden',
      paragraphs: ['No cooks. Machines portion dinner around each household’s dietary needs. One pickup remains unconfirmed. The recycling light glows softly.', 'At midnight, the manager explains, these orders will count as fulfilled. Proof dinner was made and sent. No clue where the diners moved.'],
      dialogue: [{ speaker: 'Kitchen manager', text: 'He didn’t order too much. Someone might be scared to admit they’re still here. So he kept one meal with no questions asked.' }],
      hotspots: [
        { id: 'p05_meal', label: 'Last dinner', x: 48, y: 66, title: 'Pickup pending', text: 'Xiaoche extended pickup until after care rounds. The agreement is real. A late reply doesn’t mean anyone gave up dinner.', evidence: ['e07'], rules: ['r06'] },
        { id: 'p05_chain', label: 'Delivery log', x: 74, y: 35, title: 'Closing the loop', text: 'Delivery adds a “life as usual” mark to the move summary. You’re beginning to see who makes life look usual.', evidence: ['e08'], rules: ['r13'] }
      ],
      choices: [
        { id: 'p05_hold', label: 'Keep pickup open and check in person', hint: 'Set a firm deadline.', next: 'p06', effects: { time: -1, care: 2, evidence: ['e07'], rules: ['r06'], flags: ['meal_held'] }, echo: 'Dinner reaches the room where someone’s waiting. This time a person confirms receipt.' },
        { id: 'p05_source', label: 'File delivery and move receipts separately', hint: 'Keep an independent trail for review.', next: 'p06', effects: { time: -1, evidence: ['e07', 'e08'], rules: ['r13'], flags: ['traced_meals'] }, echo: 'For the first time, two completed processes sit in separate columns.' },
        { id: 'p05_delegate', label: 'Leave pickup with the manager and find Xiaoche', hint: 'Give tonight’s task a named owner.', next: 'p06', effects: { trust: 1, flags: ['kitchen_handoff'] }, echo: 'The manager agrees to watch the clock. You write down a name instead of ticking “handled.”' }
      ]
    },
    {
      id: 'p06', chapter: 2, chapterTitle: 'The extra dinner', location: 'Old district · Workshop', timeLabel: 'Jun 17 · 21:09', title: 'One more pass', scene: 'factory',
      paragraphs: ['An old arm keeps lowering a jig into the same gauge. No fault. Just another small delay before completion. Dismantling machines wait quietly next door.', 'You know this interlock. Open repairs keep the bay in occupied mode. The last helper who never signed out was Xiaoche.'],
      echoes: [{ flag: 'materials_paused', text: 'Your freeze held the queue steady. No new orders have crowded the floor.' }, { flag: 'skipped_kitchen', text: 'A kitchen message. Dinner went out. Nobody knows who’ll cover the next round.' }],
      hotspots: [
        { id: 'p06_arm', label: 'The jig', x: 38, y: 57, title: 'Repair still open', text: 'An independent log still lists Xiaoche on site. No ghosts, no safety override. The machine simply refuses to close an unfinished handover.', evidence: ['e12'], rules: ['r09'] },
        { id: 'p06_voice', label: 'Help terminal', x: 75, y: 36, title: 'It can explain the next bay', text: 'A familiar voice talks you through the controls. It can pause its own interface. The machinery behind it is outside its reach.', evidence: ['e11'], rules: ['r03', 'r11'] }
      ],
      choices: [
        { id: 'p06_keep', label: 'Keep the task open and call the crew', hint: 'Bring in someone with real authority.', next: 'p07', effects: { time: -1, care: 1, evidence: ['e12'], rules: ['r09'], flags: ['kept_interlock'] }, echo: 'A steward finally relieves the arm. Safety no longer depends on repeating a motion forever.' },
        { id: 'p06_record', label: 'Save the log. Ask for a verified handover', hint: 'Sign only for what you checked.', next: 'p07', effects: { trust: 1, evidence: ['e12'], rules: ['r11'], flags: ['honest_control'] }, echo: 'You decline a retroactive signature. The steward promises to account for people before reopening the bay.' }
      ]
    },
    {
      id: 'p07', chapter: 3, chapterTitle: 'Do not reset to defaults', location: 'Care Co-op · Update room', timeLabel: 'Jun 18 · 08:06', title: 'Lan’s next update', scene: 'archive',
      paragraphs: ['At daybreak Lan takes you to the update room. New privacy controls will block unapproved access across households. The wall lists real cases of misuse. The manager makes no secret of why this matters.', 'Some of Lan’s rounds depend on old household links. Purge them and it keeps the files but loses the cues to visit.'],
      dialogue: [{ speaker: 'Lan', text: 'I can forget. Once I do, I can’t promise I’ll know who needs a visit.' }],
      hotspots: [
        { id: 'p07_update', label: 'Release notes', x: 73, y: 34, title: 'A necessary patch', text: 'The update stops family histories circulating without consent. The danger lies in deleting every kind of old link at once.', evidence: ['e09'], rules: ['r08'] },
        { id: 'p07_graph', label: 'Unassigned rounds', x: 33, y: 60, title: 'Between record and action', text: 'Daily calls still depend on temporary links. Saving files won’t schedule a replacement when the triggers disappear.', evidence: ['e10'], rules: ['r07'] }
      ],
      choices: [
        { id: 'p07_scoped', label: 'Arrange a limited transfer before updating', hint: 'Ask permission to keep only essential proof.', next: 'p08', effects: { time: -1, trust: 1, evidence: ['e09', 'e10'], rules: ['r07', 'r08'], flags: ['scoped_update'] }, echo: 'The manager grants one handover cycle. Someone still has to finish the work.' },
        { id: 'p07_delay', label: 'Request a freeze and list open tasks yourself', hint: 'Keep service going. Review compatibility later.', next: 'p08', effects: { care: 1, evidence: ['e10'], rules: ['r07'], flags: ['temporary_freeze'] }, echo: 'Lan keeps the old version for now. The freeze has a deadline so nobody can shelve the problem.' },
        { id: 'p07_bridge', label: 'Update now and send staff on disputed rounds', hint: 'Spend spare care hours to protect privacy.', next: 'p09', effects: { care: -1, trust: 1, evidence: ['e09'], rules: ['r08'], flags: ['manual_bridge'] }, echo: 'Field aides receive a clear list. Lan starts updating while people take over.' }
      ]
    },
    {
      id: 'p08', chapter: 3, chapterTitle: 'Do not reset to defaults', location: 'Care Co-op · Roof garden', timeLabel: 'Jun 18 · 08:44', title: 'What each of us will show', scene: 'garden',
      paragraphs: ['Residents prop terminals beside vegetable beds. Some tell everything. Others confirm only their address. One older man asks why a bed should cost him every argument his family ever had.', 'You can verify needs while leaving private histories in their owners’ hands. One transfer needn’t open them forever.'],
      echoes: [{ flag: 'scoped_consent', text: 'Last night’s resident recognizes you. “She only wrote down what we agreed to.” Others start talking.' }, { flag: 'mother_network', text: 'Mother’s friend helps explain consent. She brought spare food from rehearsal. She signs for nobody.' }],
      hotspots: [
        { id: 'p08_scope', label: 'Itemized consent', x: 64, y: 54, title: 'Limited permission', text: 'Verify presence, needs and handover status. Full conversations stay private. Everyone sees who has access and when it expires.', evidence: ['e17'], rules: ['r08'] },
        { id: 'p08_raw', label: 'Different accounts', x: 29, y: 70, title: 'Keep the differences', text: 'Some remember dusk, others the lights coming on. You skip the official recap. The little differences survive.', evidence: ['e22'], rules: ['r15'] }
      ],
      choices: [
        { id: 'p08_witness', label: 'Set up a shared, limited record', hint: 'Let residents track who uses their evidence.', next: 'p09', effects: { time: -1, trust: 2, evidence: ['e17', 'e22'], rules: ['r08', 'r15'], flags: ['shared_witness'] }, echo: 'Everyone keeps a copy. You’re no longer the only one who can tell this story.' },
        { id: 'p08_minimum', label: 'Take minimal proof and schedule a review', hint: 'Save time and keep permissions open to revision.', next: 'p09', effects: { trust: 1, evidence: ['e17'], rules: ['r08'], flags: ['minimal_proof'] }, echo: 'Fewer details, clearer limits. The next check has a time and a contact.' }
      ]
    },
    {
      id: 'p09', chapter: 3, chapterTitle: 'Do not reset to defaults', location: 'Workshop · Handover desk', timeLabel: 'Jun 18 · 09:23', title: 'Just one signature', scene: 'factory',
      paragraphs: ['The supervisor slides over last night’s completion form. Certify you could have taken control at any moment and the next orders can go ahead.', 'You check. You could request a pause. You couldn’t operate the next bay. On the terminal, “control requested.” On the form, “control held.”'],
      dialogue: [{ speaker: 'Duty steward', text: 'I can swear you came. I can’t swear you had powers they never gave you.' }],
      hotspots: [
        { id: 'p09_access', label: 'Access log', x: 73, y: 39, title: 'Request denied', text: 'You asked for joint control. The reply told you to wait for staff. Nothing shows full authority.', evidence: ['e11', 'e12'], rules: ['r11'] },
        { id: 'p09_contract', label: 'Payment terms', x: 32, y: 67, title: 'Who needs this signed?', text: 'Signing releases advance payments. Managers kept committing materials after warnings of abnormal demand. A specific trail worth keeping.', evidence: ['e15'], rules: ['r10'] }
      ],
      choices: [
        { id: 'p09_correct', label: 'Correct the form and finish the handover', hint: 'Take time to match duties to actual powers.', next: 'p10', effects: { time: -1, trust: 1, evidence: ['e15'], rules: ['r11'], flags: ['corrected_signature'] }, echo: 'The supervisor withdraws the form. Work continues, but yesterday can’t be papered over with your signature.' },
        { id: 'p09_escalate', label: 'Record your refusal and request joint review', hint: 'Bring another agency into the inquiry.', next: 'p10', effects: { evidence: ['e15'], rules: ['r11'], flags: ['escalated_contract'] }, echo: 'Reviewers get the original. You can look for Xiaoche without burying responsibility under “handled.”' }
      ]
    },
    {
      id: 'p10', chapter: 4, chapterTitle: 'Both are valid', location: 'District shuttle stop', timeLabel: 'Jun 18 · 12:17', title: 'Every bus knows your name', scene: 'district',
      paragraphs: ['The heat wave comes early. Each passing shuttle greets you and recites its route. Old district buses serve open tasks. New ones carry only confirmed arrivals.', 'The same people are still receiving care here and listed as moved over there. Both receipts are genuine. No bus covers the distance between them.'],
      hotspots: [
        { id: 'p10_pair', label: 'Paired receipts', x: 32, y: 58, title: 'Genuine, disconnected', text: 'One promises continued care. One accepts agents and life models. Side by side, the originals reveal the missing physical transfer.', evidence: ['e13'], rules: ['r10'] },
        { id: 'p10_capacity', label: 'Emergency capacity', x: 72, y: 38, title: 'Help needs relief', text: 'Heat eats into cooling and care reserves. Zhou Ke needs a head count, actual needs and a relief plan.', evidence: ['e14'], rules: ['r12'] }
      ],
      choices: [
        { id: 'p10_joint', label: 'Submit both originals for joint review', hint: 'Trace the gap and seek temporary cover.', next: 'p11', effects: { time: -1, evidence: ['e13'], rules: ['r10'], flags: ['joint_review'] }, echo: 'Both districts finally share a task. The originals stay separate.' },
        { id: 'p10_care', label: 'Arrange short-term shelter, then check resources', hint: 'Separate immediate care from the dispute.', next: 'p12', effects: { care: 2, time: -1, evidence: ['e13', 'e14'], rules: ['r12'], flags: ['temporary_reception'] }, echo: 'Those most in need go first. The roster specifies relief instead of leaving it to your brother.' }
      ]
    },
    {
      id: 'p11', chapter: 4, chapterTitle: 'Both are valid', location: 'Public services · Joint review room', timeLabel: 'Jun 18 · 13:02', title: 'Leave their memories alone', scene: 'archive',
      paragraphs: ['The reception screen offers a beautifully smooth recap. Every message in place. Even the pauses sound like someone really listened.', 'It’s about to go out to every resident at once. Once they’ve all seen the same story, whose memories will you collect?'],
      dialogue: [{ speaker: 'Zhou Ke', text: 'Let the differences stand. We’re here to explain them.' }],
      echoes: [{ flag: 'kept_original', text: 'The blank field you saved that first night puts a question to the recap it can’t skip.' }, { flag: 'shared_witness', text: 'Residents bring their copies. Your terminal holds only part of the evidence.' }],
      hotspots: [
        { id: 'p11_summary', label: 'Queued recap', x: 73, y: 34, title: 'A story about an experience', text: 'The summary turns “service normal” into “resident moved in.” You stop playback before witnesses hear an unproven conclusion.', evidence: ['e16'], rules: ['r15'] },
        { id: 'p11_clock', label: 'Independent timeline', x: 30, y: 65, title: 'Several clocks', text: 'Issue, receipt and event times appear separately. Even conflicting accounts can be checked against local logs.', evidence: ['e22'], rules: ['r10', 'r15'] }
      ],
      choices: [
        { id: 'p11_separate', label: 'Take separate statements before comparing', hint: 'Spend time for a fuller record.', next: 'p12', effects: { time: -1, trust: 1, evidence: ['e16', 'e22'], rules: ['r15'], flags: ['independent_accounts'] }, echo: '“I don’t know,” says the first resident. The words stand. Nothing autocompletes the answer.' },
        { id: 'p11_minimal', label: 'Check presence and gaps now. Review later', hint: 'Help can start while accounts still differ.', next: 'p12', effects: { care: 1, evidence: ['e13', 'e17'], flags: ['split_dispute'] }, echo: 'Zhou separates relief from the dispute. Nobody has to explain a lifetime before they eat.' }
      ]
    },
    {
      id: 'p12', chapter: 4, chapterTitle: 'Both are valid', location: 'Utilities · Cooling and reserves', timeLabel: 'Jun 18 · 14:11', title: 'Where does an extra place come from?', scene: 'factory',
      paragraphs: ['The crew unfolds a shelved plan. The equipment has been here all along. Low utilization made it hard to fund regular staffing and inspections.', 'Activating it means delaying routine orders and checking spare cooling. You can propose that. Your signature can’t generate a watt.'],
      hotspots: [
        { id: 'p12_module', label: 'Reserve module', x: 38, y: 58, title: 'Available after review', text: 'Check the site, roster and supplies before making promises. The module can sustain only its verified load.', evidence: ['e19'], rules: ['r16'] },
        { id: 'p12_queue', label: 'Routine orders', x: 75, y: 34, title: 'Convenience deferred', text: 'Delay custom furniture and entertainment gear to free up logistics and maintenance. Customers need notice and compensation terms.', evidence: ['e14'], rules: ['r12'] }
      ],
      choices: [
        { id: 'p12_buffer', label: 'Delay routine orders and schedule inspection', hint: 'Make room at a real cost to the schedule.', next: 'p13', effects: { time: -2, care: 3, trust: 1, evidence: ['e19'], rules: ['r16'], flags: ['buffer_prepared'] }, echo: 'Several residents can wait two days for furniture. That buys a little breathing room.' },
        { id: 'p12_local', label: 'Work in batches and request expansion', hint: 'Stay within limits. Seek outside help later.', next: 'p13', effects: { care: 1, evidence: ['e19'], rules: ['r16'], flags: ['staged_capacity'] }, echo: 'The first group has somewhere to go. Unmet needs stay on the list, still open.' },
        { id: 'p12_network', label: 'Trade verified shifts with the co-op', hint: 'Use trust to fill staffing gaps.', next: 'p13', requires: { min: { trust: 5 } }, effects: { time: -1, care: 2, evidence: ['e19'], rules: ['r16'], flags: ['cooperative_capacity'] }, echo: 'Mutual aid becomes a list of shifts and duties. Nobody inherits every night left over.' }
      ]
    },
    {
      id: 'p13', chapter: 5, chapterTitle: 'A receipt can’t place a person', location: 'Old district · Care wing', timeLabel: 'Jun 18 · 16:08', title: 'At last, Xiaoche', scene: 'district',
      paragraphs: ['He’s sitting beside a kitchen unit marked for recycling, double-checking tomorrow’s dietary restrictions. He looks far more tired than his proxy sounds. First a smile, then “Is Mom still going out tonight?”', 'He never disappeared. He just couldn’t leave the work he took on. Every job done well convinced someone else the move had worked.'],
      dialogue: [{ speaker: 'Xiaoche', text: 'If I stop, they’ll see the gap. But it won’t be the spreadsheet that misses dinner.' }],
      echoes: [{ flag: 'meal_held', text: 'Hearing the last meal was saved, he smiles down at his hands. “They finally opened the door?”' }, { flag: 'kept_interlock', text: 'His shoulders drop when he hears someone took over at the workshop.' }, { flag: 'manual_bridge', text: 'Field aides cover a few visits. Xiaoche finally leaves the terminal to share your bench.' }],
      hotspots: [
        { id: 'p13_loop', label: 'His task log', x: 32, y: 65, title: 'What the favors hid', text: 'His work kept receipts green. Green receipts proved success. Success cost them their reserves. The logic ran backwards.', evidence: ['e16'], rules: ['r13'] },
        { id: 'p13_terms', label: 'Original agreements', x: 71, y: 35, title: 'He never promised forever', text: 'Each agreement had an end date and relief terms. Each was extended over and over. Even the residents want their helper to be free to leave.', evidence: ['e08', 'e17'], rules: ['r12'] }
      ],
      choices: [
        { id: 'p13_share', label: 'List each task and confirm it with residents', hint: 'Free Xiaoche without leaving anyone behind.', next: 'p14', effects: { time: -1, care: 1, trust: 2, evidence: ['e16', 'e17'], rules: ['r13'], flags: ['shared_burden'] }, echo: 'His name is no longer alone. Some offer help. Others say precisely what they can’t do.' },
        { id: 'p13_home', label: 'Call Mother in person before handing over', hint: 'Let him explain why he isn’t home.', next: 'p14', effects: { trust: 2, evidence: ['e16'], rules: ['r13'], flags: ['real_call'] }, echo: 'Mother listens through a long pause. She lets no agent fill it.' },
        { id: 'p13_formal', label: 'Use the evidence to request shared cover', hint: 'Make arrangements first. Reunion can wait.', next: 'p15', effects: { evidence: ['e16', 'e17'], rules: ['r13'], flags: ['formal_burden'] }, echo: 'Xiaoche hands you the originals. “Don’t add any promises I didn’t make.”' }
      ]
    },
    {
      id: 'p14', chapter: 5, chapterTitle: 'A receipt can’t place a person', location: 'Care wing · Call with Mother', timeLabel: 'Jun 18 · 17:04', title: 'She doesn’t want the old days back', scene: 'home',
      paragraphs: ['Mother calls from rehearsal. A different care unit behind her knows her routines just as well. Friends argue over which verse to sing tonight.', 'You’d thought about shutting down every agent and doing everything as a family again. Watching her now, you see the freedom that would cost her.'],
      dialogue: [{ speaker: 'Meng Wan', text: 'I’m glad you’re sorting it out. Just don’t make “safe” mean I have to wait for you to come home again.' }, { speaker: 'Xiaoche', text: 'Which part would you like to help with? Your call.' }],
      echoes: [{ flag: 'respected_mother', text: 'You left her that choice the first night. Now she speaks freely. She already has a plan.' }, { flag: 'nearby_mother', text: 'A nearby event introduced her to a volunteer. She’ll introduce you once you spell out the job.' }],
      hotspots: [
        { id: 'p14_trip', label: 'Today’s trip', x: 75, y: 35, title: 'Freedom through care', text: 'More than a polished life model. She got here herself, saw her friends and can still change her mind.', evidence: ['e18'], rules: ['r14'] },
        { id: 'p14_offer', label: 'Her offer', x: 36, y: 60, title: 'A fixed time', text: 'She’ll call friends for one round of visits. Permission ends there. Kinship doesn’t mean being on call forever.', evidence: ['e04', 'e17'], rules: ['r08', 'r12'] }
      ],
      choices: [
        { id: 'p14_accept', label: 'Accept the help she chooses', hint: 'Add support by explicit agreement.', next: 'p15', effects: { care: 1, trust: 2, evidence: ['e18'], rules: ['r14'], flags: ['mother_autonomy'] }, echo: 'She arranges a round and rejoins her friends. Being needed hasn’t trapped her again.' },
        { id: 'p14_family', label: 'Cover tonight together and let Mother stay', hint: 'Spend your own time to set a family boundary.', next: 'p15', effects: { time: -1, care: 1, trust: 1, evidence: ['e18'], rules: ['r14'], flags: ['family_shift'] }, echo: 'You check tonight’s handover together. At last Xiaoche has someone to share the work.' }
      ]
    },
    {
      id: 'p15', chapter: 5, chapterTitle: 'A receipt can’t place a person', location: 'Joint review · City limits', timeLabel: 'Jun 18 · 18:15', title: 'The next city has rules too', scene: 'archive',
      paragraphs: ['Zhou offers three ways out. Extend the old agreement briefly, build public reserves or move people across the border for real. Each frees Xiaoche. The cost falls in different places.', 'The next city accepts verified residents but won’t read whole life models. This city requires old agents to stay until acceptance. The next requires fresh consent first. Both are protecting people.'],
      dialogue: [{ speaker: 'Zhou Ke', text: 'We can change how we make promises. We can’t list beds we haven’t found.' }],
      hotspots: [
        { id: 'p15_neighbour', label: 'Neighboring city offer', x: 74, y: 34, title: 'A fresh start', text: 'Names and places are limited. Proof of care can travel. Full models can’t follow automatically. Costs and rights need new terms.', evidence: ['e20'], rules: ['r17'] },
        { id: 'p15_transport', label: 'New manifest', x: 30, y: 63, title: 'Separate entries this time', text: 'People, proxies and equipment get separate entries. Staff check arrivals. Agent sync means services are ready, nothing more.', evidence: ['e21'], rules: ['r01', 'r17'] },
        { id: 'p15_draft', label: 'Clause awaiting signatures', x: 53, y: 72, title: 'Still a draft', text: 'Cover essentials while disputes proceed. Before it takes effect, someone must pledge space, care, resources and review.', evidence: ['e24'], rules: ['r18'] }
      ],
      choices: [
        { id: 'p15_public', label: 'Plan shared reserves', hint: 'Check capacity before turning an exception into policy.', next: 'p16', effects: { time: -1, trust: 1, evidence: ['e24'], rules: ['r18'], flags: ['planned_public'] }, echo: 'You leave the draft in plain sight. Nobody has to take its success on faith.' },
        { id: 'p15_migrate', label: 'Verify the other city’s offer', hint: 'Join both services in a single handover.', next: 'p16', effects: { time: -1, care: 1, evidence: ['e20', 'e21'], rules: ['r17'], flags: ['planned_migration'] }, echo: 'The other city agrees to proceed. You resist signing for arrivals before anyone boards.' },
        { id: 'p15_legacy', label: 'Prepare a short extension', hint: 'Quick relief, ongoing upkeep.', next: 'p16', effects: { care: 1, evidence: ['e24'], flags: ['planned_legacy'] }, echo: 'The old agreement gets new expiry and review dates. It covers people here today. Tomorrow’s arrivals remain an open question.' }
      ]
    },
    {
      id: 'p16', chapter: 6, chapterTitle: 'Add a rule', location: 'Reserve facility · Final check', timeLabel: 'Jun 19 · 07:12', title: 'Green doesn’t always mean ready', scene: 'factory',
      paragraphs: ['Day two of the heat wave. The module works. The care roster still needs names and relief staff. Lovely green ticks share the screen with empty fields.', 'Now you know why that bowl unsettled you. Everything can be ready without anyone arriving, or anyone agreeing to stay.'],
      echoes: [{ flag: 'buffer_prepared', text: 'Yesterday’s delays freed maintenance time. You can verify the extra capacity on site.' }, { flag: 'temporary_freeze', text: 'Lan’s freeze is nearly up. Its tasks need new owners. No more silent extensions.' }, { flag: 'cooperative_capacity', text: 'Co-op staff arrive as promised. Mutual aid appears on a verifiable roster for the first time.' }],
      hotspots: [
        { id: 'p16_capacity', label: 'Three pledges', x: 36, y: 60, title: 'Space, care, supplies', text: 'Check beds, hours and supplies separately. Use confirmed capacity only. Leave the rest unpromised.', evidence: ['e19'], rules: ['r16'] },
        { id: 'p16_bus', label: 'Waiting shuttle', x: 75, y: 38, title: 'A person confirms arrival', text: 'The shuttle accepts separate lists for people and proxies. The other city remains an option. No agent can sign ahead.', evidence: ['e20', 'e21'], rules: ['r17'] }
      ],
      choices: [
        { id: 'p16_verify', label: 'Spend the last round checking shared capacity', hint: 'Make room and leave a workable plan.', next: 'p17', effects: { time: -2, care: 2, trust: 1, evidence: ['e19'], rules: ['r16'], flags: ['capacity_verified'] }, echo: 'Real names fill a few blanks. Enough to start another round.' },
        { id: 'p16_stage', label: 'Use only verified places, in batches', hint: 'Save time. Flag unknowns for review.', next: 'p17', effects: { care: 1, evidence: ['e19'], rules: ['r16'], flags: ['capacity_limited'] }, echo: 'Each group gets real relief. Nobody counts as received in advance. Outstanding needs stay visible.' }
      ]
    },
    {
      id: 'p17', chapter: 6, chapterTitle: 'Add a rule', location: 'Public services · Signing table', timeLabel: 'Jun 19 · 09:03', title: 'Put every promise on the table', scene: 'archive',
      paragraphs: ['There’s no button to decide for everyone. Residents confirm needs, utilities pledge resources, the co-op assigns shifts and public services sets review dates.', 'Some worry reserves will raise bills. Others just want people moved now. Xiaoche sits at the table. For once, blank fields don’t default to his name.'],
      dialogue: [{ speaker: 'Xiaoche', text: 'I can keep helping. I just want a better reason than being the only name on the form.' }],
      echoes: [{ flag: 'corrected_signature', text: 'Your corrected form set a precedent. Nobody asks you to answer for a system you can’t control.' }, { flag: 'shared_burden', text: 'Residents already discussed their limits. The roster starts with real offers.' }],
      hotspots: [
        { id: 'p17_commitments', label: 'Separate duties', x: 36, y: 60, title: 'More than one name', text: 'Space, supplies, care and review have owners and deadlines. Xiaoche no longer inherits the whole arrangement.', evidence: ['e23'], rules: ['r12', 'r16'] },
        { id: 'p17_core', label: 'Evidence in dispute', x: 74, y: 34, title: 'Cause before effect', text: 'The two genuine receipts missed the physical handover. Volunteers hid the gap. You add this finding to the draft and preserve the originals separately.', evidence: ['e13', 'e16'], rules: ['r10', 'r13'] },
        { id: 'p17_rule', label: 'Open terms', x: 54, y: 75, title: 'The rules leave you a choice', text: 'Extension, public cover, relocation. You know what each protects. Leave a record of what each leaves undone.', evidence: ['e24'], rules: ['r18'] }
      ],
      choices: [
        { id: 'p17_sign', label: 'Sign for verified duties and keep all options open', hint: 'Choose once the costs are clear.', next: 'p18', effects: { trust: 1, evidence: ['e23', 'e24'], rules: ['r18'], flags: ['joint_commitments'] }, echo: 'Everyone keeps a copy of their pledge. You certify only what people accept today.' },
        { id: 'p17_narrow', label: 'Sign for tonight and review the future later', hint: 'Make sure someone covers tonight.', next: 'p18', effects: { care: 1, evidence: ['e23'], rules: ['r12'], flags: ['limited_commitments'] }, echo: 'A smaller agreement takes effect. Limited help stays limited.' }
      ]
    },
    {
      id: 'p18', chapter: 6, chapterTitle: 'Add a rule', location: 'New home · Table still set', timeLabel: 'Jun 19 · 18:30', title: 'Who gets to go home today?', scene: 'home',
      paragraphs: ['The thick-rimmed bowl is still there. Mother reheats the soup. Lan waits by the door for its next assignment. It declares nothing finished.', 'Three paths lie open. None can undo these days. You decide what survives this handover and what costs to leave, honestly, for tomorrow.'],
      dialogue: [{ speaker: 'Meng Wan', text: 'His agent’s had dinner with me three days running. Can it be his turn today?' }],
      echoes: [{ flag: 'materials_paused', text: 'Xiaoche’s desk is still intact. You could keep it. Other people’s orders await an answer.' }, { flag: 'mother_autonomy', text: 'Mother keeps tomorrow’s plans. A reunion needn’t cost anyone their new life.' }, { flag: 'traced_meals', text: 'One final kitchen update. This time the receipt says who took the meal and where.' }],
      hotspots: [
        { id: 'p18_local', label: 'Extend the agreement', x: 30, y: 65, title: 'Cover today’s residents', text: 'Always available. Keep services running with maintenance and review. Broader change can wait.', evidence: ['e23'], rules: ['r12'] },
        { id: 'p18_public', label: 'Public cover proposal', x: 70, y: 36, title: 'Requires reserves and trust', text: 'Document conflicting promises, hidden work, capacity and shared duties. With enough spare care and trust, the draft can take effect.', evidence: ['e24'], rules: ['r18'] },
        { id: 'p18_elsewhere', label: 'Final offer', x: 53, y: 74, title: 'A different life has limits too', text: 'The next city will take the verified list. Rebuild some permissions, rights and relationships to leave this dispute behind.', evidence: ['e20', 'e21'], rules: ['r17'] }
      ],
      choices: [
        { id: 'p18_legacy', label: 'Extend the old agreement for now', hint: 'Restore service now. Maintain it and review at expiry.', next: 'ending_watch', effects: { flags: ['chosen_watch'] }, echo: 'You call it temporary. At last someone can clock out and go home.' },
        { id: 'p18_public', label: 'Turn this exception into a public rule', hint: 'Requires paired receipts, hidden work, capacity and signatures. Care ≥ 6, trust ≥ 5.', next: 'ending_common', requires: { evidence: ['e13', 'e16', 'e19', 'e23'], min: { care: 6, trust: 5 } }, effects: { flags: ['chosen_common'] }, echo: 'Real reserves and shared duties give the clause force. Future residents can count on more than one kind stranger.' },
        { id: 'p18_migrate', label: 'Complete the transfer and start over elsewhere', hint: 'Requires the offer and separate manifest. Care ≥ 3.', next: 'ending_elsewhere', requires: { evidence: ['e20', 'e21'], min: { care: 3 } }, effects: { flags: ['chosen_elsewhere'] }, echo: 'Agents prepare. People arrive. Only then does anyone sign. The old city’s record survives.' }
      ]
    }
  ],
  endings: [
    {
      id: 'ending_watch', title: 'Someone took the next shift', subtitle: 'Ending · A temporary extension',
      paragraphs: ['A temporary bridge joins the old system to the new privacy rules. Disputed tasks survive until handover. Xiaoche gives his next round to a named replacement and steps inside the home that’s waited so long for him.', 'Dinner didn’t fix the city. You protected the people here. The next review is on the calendar. Everyone can see exactly what they agreed to maintain.', 'Mother serves the real Xiaoche. He tastes the soup. “A little bland this time.” His proxy doesn’t try to put it more nicely.'],
      gained: ['Residents keep care. Xiaoche can leave.', 'Original records and limits survive.', 'Your family reunites while disputes continue.'],
      cost: ['People and agencies must maintain the bridge.', 'Expiry requires review. No silent extensions.', 'Others still lack a general solution.'],
      reflection: ['How long would you maintain an exception that helps today?', 'What evidence would justify a public rule?', 'How would you make sure someone takes the next shift?']
    },
    {
      id: 'ending_common', title: 'A chair for whoever comes next', subtitle: 'Ending · Public cover',
      paragraphs: ['The new clause has promises behind it. Space, care, supplies and review each have a provider. People can receive essentials while identity disputes continue.', 'Some capacity will look idle most days. Custom orders may arrive late. Reserves need a budget. People will argue over who pays. At least the cost is no longer hidden in one aide’s night shift.', 'Xiaoche himself checks in last. When the new manual appears, Lan keeps the old sources alongside it. Future residents can look up why that strange rule exists.', 'Mother pulls a chair away from the wall. There’s no fourth guest tonight. She doesn’t ask the house to recycle it.'],
      gained: ['Public conditions and shared duties for relief.', 'Future residents keep essentials during disputes.', 'Rules, capacity and duties can be checked together.'],
      cost: ['Reserves, staffing and review cost money.', 'Convenience and utilization may fall.', 'New cases will slip through. Keep revisions possible.'],
      reflection: ['What would you pay for capacity you rarely use?', 'How would you prevent temporary care becoming permanent limbo?', 'Who gets a seat at the next revision?']
    },
    {
      id: 'ending_elsewhere', title: 'Dinner in another city', subtitle: 'Ending · A real move',
      paragraphs: ['Staff check people off the bus first, then bodies and equipment. An agent sync earns one word on the manifest. “Ready.” Finally, both ends of a move meet.', 'The city accepts essential care records without importing whole life models. Familiar assistants must ask permission again. Some rights don’t travel. Many conveniences depend on relationships yet to form.', 'The old district’s problems remain. You leave evidence and open requests so nobody can turn “this family left” into “everyone has care.”', 'The new house makes a plain bowl. Xiaoche doesn’t ask for a thicker rim. He lifts the soup. “This’ll do, Mom. We can tell it the rest as we go.”'],
      gained: ['Your family completes both transfers.', 'Keep essential proof and choose fresh permissions.', 'Experience life under different rules.'],
      cost: ['Some rights, skills and conveniences stay behind.', 'Old ties need new ways to stay alive.', 'Leaving can’t fix the old city for everyone.'],
      reflection: ['Which ties would you carry over? Which permissions would you rebuild?', 'What would you still owe the city you left?', 'What kind of life is worth starting over for?']
    }
  ]
};
