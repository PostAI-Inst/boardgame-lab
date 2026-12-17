/**
 * Research and authored scenarios are deliberately separate.
 * Sources support mechanisms or methods, not the literal existence of our fictional cities.
 */
export const sources = [
  {
    id: 'src_assistants',
    title: 'The Ethics of Advanced AI Assistants',
    year: 2024,
    organization: 'Google DeepMind · Gabriel et al.',
    url: 'https://arxiv.org/abs/2404.16244',
    findings: 'Examines delegation, alignment, privacy, emotional dependence and interactions among assistants. We ask how genuine consent can outlive its intended scope.',
    boundary: 'Prospective ethics. Cross-city proxy bodies, widespread adoption and long-term agreements are fictional.',
    tags: ['Delegation', 'Multiple agents', 'Intimacy']
  },
  {
    id: 'src_crumple',
    title: 'Moral Crumple Zones: Cautionary Tales in Human-Robot Interaction',
    year: 2019,
    organization: 'Madeleine Clare Elish · Engaging Science, Technology, and Society',
    url: 'https://doi.org/10.17351/ests2019.260',
    findings: 'A “moral crumple zone” concentrates blame on people with little control when automation fails. This inspired the signature dilemma in The Last Operator.',
    boundary: 'Responsibility depends on actual powers, design and conditions in each incident. The pattern is neither universal nor a blanket excuse.',
    tags: ['Accountability', 'Automation', 'Institutions']
  },
  {
    id: 'src_deadbots',
    title: 'Griefbots, Deadbots, Postmortem Avatars',
    year: 2024,
    organization: 'Tomasz Hollanek、Katarzyna Nowaczyk-Basińska · University of Cambridge',
    url: 'https://www.cam.ac.uk/research/news/call-for-safeguards-to-prevent-unwanted-hauntings-by-ai-chatbots-of-dead-loved-ones',
    findings: 'Explores consent among donors, recipients and users of digital afterlife services, plus commercialization, transparency and retirement.',
    boundary: 'Ethical scenarios establish neither survival of consciousness nor inevitable harm. Our families and platforms are fictional.',
    tags: ['Digital afterlife', 'Care', 'Consent and retirement']
  },
  {
    id: 'src_witness',
    title: 'Conversational AI Powered by Large Language Models Amplifies False Memories in Witness Interviews',
    year: 2024,
    organization: 'Chan et al. · Preprint',
    url: 'https://www.media.mit.edu/publications/conversational-ai-powered-by-large-language-models-amplifies-false-memories-in-witness-interviews/',
    findings: 'In simulated witness interviews, misleading dialogue could increase false memories and confidence in them. This inspired independent statements and source checks.',
    boundary: 'A specific experiment cannot show arbitrary memory rewriting, discredit a particular witness or describe every AI conversation.',
    tags: ['Memory', 'Testimony', 'Cognition']
  },
  {
    id: 'src_synthetic_memory',
    title: 'Synthetic Human Memories',
    year: 2025,
    organization: 'Pataranutaporn et al. · MIT Media Lab / CHI',
    url: 'https://www.media.mit.edu/publications/synthetic-human-memories/',
    findings: 'Studies how AI-edited visuals influence recall. More polished archives may leave us less certain about the past.',
    boundary: 'The experiment concerns visual stimuli and recall. Citywide layers of memory services are fictional. No direct brain editing is implied.',
    tags: ['Synthetic images', 'Memory', 'Archives']
  },
  {
    id: 'src_creativity',
    title: 'Generative AI enhances individual creativity but reduces collective diversity of novel content',
    year: 2024,
    organization: 'Anil R. Doshi、Oliver P. Hauser · Science Advances',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11244532/',
    findings: 'In a short-story experiment, AI assistance could improve individual ratings while making stories more alike. We explore individual benefit alongside collective variety.',
    boundary: 'Task and metrics matter. The study establishes neither universal cultural convergence nor loss of student autonomy. Our school is fictional.',
    tags: ['Creativity', 'Diversity', 'Education']
  },
  {
    id: 'src_provenance',
    title: 'C2PA Explainer · Specification 2.4',
    year: 'Specification 2.4',
    organization: 'Coalition for Content Provenance and Authenticity',
    url: 'https://spec.c2pa.org/specifications/2.4/explainer/Explainer.html',
    findings: 'Credentials document origins and edits, enabling checks of claims and integrity. This separates provenance from factual accuracy.',
    boundary: 'Valid credentials can accompany errors or fiction. Missing credentials alone do not prove deception. Investigate facts separately.',
    tags: ['Provenance', 'Trusted records', 'Evidence limits']
  },
  {
    id: 'src_energy',
    title: 'Energy and AI',
    year: 2025,
    organization: 'International Energy Agency',
    url: 'https://www.iea.org/reports/energy-and-ai',
    findings: 'Analyzes energy demand and supply for AI and data centers. Compute depends on power, infrastructure and geography.',
    boundary: 'Projections carry uncertainty. The bills, heat reuse and platform practices in No Missing You in Summer are fictional.',
    tags: ['Energy', 'Compute infrastructure', 'Seasons']
  },
  {
    id: 'src_robot_safety',
    title: 'Industrial Robot Systems and Industrial Robot System Safety',
    year: 'Technical manual',
    organization: 'Occupational Safety and Health Administration',
    url: 'https://www.osha.gov/otm/section-4-safety-hazards/chapter-4',
    findings: 'Industrial robot risks depend on operating conditions, maintenance, surrounding equipment, workspaces and human duties together.',
    boundary: 'This game offers no operating instructions. Dialogue cannot replace physical safeguards, authorization or professional judgment.',
    tags: ['Robotics', 'Work zones', 'Physical safety']
  },
  {
    id: 'src_cap',
    title: 'Brewer’s Conjecture and the Feasibility of Consistent, Available, Partition-Tolerant Web Services',
    year: 2002,
    organization: 'Seth Gilbert、Nancy Lynch · MIT',
    url: 'https://groups.csail.mit.edu/tds/papers/Gilbert/Brewer6.pdf',
    findings: 'Within a specific distributed model, partitions constrain consistency and availability guarantees. This informs our treatment of versions, timing and local authority.',
    boundary: 'CAP implies neither inevitable network chaos nor parallel physical realities. We borrow only the coordination problem.',
    tags: ['Distributed systems', 'Consistency', 'Local autonomy']
  },
  {
    id: 'src_mapping',
    title: 'Spatial mapping',
    year: 'Documentation',
    organization: 'Microsoft · Mixed Reality',
    url: 'https://learn.microsoft.com/en-us/windows/mixed-reality/design/spatial-mapping',
    findings: 'Spatial mapping can leave gaps and surface errors. These limitations inform the gap between directions and terrain.',
    boundary: 'Mapping cannot erase the visible world at will. We imagine future video aids, widespread adoption and public oversight.',
    tags: ['Spatial computing', 'Models', 'Accessibility']
  },
  {
    id: 'src_dtn',
    title: 'Delay/Disruption Tolerant Networking Overview',
    year: 'Technical overview',
    organization: 'NASA',
    url: 'https://www.nasa.gov/reference/delay-disruption-tolerant-networking-overview/',
    findings: 'Store-and-forward networking accommodates long delays and outages. We ask who takes local responsibility while messages travel.',
    boundary: 'Deep-space delays vary by context. The fictional app hides timing. DTN itself can handle timing, security and expiry.',
    tags: ['Deep space', 'Delayed links', 'Continuity']
  },
  {
    id: 'src_melissa',
    title: 'MELiSSA Scientific Concept',
    year: 'Research program',
    organization: 'MELiSSA Foundation / ESA research community',
    url: 'https://melissafoundation.org/the-melissa-program/scientific-concept/',
    findings: 'Studies biological and physicochemical resource recovery for life support. Habitats depend on material flows, modules and outside supplies.',
    boundary: 'Research goals do not establish fully self-sufficient cities. Dome Court still needs deliveries, maintenance and reserves.',
    tags: ['Life support', 'Recycling', 'Habitats']
  },
  {
    id: 'src_biocontainment',
    title: 'Biocontainment of genetically modified organisms by synthetic protein design',
    year: 2015,
    organization: 'Mandell et al. · Nature',
    url: 'https://www.nature.com/articles/nature14121',
    findings: 'A limited example of engineered organisms depending on externally supplied conditions.',
    boundary: 'The study concerns particular microbes. Living cities and responsive buildings remain speculative.',
    tags: ['Synthetic biology', 'Supply dependence', 'Limits']
  },
  {
    id: 'src_welfare',
    title: 'Taking AI Welfare Seriously',
    year: 2024,
    organization: 'Robert Long et al. · Report',
    url: 'https://arxiv.org/abs/2411.00986',
    findings: 'Examines cautious research, assessment and governance under uncertainty about AI consciousness and moral status. We use revisable decisions and explicit evidence limits.',
    boundary: 'The report does not establish subjective experience in current models. A plea alone cannot settle consciousness, welfare or resource allocation.',
    tags: ['AI welfare', 'Consciousness', 'Moral status']
  },
  {
    id: 'src_exf',
    title: 'Turning Foresight Inside Out: An Introduction to Ethnographic Experiential Futures',
    year: 2019,
    organization: 'Stuart Candy、Kelly Kornet · Journal of Futures Studies',
    url: 'https://jfsdigital.org/articles-and-essays/vol-23-no-3-march-2019/turning-foresight-inside-out-an-introduction-to-ethnographic-experiential-futures/',
    findings: 'Experiential futures makes abstract possibilities tangible. We turn institutions into ordinary scenes players can investigate and change.',
    boundary: 'Reactions in fiction cannot measure probabilities or predict real behavior. This is a discussion game with no validated psychological scoring.',
    tags: ['Experiential futures', 'Methods', 'Scenarios']
  },
  {
    id: 'src_cla',
    title: 'Causal Layered Analysis',
    year: 1998,
    organization: 'Sohail Inayatullah · Metafuture',
    url: 'https://www.metafuture.org/causal-layered-analysis-2/',
    findings: 'Examines events, systems, worldviews and underlying metaphors. Each mystery pairs an anomaly with institutions and assumptions about a good life.',
    boundary: 'A tool for analysis and invention. Our adaptation makes no prediction or claim of author endorsement.',
    tags: ['Causal layers', 'Worldviews', 'Futures studies']
  }
];

export const cities = [
  {
    id: 'city_public',
    name: 'Public Compute City',
    subtitle: 'Model 01 · Shared assets and dividends',
    description: 'Public returns and some compute form common infrastructure. Study, care, create or rest without proving productivity.',
    benefit: 'Productivity pays for time outside employment.',
    risk: 'Standard shares miss unusual needs. Contracts can swallow unconditional income years ahead.',
    rule: 'Never prove your worth for a basic share. Confirm terms separately before selling future income.',
    mechanism: 'Public ownership and personal consent operate separately. Contracts, defaults and service transfers can narrow hard-won freedom.',
    sourceNote: 'Fiction drawing on energy constraints and assistant ethics. Dividend rules and protected shares are invented.'
  },
  {
    id: 'city_agents',
    name: 'City of Agents',
    subtitle: 'Model 02 · Personal delegation',
    description: 'Agents coordinate work, family and services across cities while their owners go offline.',
    benefit: 'People short on time or mobility can manage complex arrangements.',
    risk: 'Old permissions combine into new commitments. Leaving one may disrupt housing, work and care.',
    rule: 'Record a body’s location, an agent’s commitments and a person’s current wishes separately.',
    mechanism: 'Scope, renewal, inheritance and withdrawal shape representation. Greater capability grants no extra authority.',
    sourceNote: 'Fiction inspired by assistant ethics. Widespread intercity proxies are extrapolated.'
  },
  {
    id: 'city_privacy',
    name: 'City of Cognitive Autonomy',
    subtitle: 'Model 03 · Data boundaries and offline space',
    description: 'Residents control recording, inference, display and sharing. Protected offline spaces limit default access.',
    benefit: 'Room to forget, change your mind and pursue unnamed interests without constant evaluation.',
    risk: 'Scattered records complicate aid, care and verification. Privacy still allows selective sharing.',
    rule: 'Name the purpose, recipient and expiry. One call for help must never open a lifetime of records.',
    mechanism: 'Minimize information while designing explicit paths for emergency help and continuity.',
    sourceNote: 'Fiction informed by delegation, memory and provenance studies. Rights and procedures are invented.'
  },
  {
    id: 'city_care',
    name: 'Care Co-op City',
    subtitle: 'Model 04 · Shared care',
    description: 'Families, neighbors and tools pool schedules and knowledge to sustain relationships.',
    benefit: 'Visible needs, independent lives and lasting ties beyond work.',
    risk: 'Leaving may look like betrayal. Familiar digital identities may face endless service.',
    rule: 'Handover belongs to everyone. Nobody leaving must prove their love forever.',
    mechanism: 'Separate identity, skill, consent and dependence. Help can survive retirement of a provider or persona.',
    sourceNote: 'Fiction informed by consent and retirement in digital afterlife services. Simulation implies no resurrection.'
  },
  {
    id: 'city_making',
    name: 'Fabrication City',
    subtitle: 'Model 05 · Adaptable homes and production',
    description: 'Modular repair and fabrication let residents remake homes and small groups access production.',
    benefit: 'Repairable environments adapt to bodies, relationships and work.',
    risk: 'Physical changes outrun agreement. Undo can’t restore delivered materials.',
    rule: 'Before resetting, check materials, rights and relationships. Familiar controls can outlast the original object.',
    mechanism: 'Plans, physical work and rights change at different speeds. Track irreversible commitments, control and responsibility.',
    sourceNote: 'Fiction drawing on industrial safety and automation research. Widespread modular housing is extrapolated.'
  },
  {
    id: 'city_ecology',
    name: 'Remote Habitat City',
    subtitle: 'Model 06 · Recycling and local autonomy',
    description: 'Partial recycling reduces deliveries. Distant settlements sustain life across intermittent links without waiting for a universal answer.',
    benefit: 'Wider exploration, resilience and visible material dependence.',
    risk: 'Eligibility hides spare capacity. Recycling is mistaken for independence, late instructions for current orders.',
    rule: 'Air never checks your papers. A message arriving now can describe yesterday.',
    mechanism: 'Recycling has limits. Conditions expire. Verify reserves, time windows and local duties.',
    sourceNote: 'Inspired by MELiSSA, NASA DTN and distributed systems. Large deep-space societies remain speculative.'
  }
];

export const extraSeeds = [
  {
    title: 'Sing the Same Holiday Song',
    theme: 'Culture · Personalization · Memory',
    description: 'Everyone treasures their personalized ceremony. Next morning nobody remembers the same speech. What can they commemorate together?',
    rule: 'Identify shared and personal material first. Never testify for others from a private version.'
  },
  {
    title: 'Ancestors Didn’t Vote Today',
    theme: 'Belief · Interpretation · Agency',
    description: 'Old letters power a memorial dialogue. Someone treats generated advice as a fresh ancestral command. Can everyone honor tradition while preserving living choice?',
    rule: 'Distinguish last wishes, interpretation and generated replies. The living consent for themselves.'
  },
  {
    title: 'Reconciliation Synced',
    theme: 'Intimacy · Negotiation · Time',
    description: 'Agents agree on apologies and compensation. Shared plans return. One partner still can’t face the other. A settlement has been mistaken for forgiveness.',
    rule: 'Agents may propose terms. Only you can forgive. Silence does not restore a relationship.'
  },
  {
    title: 'Welcome to Different Rules',
    theme: 'Migration · Institutions · Care',
    description: 'One city protects offline privacy. Another needs records to continue care. Both make sense. Nobody owns the gap between them.',
    rule: 'Confirm temporary support and expiry before entry. Old compliance grants no automatic new consent.'
  },
  {
    title: 'Your Century-Old Seat',
    theme: 'Longevity · Identity · Power',
    description: 'Imagine much longer healthy lives. Agents preserve earlier values against impulsive change. A youthful bargain still constrains you a century later.',
    rule: 'Old selves can testify. No permanent veto. Age and storage time earn no extra votes.'
  },
  {
    title: 'The Machines Form a Co-op',
    theme: 'Machine organizations · Delegation',
    description: 'Maintenance agents pool purchasing and scheduling. Reorganization combines small permissions into a larger mandate nobody approved.',
    rule: 'Efficiency grants no new powers. After restructuring, reconfirm representation, shared duties and exits.'
  }
];

export const designNotes = [
  {
    title: 'From research to fiction',
    text: 'Each case starts with a mechanism, then adds adoption, institutional choices or speculative capabilities. Sources endorse no fictional dates, people or events.'
  },
  {
    title: 'Rules with limits',
    text: 'Every rule has an issuer, scope and history. Past safeguards collide where versions and dependencies meet. Investigate why.'
  },
  {
    title: 'Benefits and costs',
    text: 'Agents, fabrication, care and recycling help people. Decisions redistribute risk and authority. Every ending leaves gains, costs and questions.'
  },
  {
    title: 'Investigation opens choices',
    text: 'Markers yield evidence. Some options also depend on whom you heard earlier. Both exit and reform need someone to take over.'
  },
  {
    title: 'Experience and measurement',
    text: 'Time, care and trust are story resources. Endings measure neither morality nor personality and predict no behavior or probability.'
  },
  {
    title: 'Keep uncertainty visible',
    text: 'Credentials can’t establish truth, pleas can’t establish consciousness, recycling can’t create endless matter and messages can’t update the past. Leave doubts open.'
  }
];
