const commons = "https://thumb.wikimedia.org/wikipedia/commons/thumb";

export const profile = {
  name: "HEO JI YOU",
  koreanName: "허지유",
  age: "18",
  position: "BRAND MARKETER",
  location: "SOUTH KOREA",
  interest: "BRANDING & CREATIVE MARKETING",
  focus: "DIGITAL BRAND EXPERIENCE",
};

export const images = {
  hero: `${commons}/7/73/Lamborghini_Huracan_STO_yellow_1.jpg/1920px-Lamborghini_Huracan_STO_yellow_1.jpg`,
  beyondLimits: `${commons}/2/29/Lamborghini_Huracan_STO_yellow.jpg/1920px-Lamborghini_Huracan_STO_yellow.jpg`,
  ownTheMoment: `${commons}/6/61/Lamborghini_Huracan_EVO_Fluo_Capsule.jpg/1920px-Lamborghini_Huracan_EVO_Fluo_Capsule.jpg`,
  futureIsYours: `${commons}/d/d9/2023_Lamborghini_Huracan_Sterrato_Yellow.jpg/1920px-2023_Lamborghini_Huracan_Sterrato_Yellow.jpg`,
  architecture: `${commons}/0/0b/Neuss_%28DE%29%2C_Raketenstation_Hombroich%2C_Langen_Foundation_--_2014_--_7404.jpg/1920px-Neuss_%28DE%29%2C_Raketenstation_Hombroich%2C_Langen_Foundation_--_2014_--_7404.jpg`,
  yellowRear: `${commons}/9/9f/2022_Lamborghini_Huracan_STO_yellow_rear.jpg/1920px-2022_Lamborghini_Huracan_STO_yellow_rear.jpg`,
  blueTecnica: `${commons}/6/61/Lamborghini_Hurac%C3%A1n_Tecnica_1X7A7430.jpg/1920px-Lamborghini_Hurac%C3%A1n_Tecnica_1X7A7430.jpg`,
  orangeSto: `${commons}/6/68/Lamborghini_Huracan_STO_1X7A0297.jpg/1920px-Lamborghini_Huracan_STO_1X7A0297.jpg`,
};

export const projects = [
  {
    number: "01",
    slug: "beyond-limits",
    name: "LAMBORGHINI",
    title: "BEYOND LIMITS",
    category: "GLOBAL BRAND CAMPAIGN CONCEPT",
    description:
      "한계를 넘어서는 도전 정신과 혁신성을 중심으로 람보르기니의 브랜드 가치를 표현하는 글로벌 캠페인 기획.",
    keyMessage: "LIMITS EXIST TO BE BROKEN.",
    image: images.beyondLimits,
    imageAlt: "Yellow Lamborghini Huracán STO, a visual reference for Beyond Limits",
    tags: ["PERFORMANCE", "BRAND FILM", "BOLD MOVEMENT"],
    overview:
      "A speculative global campaign concept about the instant a driver chooses to move past the expected. The idea translates Lamborghini’s extreme-performance character into a personal story of ambition.",
    background:
      "In a category full of speed claims and technical language, performance can become difficult to distinguish. This concept looks beyond horsepower and frames progress as a mindset people can recognize in their own lives.",
    objective:
      "Build an emotionally resonant campaign platform that connects the car’s engineering ambition with the audience’s desire to challenge self-imposed limits.",
    audience:
      "Automotive enthusiasts and ambitious, design-conscious adults who see performance as a point of view—not only a specification.",
    insight:
      "The most meaningful limit is often the one we quietly accept before anyone else can challenge it.",
    strategy:
      "Make the decision to go further the hero. Let the vehicle express that choice through purposeful movement, tactile detail, and a confident visual language.",
    concept:
      "BEYOND LIMITS turns a single threshold into a visual journey: a yellow line begins as a boundary, then becomes the road forward.",
    execution: [
      "Hero film: a restrained opening builds into a decisive acceleration sequence.",
      "Editorial cut-downs: short, detail-led chapters designed for digital placements.",
      "Participation prompt: invite audiences to define a personal limit they are ready to move beyond.",
    ],
    contentDirection:
      "High-contrast night photography, precise sound design, restrained copy, and a single Lamborghini-yellow visual thread.",
    impact:
      "Expected concept impact: a more human performance story, a repeatable visual device, and a conversation about ambition. No campaign was produced or measured.",
    gallery: [
      { src: images.beyondLimits, alt: "Yellow Lamborghini Huracán STO in an automotive setting" },
      { src: images.yellowRear, alt: "Rear view of a yellow Lamborghini Huracán STO" },
      { src: images.orangeSto, alt: "Lamborghini Huracán STO detail reference" },
    ],
  },
  {
    number: "02",
    slug: "own-the-moment",
    name: "LAMBORGHINI",
    title: "OWN THE MOMENT",
    category: "DIGITAL & SOCIAL MEDIA CAMPAIGN CONCEPT",
    description:
      "젊은 세대의 자기표현과 개성을 브랜드 이미지에 연결하는 디지털 마케팅 캠페인 기획.",
    keyMessage: "YOUR MOMENT. YOUR RULES.",
    image: images.ownTheMoment,
    imageAlt: "Yellow Lamborghini Huracán EVO Fluo Capsule, a visual reference for Own the Moment",
    tags: ["SELF-EXPRESSION", "SOCIAL", "COMMUNITY"],
    overview:
      "A speculative social-first campaign that celebrates the moment people choose their own direction, connecting individual expression with an unmistakable automotive point of view.",
    background:
      "Young audiences create and curate identity in public. Automotive brands can join that conversation with more than product shots by making room for the people and moments around the machine.",
    objective:
      "Imagine a participatory digital platform that makes personal expression the entry point to an automotive brand story.",
    audience:
      "Digitally native, style-aware young adults interested in design, culture, and experiences that feel authored rather than assigned.",
    insight:
      "A defining moment feels powerful because it belongs to you—not because someone else says it should matter.",
    strategy:
      "Shift the spotlight from a perfect pose to a personal point of view. Give the audience a flexible campaign prompt, then curate responses around a consistent visual signature.",
    concept:
      "OWN THE MOMENT pairs a personal rule with a decisive frame: the car is present, but the person owns the story.",
    execution: [
      "Creator-led short-form films built around one individual rule or ritual.",
      "A social prompt that invites a distinctive frame, caption, or sound—not a forced product endorsement.",
      "An editorial collection that connects selected community stories into one campaign world.",
    ],
    contentDirection:
      "Direct flash, close crops, candid movement, and bold typography; keep layouts expressive while the yellow accent unifies each story.",
    impact:
      "Expected concept impact: richer audience participation and a more personal social voice. No creators were commissioned and no results are claimed.",
    gallery: [
      { src: images.ownTheMoment, alt: "Yellow Lamborghini Huracán EVO Fluo Capsule" },
      { src: images.blueTecnica, alt: "Blue Lamborghini Huracán Tecnica, an editorial color contrast reference" },
      { src: images.yellowRear, alt: "Yellow Lamborghini Huracán STO, rear design detail" },
    ],
  },
  {
    number: "03",
    slug: "the-future-is-yours",
    name: "LAMBORGHINI",
    title: "THE FUTURE IS YOURS",
    category: "FUTURE BRAND EXPERIENCE CONCEPT",
    description:
      "미래 기술과 프리미엄 라이프스타일을 연결하는 브랜드 경험 캠페인 기획.",
    keyMessage: "THE FUTURE IS NOT WAITING.",
    image: images.futureIsYours,
    imageAlt: "Yellow Lamborghini Huracán Sterrato, a visual reference for The Future Is Yours",
    tags: ["FUTURE MOBILITY", "EXPERIENCE", "DIGITAL"],
    overview:
      "A speculative brand-experience concept that makes the future feel tangible through a sequence of design, sound, and interactive moments.",
    background:
      "Future-facing automotive communication often relies on abstract technology language. This concept translates progress into sensory cues and choices visitors can explore at their own pace.",
    objective:
      "Create a premium, modular experience that makes innovation approachable without losing the drama and precision of the brand world.",
    audience:
      "Curious, design-minded audiences who want to understand how emerging technology could change the feeling of movement and everyday life.",
    insight:
      "The future becomes desirable when people can imagine their place in it.",
    strategy:
      "Move from observation to participation: reveal a future-facing idea through a sequence of spaces, then let each visitor shape a personal final scene.",
    concept:
      "THE FUTURE IS YOURS is an invitation to step inside a possibility—not a prediction about a production vehicle or a confirmed product.",
    execution: [
      "A digital-first teaser introduces a luminous, architectural campaign world.",
      "An imagined pop-up journey uses responsive light and directional sound to reveal each chapter.",
      "A personal closing portrait or motion graphic creates a shareable takeaway.",
    ],
    contentDirection:
      "Architectural shadow, reflective surfaces, precise motion graphics, and warm yellow light against deep black.",
    impact:
      "Expected concept impact: a memorable innovation narrative and a flexible experience system. This is a design study, not a built installation.",
    gallery: [
      { src: images.futureIsYours, alt: "Yellow Lamborghini Huracán Sterrato" },
      { src: images.orangeSto, alt: "Lamborghini Huracán STO in a dramatic setting" },
      { src: images.ownTheMoment, alt: "Yellow Lamborghini Huracán EVO Fluo Capsule" },
    ],
  },
];

export const awards = [
  { year: "2025", title: "GLOBAL CREATIVE MARKETING AWARDS", distinction: "GRAND PRIZE" },
  { year: "2025", title: "INTERNATIONAL BRAND STRATEGY CONTEST", distinction: "EXCELLENCE AWARD" },
  { year: "2024", title: "FUTURE MARKETER CHALLENGE", distinction: "BEST CREATIVE AWARD" },
  { year: "2024", title: "YOUTH DIGITAL CAMPAIGN AWARDS", distinction: "INNOVATION AWARD" },
];

export const interests = [
  "LUXURY BRAND RESEARCH",
  "AUTOMOTIVE BRAND ANALYSIS",
  "DIGITAL CAMPAIGN PLANNING",
  "CREATIVE CONTENT DEVELOPMENT",
  "SOCIAL MEDIA TRENDS",
  "CONSUMER EXPERIENCE",
];

export const process = [
  { number: "01", title: "DISCOVER", description: "브랜드와 시장을 관찰하고 의미 있는 단서를 찾습니다." },
  { number: "02", title: "DEFINE", description: "핵심 문제와 도달하고 싶은 목표를 명확히 합니다." },
  { number: "03", title: "CREATE", description: "전략을 사람들이 기억할 크리에이티브로 구체화합니다." },
  { number: "04", title: "CONNECT", description: "브랜드의 이야기와 사람들의 삶을 연결합니다." },
];

export const skills = [
  ["BRAND STRATEGY", "브랜드 정체성과 포지셔닝을 기획합니다."],
  ["CREATIVE DIRECTION", "브랜드 비주얼과 크리에이티브 방향을 설정합니다."],
  ["DIGITAL MARKETING", "디지털 채널을 중심으로 마케팅 전략을 구상합니다."],
  ["SOCIAL MEDIA MARKETING", "SNS 콘텐츠와 채널 아이디어를 기획합니다."],
  ["CONTENT PLANNING", "목적과 맥락에 맞는 콘텐츠를 설계합니다."],
  ["VISUAL STORYTELLING", "시각적인 언어로 브랜드 메시지를 전달합니다."],
];

export const tools = [
  { category: "DESIGN", names: "Adobe Photoshop · Adobe Illustrator · Figma" },
  { category: "VIDEO", names: "Adobe Premiere Pro · Adobe After Effects" },
  { category: "MARKETING", names: "Social Media Platforms · Marketing Analytics" },
];

export const archive = [
  { src: images.hero, alt: "Yellow Lamborghini Huracán STO, full exterior view", label: "01 / FORM & FORCE", shape: "archive-wide" },
  { src: images.ownTheMoment, alt: "Yellow Lamborghini Huracán EVO Fluo Capsule", label: "02 / COLOR STUDY", shape: "archive-tall" },
  { src: images.yellowRear, alt: "Yellow Lamborghini Huracán STO rear details", label: "03 / REAR LANGUAGE", shape: "archive-square" },
  { src: images.architecture, alt: "Langen Foundation contemporary architecture at night", label: "04 / FUTURE ARCHITECTURE", shape: "archive-tall" },
  { src: images.futureIsYours, alt: "Yellow Lamborghini Huracán Sterrato", label: "05 / FUTURE TERRAIN", shape: "archive-square" },
  { src: images.blueTecnica, alt: "Blue Lamborghini Huracán Tecnica", label: "06 / CONTRAST & LINE", shape: "archive-square" },
  { src: images.orangeSto, alt: "Lamborghini Huracán STO in an automotive setting", label: "07 / PERFORMANCE DETAIL", shape: "archive-wide" },
];

export const imageCredits = [
  { name: "Calreyn88", source: "https://commons.wikimedia.org/wiki/File:Lamborghini_Huracan_STO_yellow.jpg" },
  { name: "Calreyn88", source: "https://commons.wikimedia.org/wiki/File:Lamborghini_Huracan_STO_yellow_1.jpg" },
  { name: "MrWalkr", source: "https://commons.wikimedia.org/wiki/File:Lamborghini_Huracan_EVO_Fluo_Capsule.jpg" },
  { name: "MrWalkr", source: "https://commons.wikimedia.org/wiki/File:2022_Lamborghini_Huracan_STO_yellow_rear.jpg" },
  { name: "MrWalkr", source: "https://commons.wikimedia.org/wiki/File:2023_Lamborghini_Huracan_Sterrato_Yellow.jpg" },
  { name: "Anıl Öztaş", source: "https://commons.wikimedia.org/wiki/File:Neuss_(DE),_Raketenstation_Hombroich,_Langen_Foundation_--_2014_--_7404.jpg" },
  { name: "Alexander Migl", source: "https://commons.wikimedia.org/wiki/File:Lamborghini_Hurac%C3%A1n_Tecnica_1X7A7430.jpg" },
  { name: "Alexander Migl", source: "https://commons.wikimedia.org/wiki/File:Lamborghini_Huracan_STO_1X7A0297.jpg" },
];
