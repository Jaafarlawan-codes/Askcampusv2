export interface CategoryHighlight {
  title: string;
  detail: string;
}

export interface CategorySeoInfo {
  id: string;
  label: string;
  slug: string;
  path: string;
  title: string;
  description: string;
  subtitle: string;
  overview: string;
  highlights: CategoryHighlight[];
  samplePrompts: string[];
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export const SITE_ORIGIN = 'https://www.askcampus.online';

export const QA_CATEGORY_ROUTES: CategorySeoInfo[] = [
  {
    id: 'Computer Science',
    label: 'Computer Science',
    slug: 'computer-science',
    path: '/qa/computer-science',
    title: 'Computer Science Q&A & Algorithms Help | AskCampus',
    description: 'Ask and answer university Computer Science questions on algorithms, data structures, systems, and coding assignments with classmates.',
    subtitle: 'Algorithms, data structures, coding & systems',
    overview: 'Collaborate with verified CS classmates and TAs on asymptotic complexity, graph traversal, memory safety, SQL indexing, and distributed systems assignments.',
    highlights: [
      { title: 'Data Structures & Complexity', detail: 'Compare trees, heaps, hash tables, and amortized runtime proofs for core CS courses.' },
      { title: 'Operating Systems & Concurrency', detail: 'Debug mutex deadlocks, virtual memory paging, CPU scheduling, and POSIX threads.' },
      { title: 'Databases & Backend Engineering', detail: 'Normalize relational schemas, optimize B-tree queries, and trace API bottlenecks.' },
      { title: 'Algorithms & Exam Prep', detail: 'Break down dynamic programming recurrences, greedy invariants, and NP-completeness.' },
    ],
    samplePrompts: [
      'Why does amortized array resizing achieve O(1) push cost per element?',
      'How do you avoid priority inversion in real-time thread scheduling?',
      'When should a composite B-tree index order columns by selectivity vs. range predicates?',
    ],
  },
  {
    id: 'Mathematics',
    label: 'Mathematics',
    slug: 'mathematics',
    path: '/qa/mathematics',
    title: 'Mathematics Q&A & Calculus Help | AskCampus',
    description: 'Get verified peer explanations on calculus, linear algebra, probability, and discrete mathematics from students at your university.',
    subtitle: 'Calculus, linear algebra, statistics & proofs',
    overview: 'Work through step-by-step derivations in multivariable calculus, eigenvectors, discrete combinatorics, and mathematical statistics with peers taking the same syllabus.',
    highlights: [
      { title: 'Multivariable Calculus & Analysis', detail: 'Visualize gradients, surface integrals, Stokes theorem, and epsilon-delta convergence.' },
      { title: 'Linear Algebra & Matrices', detail: 'Master SVD, eigenvalues, orthogonal projections, and change-of-basis proofs.' },
      { title: 'Discrete Math & Combinatorics', detail: 'Practice mathematical induction, bijection arguments, and recurrence relations.' },
      { title: 'Probability & Inference', detail: 'Solve Bayes theorem problems, distributions, confidence intervals, and hypothesis tests.' },
    ],
    samplePrompts: [
      'What is the geometric intuition behind singular value decomposition (SVD)?',
      'How do you decide between ratio, root, and integral tests for infinite series?',
      'How do conditional expectations simplify multi-stage Markov probability problems?',
    ],
  },
  {
    id: 'Pre-Med & Biology',
    label: 'Pre-Med & Biology',
    slug: 'pre-med-biology',
    path: '/qa/pre-med-biology',
    title: 'Pre-Med & Biology Course Q&A | AskCampus',
    description: 'Collaborate on molecular biology, anatomy, biochemistry, and pre-med exam prep with fellow science students.',
    subtitle: 'Anatomy, biochemistry, genetics & lab prep',
    overview: 'Discuss metabolic pathways, cellular signaling, physiology mechanisms, and pre-med lab protocols alongside classmates preparing for midterms and MCAT modules.',
    highlights: [
      { title: 'Molecular & Cell Biology', detail: 'Trace transcription regulation, CRISPR mechanisms, and organelle transport pathways.' },
      { title: 'Metabolic Biochemistry', detail: 'Compare glycolysis, TCA cycle energetics, enzyme kinetics, and Lineweaver-Burk plots.' },
      { title: 'Anatomy & Physiology', detail: 'Review cardiac action potentials, renal filtration gradients, and neuroanatomy tracts.' },
      { title: 'Genetics & Lab Design', detail: 'Interpret linkage mapping, PCR gel assays, and Mendelian pedigree probabilities.' },
    ],
    samplePrompts: [
      'How do allosteric effectors shift hemoglobin oxygen binding curves vs. myoglobin?',
      'What distinguishes competitive from non-competitive enzyme inhibition on a kinetic plot?',
      'Why does loop of Henle countercurrent multiplication concentrate medullary osmolarity?',
    ],
  },
  {
    id: 'Engineering',
    label: 'Engineering',
    slug: 'engineering',
    path: '/qa/engineering',
    title: 'Engineering Homework & Course Q&A | AskCampus',
    description: 'Solve mechanical, electrical, civil, and software engineering coursework problems with verified campus peers.',
    subtitle: 'Circuits, mechanics, thermodynamics & CAD',
    overview: 'Get clear sign-convention checks, free-body diagram breakdowns, circuit Laplace transforms, and thermodynamic cycle tables from students in your engineering department.',
    highlights: [
      { title: 'Statics, Dynamics & Materials', detail: 'Verify shear-moment diagrams, Mohr circles, torsion formulas, and truss equilibrium.' },
      { title: 'Circuits & Signals', detail: 'Solve Thevenin equivalents, Bode phase margins, op-amp filters, and Fourier transforms.' },
      { title: 'Thermodynamics & Fluids', detail: 'Apply Rankine cycles, enthalpy tables, Bernoulli equations, and Reynolds scaling.' },
      { title: 'Control & CAD Lab Prep', detail: 'Tune PID root-locus stability and check tolerances for senior design prototypes.' },
    ],
    samplePrompts: [
      'How do you find the Thevenin equivalent resistance when dependent sources are present?',
      'When is incompressible Bernoulli flow invalid across a converging-diverging nozzle?',
      'How do you map s-plane poles to time-domain overshoot and settling time?',
    ],
  },
  {
    id: 'Business & Econ',
    label: 'Business & Econ',
    slug: 'business-econ',
    path: '/qa/business-econ',
    title: 'Business, Finance & Economics Q&A | AskCampus',
    description: 'Discuss microeconomics, macroeconomics, accounting, and corporate finance case studies with students in your program.',
    subtitle: 'Finance, accounting, micro & macroeconomics',
    overview: 'Break down DCF valuation models, managerial accounting variances, game theory Nash equilibria, and econometrics regressions with classmates in your school.',
    highlights: [
      { title: 'Micro & Game Theory', detail: 'Compute Cournot vs. Bertrand equilibria, consumer surplus, and elasticity shifts.' },
      { title: 'Macro & Monetary Policy', detail: 'Analyze IS-LM models, inflation expectations, and exchange-rate balance sheets.' },
      { title: 'Financial & Managerial Accounting', detail: 'Reconcile cash flow statements, FIFO/LIFO inventory effects, and break-even costing.' },
      { title: 'Corporate Finance & Econometrics', detail: 'Calculate WACC, CAPM beta adjustments, and instrumental variable regressions.' },
    ],
    samplePrompts: [
      'Why does deferred tax liability arise when book depreciation differs from tax MACRS?',
      'How do you unlever and relever beta across companies with different debt-to-equity ratios?',
      'What causes omitted variable bias in OLS wage-return regressions?',
    ],
  },
  {
    id: 'Physics & Chem',
    label: 'Physics & Chem',
    slug: 'physics-chem',
    path: '/qa/physics-chem',
    title: 'Physics & Chemistry Course Q&A | AskCampus',
    description: 'Get clear step-by-step answers on organic chemistry, electromagnetism, mechanics, and lab reports from classmates.',
    subtitle: 'Mechanics, organic chem & lab calculations',
    overview: 'Check arrow-pushing synthesis mechanisms, quantum orbitals, Maxwell equations, and titration error propagation with peers and TAs at your campus.',
    highlights: [
      { title: 'Classical Mechanics & Waves', detail: 'Set up Lagrangian coordinates, rotational inertia, and standing-wave boundary modes.' },
      { title: 'Electricity & Magnetism', detail: 'Apply Gauss law symmetry, Biot-Savart integrals, and Faraday induction loops.' },
      { title: 'General & Physical Chemistry', detail: 'Solve equilibrium ICE tables, Nernst potentials, and Gibbs spontaneity shifts.' },
      { title: 'Organic Chemistry & Spectroscopy', detail: 'Predict SN1/SN2/E1/E2 selectivity and assign H-NMR chemical shifts cleanly.' },
    ],
    samplePrompts: [
      'How do polar protic vs. polar aprotic solvents flip SN1/SN2 nucleophile reactivity?',
      'Why does Gaussian cylinder symmetry simplify infinite line charge field calculations?',
      'How do you distinguish an aldehyde from a ketone using IR and 13C-NMR peaks?',
    ],
  },
  {
    id: 'Humanities & Law',
    label: 'Humanities & Law',
    slug: 'humanities-law',
    path: '/qa/humanities-law',
    title: 'Humanities, Writing & Law Q&A | AskCampus',
    description: 'Exchange essay feedback, historical sources, and constitutional or legal coursework insights on AskCampus.',
    subtitle: 'Legal studies, literature, history & essays',
    overview: 'Sharpen thesis structure, primary-source historiography, ethical frameworks, and IRAC legal case briefs with seminar classmates at your university.',
    highlights: [
      { title: 'Legal Briefs & Case Law', detail: 'Structure IRAC issue statements, holdings, and constitutional scrutiny standards.' },
      { title: 'Academic Writing & Rhetoric', detail: 'Tighten thesis claims, counterarguments, and Chicago/APA/MLA scholarly citations.' },
      { title: 'History & Political Theory', detail: 'Contextualize archival sources and compare institutional governance theories.' },
      { title: 'Philosophy & Ethics Seminars', detail: 'Evaluate formal logic proofs alongside Kantian, utilitarian, and virtue ethics texts.' },
    ],
    samplePrompts: [
      'How do you frame a strong counter-thesis paragraph without weakening your central argument?',
      'What separates strict scrutiny from intermediate scrutiny in constitutional analysis?',
      'How should primary sources be weighed against secondary historiography in term papers?',
    ],
  },
  {
    id: 'Campus Life',
    label: 'Campus Life',
    slug: 'campus-life',
    path: '/qa/campus-life',
    title: 'Campus Life, Housing & Course Tips | AskCampus',
    description: 'Ask classmates about course registration, professors, dorm tips, campus libraries, and student life at your school.',
    subtitle: 'Registration, housing, professors & tips',
    overview: 'Navigate class registration add/drop windows, quietest late-night study halls, campus dining hacks, housing sublets, and freshman orientation tips directly from peers on your campus.',
    highlights: [
      { title: 'Course Selection & Electives', detail: 'Check prerequisite pacing, lab workload balances, and exam schedules before add/drop closes.' },
      { title: 'Housing & Dorm Setup', detail: 'Compare residence halls, commuter routes, and move-in checklists with upperclassmen.' },
      { title: 'Campus Libraries & Study Spots', detail: 'Find reservable group booths, 24-hour quiet floors, and printing stations on campus.' },
      { title: 'Internships & Student Clubs', detail: 'Connect with undergraduate research labs, hackathons, and pre-professional societies.' },
    ],
    samplePrompts: [
      'Which campus library floors stay open past midnight with power outlets at every desk?',
      'How many lab credits should first-year STEM students pair with core writing seminars?',
      'What are the safest and busiest daytime pickup spots on campus for marketplace trades?',
    ],
  },
];

export const MARKETPLACE_CATEGORY_ROUTES: CategorySeoInfo[] = [
  {
    id: 'textbooks',
    label: 'Textbooks',
    slug: 'textbooks',
    path: '/marketplace/textbooks',
    title: 'Used Textbooks – Campus Marketplace | AskCampus',
    description: 'Buy and sell affordable used university textbooks directly with classmates on your campus in your local currency.',
    subtitle: 'Course textbooks & semester editions',
    overview: 'Save 40–75% off campus bookstore prices by buying course-tagged textbooks directly from upperclassmen at your school, with AI fair-price checks and verified seller ratings.',
    highlights: [
      { title: 'ISBN & Edition Matching', detail: 'Verify exact course codes and professor-required editions before meeting on campus.' },
      { title: 'Local-Currency Direct Pay', detail: 'Pay zero platform fees—pay classmates directly in your local currency with receipt proof.' },
      { title: 'Reputation-Ranked Sellers', detail: 'Spot sellers with top Reputation Rates and Fast Responder or Verified Student badges.' },
      { title: 'Condition Transparency', detail: 'Filter clean vs. highlighted copies with real photos uploaded by the selling student.' },
    ],
    samplePrompts: [
      'Check whether your syllabus accepts international or previous editions before buying.',
      'Compare your copy against the AI Price Advisor fair-resale range before listing.',
      'Meet at your university student union or library lobby to inspect bindings in person.',
    ],
  },
  {
    id: 'electronics',
    label: 'Calculators & Tech',
    slug: 'calculators-tech',
    path: '/marketplace/calculators-tech',
    title: 'Student Calculators & Tech – Campus Marketplace | AskCampus',
    description: 'Find scientific calculators, laptops, tablets, and study electronics sold by verified students at your school.',
    subtitle: 'Graphing calculators, laptops & accessories',
    overview: 'Pick up exam-approved graphing calculators, iPads, styluses, USB-C hubs, and engineering laptops from graduating students on your campus.',
    highlights: [
      { title: 'Exam-Approved Calculators', detail: 'Find TI-84 Plus CE, Casio fx-991EX, and HP Prime units ready for math & STEM exams.' },
      { title: 'Laptops & Tablets', detail: 'Inspect battery health, chargers, and screen condition face-to-face before paying.' },
      { title: 'Course Adapters & Monitors', detail: 'Grab HDMI dongles, mechanical keyboards, and dorm desk monitors without shipping delays.' },
      { title: 'Seller Review History', detail: 'Review 1–5 star ratings and Item As Described tags from past student buyers.' },
    ],
    samplePrompts: [
      'Test calculator screen contrast and reset exam memory mode during campus handoff.',
      'Confirm charger wattage and battery cycle count on used student laptops.',
      'Use direct transfer receipt confirmation so both buyer and seller have timestamped proof.',
    ],
  },
  {
    id: 'lab_supplies',
    label: 'Lab Kits & Gear',
    slug: 'lab-kits-gear',
    path: '/marketplace/lab-kits-gear',
    title: 'Lab Kits, Coats & Gear – Campus Marketplace | AskCampus',
    description: 'Get lab coats, safety goggles, dissection kits, and engineering hardware locally on your campus.',
    subtitle: 'Lab coats, goggles, kits & hardware',
    overview: 'Source single-semester biology, chemistry, and electrical engineering lab kits locally from students who just completed the course.',
    highlights: [
      { title: 'Lab Coats & ANSI Goggles', detail: 'Find clean department-approved coats and splash goggles at student-friendly prices.' },
      { title: 'Microcontrollers & Breadboards', detail: 'Buy Arduino, Raspberry Pi, multimeters, and sensor kits used in ECE/ME labs.' },
      { title: 'Organic Chem Model Sets', detail: 'Pick up complete molecular modeling kits and glassware bundles before week one.' },
      { title: 'Pre-Med & Nursing Instruments', detail: 'Get dissection tools, stethoscopes, and scrubs from upper-year peers.' },
    ],
    samplePrompts: [
      'Count all multimeter probes, jumper wires, and kit components before finalizing.',
      'Check department size and fabric safety standards on second-hand chemistry lab coats.',
      'Rate honest gear sellers 1–5 stars after handoff to boost trusted peers on campus.',
    ],
  },
  {
    id: 'notes_guides',
    label: 'Past Exams & Notes',
    slug: 'past-exams-notes',
    path: '/marketplace/past-exams-notes',
    title: 'Past Exams & Study Guides – Campus Marketplace | AskCampus',
    description: 'Browse printed study packets, course binders, and past exam prep materials from classmates.',
    subtitle: 'Course binders, packets & study guides',
    overview: 'Find neatly organized printed course readers, bound lab manuals, formula sheets, and authorized exam prep workbooks from peers who excelled in the class.',
    highlights: [
      { title: 'Printed Course Readers', detail: 'Grab bound department lecture packets without waiting in campus print-shop lines.' },
      { title: 'Annotated Formula Binders', detail: 'Review organized chapter summaries, flashcards, and worked practice problem sets.' },
      { title: 'Course-Code Tagged', detail: 'Search listings by exact department prefix so materials match your professor’s sequence.' },
      { title: 'Reputation-Backed Quality', detail: 'Choose sellers consistently rated helpful and accurate by fellow students.' },
    ],
    samplePrompts: [
      'Confirm lecture packet semester dates match the current syllabus outline.',
      'Check that practice workbooks are unmarked or cleanly erasable before purchase.',
      'Pair study packets with an AskCampus Study Group to quiz through mock midterms.',
    ],
  },
  {
    id: 'dorm_living',
    label: 'Dorm & Living',
    slug: 'dorm-living',
    path: '/marketplace/dorm-living',
    title: 'Dorm Gear & Student Essentials – Campus Marketplace | AskCampus',
    description: 'Buy and sell desk lamps, mini-fridges, bedding, and student apartment gear right on campus.',
    subtitle: 'Desk lamps, organizers & dorm gear',
    overview: 'Furnish your dorm room or student apartment affordably during move-in and move-out weeks with pickup steps away from your residence hall.',
    highlights: [
      { title: 'Compact Dorm Appliances', detail: 'Find electric kettles, fans, desk lamps, and mini-fridges within walking distance.' },
      { title: 'Desk Chairs & Storage', detail: 'Save on rolling carts, ergonomic cushions, bookshelves, and under-bed organizers.' },
      { title: 'Move-Out Deals', detail: 'List bulky items cleanly at the end of semester instead of hauling them home.' },
      { title: 'Same-Campus Pickup', detail: 'Coordinate quick lobby or quad meetups with verified classmates.' },
    ],
    samplePrompts: [
      'Check university dorm wattage rules before picking up heaters or kettles.',
      'Inspect cords and plug-in functionality at a residence hall common-area outlet.',
      'Bundle multiple dorm essentials with a single negotiable local-currency offer.',
    ],
  },
  {
    id: 'other',
    label: 'Other Materials',
    slug: 'other-materials',
    path: '/marketplace/other-materials',
    title: 'Other Campus Supplies – Campus Marketplace | AskCampus',
    description: 'Explore backpacks, art supplies, stationery, and miscellaneous university gear from verified students.',
    subtitle: 'Backpacks, art kits & campus supplies',
    overview: 'Discover architecture drafting tubes, studio art portfolios, laptop backpacks, bikes, and campus essentials listed by fellow students at your university.',
    highlights: [
      { title: 'Architecture & Studio Kits', detail: 'Buy cutting mats, drafting rulers, sketchbooks, and portfolio cases locally.' },
      { title: 'Campus Commute Gear', detail: 'Pick up bike U-locks, waterproof backpacks, and umbrella packs from peers.' },
      { title: 'Event & Graduation Wear', detail: 'Exchange gently used academic gowns, blazers, and career-fair attire.' },
      { title: 'Direct Peer Negotiation', detail: 'Message sellers directly in-app to agree on price and pickup timing.' },
    ],
    samplePrompts: [
      'Filter by Negotiable Only when bundling multiple supplies for a semester discount.',
      'Check Most Recommended Sellers to prioritize peers with verified 100% handoff scores.',
      'Confirm transfer receipt inside AskCampus chat before completing pickup.',
    ],
  },
];

export interface ParsedAppRoute {
  tab: 'questions' | 'marketplace' | 'studygroups' | 'copilot' | 'saved' | 'profile';
  questionCategory?: string;
  marketCategory?: string;
  seoTitle: string;
  seoDescription: string;
  canonicalPath: string;
  activeLabel?: string;
  categoryInfo?: CategorySeoInfo;
  breadcrumbs: BreadcrumbItem[];
}

export function resolveRouteFromPath(pathname: string): ParsedAppRoute {
  const cleanPath = (pathname || '/').replace(/\/+$/, '') || '/';

  if (cleanPath === '/') {
    return {
      tab: 'questions',
      seoTitle: 'AskCampus – University Q&A, Study Groups & Campus Marketplace',
      seoDescription: 'The university student app connecting verified classmates at your school. Ask academic questions, organize study groups, and buy or sell textbooks in your local currency.',
      canonicalPath: '/',
      breadcrumbs: [{ name: 'AskCampus', path: '/' }],
    };
  }

  if (cleanPath === '/qa') {
    return {
      tab: 'questions',
      questionCategory: 'All Subjects',
      seoTitle: 'Academic Q&A Forum – All Subjects | AskCampus',
      seoDescription: 'Browse and ask university coursework questions across Computer Science, Mathematics, Engineering, Pre-Med, Business, and Campus Life.',
      canonicalPath: '/qa',
      activeLabel: 'Academic Q&A Forum',
      breadcrumbs: [
        { name: 'AskCampus', path: '/' },
        { name: 'Academic Q&A', path: '/qa' },
      ],
    };
  }

  if (cleanPath.startsWith('/qa/')) {
    const slug = cleanPath.replace('/qa/', '');
    const match = QA_CATEGORY_ROUTES.find((c) => c.slug === slug);
    if (match) {
      return {
        tab: 'questions',
        questionCategory: match.id,
        seoTitle: match.title,
        seoDescription: match.description,
        canonicalPath: match.path,
        activeLabel: `${match.label} Q&A`,
        categoryInfo: match,
        breadcrumbs: [
          { name: 'AskCampus', path: '/' },
          { name: 'Academic Q&A', path: '/qa' },
          { name: match.label, path: match.path },
        ],
      };
    }
  }

  if (cleanPath === '/marketplace') {
    return {
      tab: 'marketplace',
      marketCategory: 'all',
      seoTitle: 'Campus Marketplace – Textbooks, Tech & Gear | AskCampus',
      seoDescription: 'Buy and sell textbooks, calculators, lab kits, notes, and dorm essentials with verified students on your campus.',
      canonicalPath: '/marketplace',
      activeLabel: 'Campus Marketplace',
      breadcrumbs: [
        { name: 'AskCampus', path: '/' },
        { name: 'Campus Marketplace', path: '/marketplace' },
      ],
    };
  }

  if (cleanPath.startsWith('/marketplace/')) {
    const slug = cleanPath.replace('/marketplace/', '');
    const match = MARKETPLACE_CATEGORY_ROUTES.find((c) => c.slug === slug);
    if (match) {
      return {
        tab: 'marketplace',
        marketCategory: match.id,
        seoTitle: match.title,
        seoDescription: match.description,
        canonicalPath: match.path,
        activeLabel: `${match.label} Marketplace`,
        categoryInfo: match,
        breadcrumbs: [
          { name: 'AskCampus', path: '/' },
          { name: 'Campus Marketplace', path: '/marketplace' },
          { name: match.label, path: match.path },
        ],
      };
    }
  }

  if (cleanPath === '/study-groups') {
    return {
      tab: 'studygroups',
      seoTitle: 'University Study Groups & Exam Cram Sessions | AskCampus',
      seoDescription: 'Join or host campus study groups, library cram sessions, and course prep teams with fellow students.',
      canonicalPath: '/study-groups',
      activeLabel: 'Study Groups',
      breadcrumbs: [
        { name: 'AskCampus', path: '/' },
        { name: 'Study Groups', path: '/study-groups' },
      ],
    };
  }

  if (cleanPath === '/ai-copilot') {
    return {
      tab: 'copilot',
      seoTitle: 'AI Study Copilot & Textbook Price Advisor | AskCampus',
      seoDescription: 'Get step-by-step academic concept breakdowns, practice quiz checks, and local-currency textbook price appraisals.',
      canonicalPath: '/ai-copilot',
      activeLabel: 'AI Study Copilot',
      breadcrumbs: [
        { name: 'AskCampus', path: '/' },
        { name: 'AI Study Copilot', path: '/ai-copilot' },
      ],
    };
  }

  return {
    tab: 'questions',
    seoTitle: 'AskCampus – University Q&A, Study Groups & Campus Marketplace',
    seoDescription: 'The university student app connecting verified classmates at your school. Ask academic questions, organize study groups, and buy or sell textbooks in your local currency.',
    canonicalPath: '/',
    breadcrumbs: [{ name: 'AskCampus', path: '/' }],
  };
}

export function buildPathForState(
  tab: 'questions' | 'marketplace' | 'studygroups' | 'copilot' | 'saved' | 'profile',
  questionCategory: string,
  marketCategory: string
): ParsedAppRoute {
  if (tab === 'questions') {
    if (questionCategory && questionCategory !== 'All Subjects') {
      const match = QA_CATEGORY_ROUTES.find((c) => c.id === questionCategory);
      if (match) return resolveRouteFromPath(match.path);
    }
    return resolveRouteFromPath('/qa');
  }
  if (tab === 'marketplace') {
    if (marketCategory && marketCategory !== 'all') {
      const match = MARKETPLACE_CATEGORY_ROUTES.find((c) => c.id === marketCategory);
      if (match) return resolveRouteFromPath(match.path);
    }
    return resolveRouteFromPath('/marketplace');
  }
  if (tab === 'studygroups') return resolveRouteFromPath('/study-groups');
  if (tab === 'copilot') return resolveRouteFromPath('/ai-copilot');
  return resolveRouteFromPath('/');
}

export function applySeoMetadata(route: ParsedAppRoute) {
  if (typeof document === 'undefined') return;
  document.title = route.seoTitle;

  const setMeta = (selector: string, content: string) => {
    const el = document.querySelector(selector);
    if (el) el.setAttribute('content', content);
  };

  setMeta('meta[name="description"]', route.seoDescription);
  setMeta('meta[property="og:title"]', route.seoTitle);
  setMeta('meta[property="og:description"]', route.seoDescription);
  setMeta('meta[property="og:url"]', `${SITE_ORIGIN}${route.canonicalPath}`);
  setMeta('meta[name="twitter:title"]', route.seoTitle);
  setMeta('meta[name="twitter:description"]', route.seoDescription);

  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) {
    canonical.setAttribute('href', `${SITE_ORIGIN}${route.canonicalPath}`);
  }
}
