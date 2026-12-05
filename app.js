const units = [
  {
    id: "1.1", title: "Earth", subtitle: "A planet with a past", image: 32, pages: "01–03",
    intro: "From the size of our planet to the layers beneath our feet: see how Earth's inside affects its surface.",
    notes: [
      ["01", "The <b>crust</b> is Earth's thin, solid outer layer. Oceanic crust is usually thinner than continental crust."],
      ["02", "The <b>mantle</b> is the hot layer below the crust. Slow currents carry heat and help move Earth's plates."],
      ["03", "The outer core is liquid. The inner core is solid. Movement in the core helps create Earth's magnetic field."],
      ["04", "Early Earth grew as material collided and joined together. These impacts heated the planet. Cooling later helped form its layers."],
      ["05", "Follow the chain: heat inside Earth → slow movement in the mantle → moving plates → changes at the surface."]
    ],
    photoTitle: "The story of planet Earth"
  },
  {
    id: "1.2", title: "Earth systems", subtitle: "Air and climate", image: 29, pages: "04–09",
    intro: "The atmosphere is more than a layer of air. Its layers and gases shape conditions for life on Earth's surface.",
    notes: [
      ["01", "The <b>troposphere</b> is the lowest layer of the atmosphere. Most weather happens there. The stratosphere, mesosphere, thermosphere and exosphere lie above it."],
      ["02", "Greenhouse gases absorb some heat leaving Earth and send some of it back. This natural process helps keep the planet warm."],
      ["03", "Air can carry pollution far from where it began. Some pollutants also react with water in the air and help form acid rain."],
      ["04", "A large volcanic eruption can send ash and gases into the air. These particles may block some sunlight and cool the surface for a time."],
      ["05", "What-if questions show how Earth's systems connect: changes in the air can affect oceans, temperature and living things."]
    ],
    photoTitle: "Earth's atmosphere"
  },
  {
    id: "1.3", title: "Animals: body and behaviour", subtitle: "How animals are built", image: 20, pages: "10–17",
    intro: "An animal's body, senses and behaviour work together. They help it find food, move and survive.",
    notes: [
      ["01", "Different parts of an animal's brain can be more developed than others. This is often linked to the animal's senses and behaviour."],
      ["02", "Crabs have a hard outer skeleton. To grow, a crab sheds it in a process called <b>moulting</b>. Its new shell is soft at first."],
      ["03", "Large animals need strong support. Their bones, muscles and body shape help carry their weight and move safely."],
      ["04", "A cheetah is built for a short burst of speed. A wolf can keep moving for much longer. Each animal uses a different strategy."],
      ["05", "During <b>hibernation</b>, some animals slow down their body processes and use less energy. They build up energy stores beforehand."]
    ],
    photoTitle: "Animal brains and adaptations"
  },
  {
    id: "1.4", title: "Animals: defence and hunting", subtitle: "Risk and survival", image: 16, pages: "18–27",
    intro: "An animal's danger is not only about strength or venom. Its behaviour, defence and chance of meeting people matter too.",
    notes: [
      ["01", "<b>Venom</b> is delivered through a bite or sting. <b>Toxicity</b> describes how harmful a substance is. Neither tells us how often people meet the animal."],
      ["02", "Venom can quickly weaken or stop prey. Its ingredients and effects are different in different species."],
      ["03", "Spiders, snakes and sea animals use different ways to deliver venom. Calling an animal 'dangerous' does not explain how it works."],
      ["04", "A crocodile's jaws grip prey. Its eyes and nostrils sit high on its head, so it can watch and breathe while mostly underwater."],
      ["05", "Separate an animal's traits from the number of attacks. Where it lives and how often people meet it also affect risk."]
    ],
    photoTitle: "Venom, defence and predators"
  },
  {
    id: "1.5", title: "Animals: amazing adaptations", subtitle: "Life in motion", image: 6, pages: "28–33",
    intro: "From a fly's wings to a kangaroo's jump, body parts work together as a system to help animals survive.",
    notes: [
      ["01", "A fly's wings beat very fast and make the buzzing sound. The speed of the wing beats affects the sound we hear."],
      ["02", "Snakes shed their old skin as they grow. Shedding also helps remove a worn or damaged outer layer."],
      ["03", "A penguin's wings act like stiff flippers. They push against the water, while its smooth body helps it glide."],
      ["04", "A kangaroo's strong back legs power its jumps. Springy tendons store and release energy, and its tail helps with balance."],
      ["05", "A camel's hump stores fat, not water. The camel can use this fat for energy. Other body features help it save water."],
      ["06", "Fossils and chemicals in teeth give clues about ancient animals. Scientists use this evidence to build and check explanations."]
    ],
    photoTitle: "Amazing animal abilities"
  }
];

const unit2Chapters = [
  {
    id: "2.1", title: "Vision", subtitle: "From light to sight", image: 1, pages: "PHOTOS 01–07",
    intro: "Your eyes collect light, but your brain turns those signals into the picture you experience. Follow that journey from the front of the eye to the visual cortex.",
    notes: [
      ["01", "Light enters through the <b>cornea</b> and pupil. The lens changes shape to focus the light on the retina."],
      ["02", "The retina contains rods and cones. Rods work well in dim light; cones help us see detail and colour."],
      ["03", "The optic nerve carries signals from the retina towards the brain. The brain combines information from both eyes to build a view of the world."],
      ["04", "Some animals see differently. Dogs have fewer colour-sensitive cone types than humans, while many insects detect patterns humans cannot see."],
      ["05", "Floaters are tiny shadows cast by material inside the eye. They are often harmless, but a sudden increase or flashes should be checked by an eye-care professional."]
    ],
    photoTitle: "The science of vision"
  },
  {
    id: "2.2", title: "Hearing & balance", subtitle: "Sound and stability", image: 8, pages: "PHOTOS 08–09",
    intro: "The ear does two jobs: it helps you hear sound and helps your brain track the movement of your head and body.",
    notes: [
      ["01", "The outer ear gathers sound waves and guides them down the ear canal to the eardrum."],
      ["02", "The eardrum vibrates. Three tiny middle-ear bones pass those vibrations to the inner ear."],
      ["03", "In the cochlea, movement of tiny hair cells changes vibrations into nerve signals that travel to the brain."],
      ["04", "The vestibular system includes fluid-filled canals and sensors in the inner ear. They help detect head movement and support balance."],
      ["05", "Balance combines information from the inner ear, eyes and body-position sensors. The brain uses these signals to keep you steady."]
    ],
    photoTitle: "How the ears work"
  },
  {
    id: "2.3", title: "Other senses", subtitle: "Signals from the body", image: 10, pages: "PHOTOS 10–18",
    intro: "People sense more than sight, hearing, taste, smell and touch. The nervous system also tracks pain, temperature, body position and time.",
    notes: [
      ["01", "<b>Olfactory</b> receptors in the nose detect chemicals in the air. Signals travel to brain areas involved in smell and memory."],
      ["02", "<b>Proprioception</b> is the sense of where your body parts are. It lets you move without watching every joint."],
      ["03", "<b>Nociception</b> detects possible tissue damage. Pain is the brain's experience of those signals, not the signal itself."],
      ["04", "Temperature receptors detect heat and cold. Itch and tickle use overlapping but distinct pathways, which is why they can feel different."],
      ["05", "The body's internal clock helps organise daily rhythms. Crossed senses, such as synesthesia, show that the brain can link information in unusual ways."]
    ],
    photoTitle: "Exploring the other senses"
  },
  {
    id: "2.4", title: "Digestion", subtitle: "From food to fuel", image: 22, pages: "PHOTOS 19–27",
    intro: "Digestion breaks food into small nutrients that the body can absorb. Each stage prepares food for the next one.",
    notes: [
      ["01", "Chewing breaks food into smaller pieces. Saliva moistens it, and enzymes begin to break down some carbohydrates."],
      ["02", "During swallowing, the tongue pushes food back. A reflex helps close the airway so food enters the oesophagus."],
      ["03", "The stomach churns food and mixes it with acid and enzymes. A mucus lining helps protect the stomach wall."],
      ["04", "The small intestine completes much of digestion and absorbs nutrients. Tiny villi increase the surface area for absorption."],
      ["05", "The large intestine absorbs water from what remains. Fibre helps move material through the gut; the rectum stores waste before it leaves the body."]
    ],
    photoTitle: "Inside the digestive system"
  },
  {
    id: "2.5", title: "Skin & UV", subtitle: "The body's outer shield", image: 28, pages: "PHOTO 28",
    intro: "Skin protects the body from the outside world. Sunlight can help the body, but too much ultraviolet radiation can damage skin cells.",
    notes: [
      ["01", "The skin has several layers. New cells form in deeper layers and gradually move towards the surface."],
      ["02", "<b>Melanocytes</b> make melanin, a pigment that absorbs some ultraviolet (UV) radiation."],
      ["03", "A tan is a response to UV exposure, not proof that the skin is unharmed. UV can damage DNA in skin cells."],
      ["04", "Repeated or intense UV exposure raises the risk of premature skin ageing and skin cancer."],
      ["05", "Shade, clothing and sunscreen reduce UV exposure. Protection matters even when the day does not feel very hot."]
    ],
    photoTitle: "How skin responds to sunlight"
  }
];
const unit3Chapters = [
  {
    id: "3.1", title: "Body's defenses", subtitle: "The immune system", image: 1, pages: "PHOTOS 01–09",
    intro: "The immune system protects the body by recognising threats, coordinating different kinds of defence, and remembering some pathogens.",
    notes: [
      ["01", "The body's first line of defence includes physical and chemical barriers that make it harder for pathogens to enter."],
      ["02", "<b>Innate immunity</b> responds quickly and broadly. <b>Adaptive immunity</b> targets particular antigens and can form long-lasting memory."],
      ["03", "B cells can produce antibodies that bind particular antigens. T cells help coordinate responses or destroy infected cells."],
      ["04", "Inflammation helps bring immune activity to an affected area. An allergy is an immune response to a normally harmless substance."],
      ["05", "Autoimmune disease happens when immune responses damage the body's own tissues. Transplants can also trigger rejection unless carefully managed."]
    ],
    photoTitle: "The immune system"
  },
  {
    id: "3.2", title: "Body bugs", subtitle: "Microbes and the human body", image: 10, pages: "PHOTOS 10–23",
    intro: "The human body is an ecosystem. Many microbes support health, while some cause disease; antibiotics and resistance affect this balance.",
    notes: [
      ["01", "Bacteria, archaea, fungi and viruses are different kinds of microbes. Viruses are not cells and need host cells to reproduce."],
      ["02", "The microbiome is the community of microbes living in a particular environment, such as the gut, mouth or skin."],
      ["03", "Many microbes help digest food, make useful compounds, and compete with harmful organisms. Their effects depend on the species and context."],
      ["04", "Antibiotics act against bacteria, not viruses. Overuse creates selection pressure that allows resistant bacteria to become more common."],
      ["05", "Superbugs such as MRSA can resist multiple antibiotics. Prevention, careful prescribing and infection control help limit their spread."]
    ],
    photoTitle: "Body bugs: the human microbiome"
  }
];
const unit4Chapters = [
  {
    id: "4.1", title: "Grey Matter", subtitle: "Inside the human brain", image: 1, pages: "PHOTOS 01–14",
    intro: "The brain coordinates information by passing signals between neurons and processing what the senses report.",
    notes: [
      ["01", "The brain contains neurons and an extensive network of connections. Neurons communicate using electrical and chemical signals."],
      ["02", "A neuron's cell body and its connections have different roles. Synapses are the junctions where neurons pass messages."],
      ["03", "White matter contains insulated nerve fibres; grey matter contains many neuron cell bodies and connections."],
      ["04", "The brain receives sensory inputs, processes them and coordinates outputs. Its connected regions contribute to different functions."],
      ["05", "Brain imaging lets researchers observe activity and investigate how different regions respond to tasks."]
    ],
    photoTitle: "The human brain"
  },
  {
    id: "4.2", title: "Faces & memory", subtitle: "Recognising people", image: 15, pages: "PHOTOS 15–19",
    intro: "Face recognition helps people identify familiar faces, and the book compares this ability with face recognition in paper wasps.",
    notes: [
      ["01", "The fusiform gyrus, in the brain's temporal region, is associated with recognising faces."],
      ["02", "Face recognition helps people identify familiar people, even after a long time apart."],
      ["03", "The reading describes paper wasps as able to distinguish faces, showing that face recognition is not limited to humans."],
      ["04", "Recognising one's own face is a more complex skill than simply seeing a face."]
    ],
    photoTitle: "Never forget a face"
  },
  {
    id: "4.3", title: "Memory", subtitle: "Habits that support recall", image: 20, pages: "PHOTOS 20–23",
    intro: "The memory pages consider everyday habits that support the brain and how reliance on devices may change what people remember.",
    notes: [
      ["01", "The book recommends exercise, brain training, enough sleep, meditation and focusing attention as ways to support memory."],
      ["02", "It also links memory and brain health with managing stress, social connection, vitamin D and limiting alcohol."],
      ["03", "The technology article asks whether people remember facts less often when phones and computers store information for them."],
      ["04", "The article describes research in which people were more likely to remember where information could be found than the facts themselves."]
    ],
    photoTitle: "How to naturally improve your memory"
  },
  {
    id: "4.4", title: "Sleep & dreams", subtitle: "Sleep and what-if pages", image: 32, pages: "PHOTOS 24–39",
    intro: "Sleep, circadian rhythms and dream recall sit alongside the book's what-if pages on plastic waste and black holes.",
    notes: [
      ["01", "Morning sunlight helps keep the circadian clock in line. The book presents this biological clock as important for healthy sleep."],
      ["02", "Screens and stimulating activities before bed can disrupt the body's preparation for sleep."],
      ["03", "The pages connect sleep deprivation with impaired judgement, weight gain, raised blood pressure, accidents, mood disorders and hallucinations."],
      ["04", "People spend a substantial part of life asleep, but often do not remember their dreams. The dream article discusses the hippocampus and memory formation."],
      ["05", "The plastic spread reports that a plastic bag may be used for about 15 minutes, while a bottle can take about 450 years to break down."],
      ["06", "The black-hole page describes the event horizon as the boundary beyond which light cannot escape."]
    ],
    photoTitle: "How to get a good night's sleep"
  },
  {
    id: "4.5", title: "Fear", subtitle: "The brain's survival response", image: 40, pages: "PHOTOS 40–45",
    intro: "The fear pages explain how the brain assesses a possible threat and prepares the body to respond.",
    notes: [
      ["01", "The book describes a fast route that sends threat information from the thalamus to the amygdala, which can alert the hypothalamus."],
      ["02", "A slower route allows the brain to analyse sensory information and context before a response is maintained or changed."],
      ["03", "The hypothalamus activates the sympathetic nervous system and adrenal system during the fight-or-flight response."],
      ["04", "The article on inherited fears discusses experiments with mice and asks how fear responses may be passed between generations."]
    ],
    photoTitle: "Fight or flight"
  }
];
const unit5Chapters = [
  {
    id: "5.1", title: "Experiments that changed the world", subtitle: "Evidence and discovery", image: 5, pages: "PHOTOS 01–11",
    intro: "The reading links scientific discoveries to observations, carefully designed experiments and evidence that changes an explanation.",
    notes: [
      ["01", "Alexander Fleming noticed that mould had affected bacteria in a dish. This observation led to the discovery of penicillin."],
      ["02", "Louis Pasteur used swan-neck flasks to challenge spontaneous generation: broth stayed clear when contamination by microbes was prevented."],
      ["03", "Rutherford's gold-foil experiment showed that most alpha particles passed through, while some were deflected, supporting the idea of a small, dense atomic nucleus."],
      ["04", "Lavoisier's sealed-container experiment illustrated conservation of mass: the total mass remained the same during a chemical change."],
      ["05", "The graphene article describes making a single layer from graphite with sticky tape. The Higgs article follows a proposed theory and later experimental evidence."]
    ],
    photoTitle: "Experiments that changed the world"
  },
  {
    id: "5.2", title: "Medical innovation", subtitle: "Treatments designed for people", image: 12, pages: "PHOTOS 12–21",
    intro: "These pages explore targeted medicine, stem cells, personalised treatments, 3D printing and technology that can help people move.",
    notes: [
      ["01", "Nanomedicine aims to deliver treatment to a specific target, such as a tumour, while limiting effects elsewhere."],
      ["02", "The stem-cell treatment diagram shows cells being collected, given signals that guide specialisation, and then implanted in the retina."],
      ["03", "Personalised medicine uses differences such as genetic characteristics to help select treatments and doses."],
      ["04", "The book describes 3D printing for prosthetics and body parts, while noting that printed structures must meet the body's needs."],
      ["05", "A brain-computer interface can interpret brain signals and send electrical pulses through electrodes to help activate leg muscles."]
    ],
    photoTitle: "Nanomedicine"
  },
  {
    id: "5.3", title: "Health & prevention", subtitle: "Germs and heart disease", image: 22, pages: "PHOTOS 22–27",
    intro: "The pages show how infections spread and how heart disease can develop when blood vessels become narrowed or blocked.",
    notes: [
      ["01", "The book identifies body fluids, skin-to-skin contact, contaminated food or drink, and droplets as routes by which germs can spread."],
      ["02", "Vaccination is presented as a way to train the immune system to recognise a pathogen and respond to it."],
      ["03", "The heart-disease diagram shows plaque narrowing a blood vessel and restricting blood flow; a clot can block the vessel."],
      ["04", "The pages list smoking, diet, exercise and alcohol intake among factors connected with heart-disease risk."]
    ],
    photoTitle: "How germs spread"
  },
  {
    id: "5.4", title: "Modern transport", subtitle: "Vehicles, air traffic and decisions", image: 28, pages: "PHOTOS 28–38",
    intro: "The transport pages explain how flight information is organised and how self-driving systems use sensors and software.",
    notes: [
      ["01", "Air-traffic systems use flight data such as call signs, equipment, route, sector and altitude to track aircraft."],
      ["02", "The self-driving vehicle article describes technology that gathers information about the road and responds to nearby hazards."],
      ["03", "The Tesla Model S page labels features including cameras, autopilot vision, lane changing and blind-spot assistance."],
      ["04", "The reading raises questions about how an autonomous vehicle should respond in an unavoidable crash and who is responsible for that decision."]
    ],
    photoTitle: "Air traffic and flight routes"
  }
];
const bookUnits = [...units, ...unit2Chapters, ...unit3Chapters, ...unit4Chapters, ...unit5Chapters];

let questions = [/*
  {unit:"1.1", q:"How can slow movement in Earth's mantle eventually change the position of continents?", options:["Heat-driven currents help move Earth's plates","The liquid outer core directly pushes each continent","Air pressure moves the continental crust","The inner core expands every season"], answer:0, explanation:"Slow currents carry heat through the mantle. The moving plates above them carry the continents."},
  {unit:"1.1", q:"Which statement correctly describes Earth's core?", options:["The inner core is liquid and makes the weather","The outer core is liquid; the inner core is solid","The mantle is the thin outer shell","The crust is the hottest, deepest layer"], answer:1, explanation:"The outer core is liquid, while the inner core is solid. The crust is Earth's outer layer."},
  {unit:"1.1", q:"Which order best explains how Earth formed and developed its layers?", options:["Cooling, then collisions, then growth","Collisions and growth, then heating, then cooling and layering","Greenhouse effect, then the core, then collisions","Moving plates, then the formation of the Solar System"], answer:1, explanation:"Early collisions and growth heated Earth. As it cooled, its materials separated into layers."},
  {unit:"1.1", q:"What is one difference between oceanic and continental crust?", options:["Continental crust is usually thinner","They always have the same thickness","Oceanic crust is usually thinner","Both are liquid"], answer:2, explanation:"The pages show oceanic crust as thinner than continental crust."},
  {unit:"1.1", q:"Why can processes deep inside Earth affect its surface?", options:["They only change the weather","Heat and movement inside Earth help move plates","The core moves the oceans every day","The crust is separate from the mantle"], answer:1, explanation:"Heat and slow movement in the mantle help move Earth's plates, which can change the surface."},
  {unit:"1.2", q:"Where does most weather happen?", options:["In the exosphere","In the thermosphere","In the mesosphere","In the troposphere"], answer:3, explanation:"The troposphere is the lowest layer of the atmosphere, where most weather happens."},
  {unit:"1.2", q:"Which answer best explains the greenhouse effect?", options:["All sunlight is reflected before reaching Earth","Some gases absorb heat leaving Earth and send some back","Ozone turns carbon dioxide into oxygen","Volcanic ash constantly heats the oceans"], answer:1, explanation:"Greenhouse gases absorb and send back some heat, helping keep Earth warm."},
  {unit:"1.2", q:"How can air pollution affect places far from its source?", options:["Winds can carry gases and tiny particles over long distances","All pollution falls beside the factory","Gases only move underground","Wind carries pollution only over oceans"], answer:0, explanation:"Air currents can carry gases and particles far from where they were released."},
  {unit:"1.2", q:"How could a very large volcanic eruption cool the surface for a short time?", options:["Ash and tiny particles may block some sunlight","Lava removes all oxygen from the ocean","The inner core cools in a few days","Gases stop the water cycle forever"], answer:0, explanation:"Ash and particles in the air can block some sunlight, so less heat reaches the surface for a time."},
  {unit:"1.2", q:"Why do the pages ask what might happen if Earth lost oxygen?", options:["To list new planet names","To explore how Earth's systems affect life","To prove the atmosphere never changes","To compare animal sizes"], answer:1, explanation:"A what-if question helps us think about how air, pressure and living things are connected."},
  {unit:"1.3", q:"Why must a crab moult in order to grow?", options:["Its hard outer shell does not grow with its body","It changes its habitat every month","Its shell is only used for swimming","Moulting helps it make oxygen"], answer:0, explanation:"A crab sheds its hard outer shell so its body can grow. The new shell is soft at first."},
  {unit:"1.3", q:"Which comparison best describes a cheetah and a wolf?", options:["A cheetah is built for a short sprint; a wolf can travel for longer","Both animals only move by jumping","A wolf is faster in a sprint; a cheetah cannot speed up","Both are built for the same kind of long-distance running"], answer:0, explanation:"A cheetah uses a short burst of speed. A wolf is better suited to keeping going for longer."},
  {unit:"1.3", q:"Why might different animals have different brain shapes?", options:["Different senses and behaviours need different brain areas","All animals use the brain only for balance","The brain always grows with the tail","Brain size shows exactly how fast an animal runs"], answer:0, explanation:"Brain areas help process information from the senses and support different behaviours."},
  {unit:"1.3", q:"How does hibernation help an animal when food is scarce?", options:["It speeds the body up so the animal can find food faster","It slows some body processes and saves energy","It replaces stored fat with oxygen","It stops the animal responding to temperature"], answer:1, explanation:"During hibernation, some body processes slow down, so the animal uses less stored energy."},
  {unit:"1.3", q:"What helps a very large land animal support its body weight?", options:["Strong bones and muscles that spread the load","A long tail by itself","A soft outer shell and short legs","A high-pitched breathing sound"], answer:0, explanation:"Large animals need strong support. Their bones, muscles and body shape help carry their weight."},
  {unit:"1.4", q:"Why does a very toxic animal not always create the greatest risk to people?", options:["Risk also depends on how often people meet it","Toxins only affect plants","All dangerous animals live in one place","The strongest toxin is always the rarest"], answer:0, explanation:"Risk depends on the animal and on the chance of contact, including where it lives."},
  {unit:"1.4", q:"What is the clearest difference between venom and toxicity?", options:["Venom is injected; toxicity describes how harmful a substance is","They mean exactly the same thing","Toxicity only describes fang size","Venom means any dangerous behaviour"], answer:0, explanation:"Venom enters through a bite or sting. Toxicity describes the harmful effect of a substance."},
  {unit:"1.4", q:"How can a crocodile watch while staying mostly underwater?", options:["Its eyes and nostrils are high on its head","It has no eyelids or nostrils","It breathes through its scales","Its tail works like a swimming bladder"], answer:0, explanation:"High-set eyes and nostrils let a crocodile watch and breathe with most of its body underwater."},
  {unit:"1.4", q:"Why can attack statistics be misleading when comparing animals?", options:["They depend on how often people meet the animals, not only on strength","They only measure body length","They only count animals in zoos","They are the same as venom strength"], answer:0, explanation:"The number of attacks depends on contact between people and animals. It is not a direct measure of venom strength."},
  {unit:"1.4", q:"How can venom help a small predator catch prey?", options:["It can weaken prey that is larger or stronger","It makes heat from sunlight","It removes the need to find food","It makes the predator invisible"], answer:0, explanation:"Venom can quickly weaken prey, so the predator does not have to rely only on strength."},
  {unit:"1.5", q:"Why are penguin flippers useful for swimming?", options:["They push against water, and the smooth body helps the penguin glide","They hold air inside the bones","They work like oars only on land","They let penguins fly over the ocean"], answer:0, explanation:"The flippers push water to move the penguin forward. Its smooth shape reduces resistance."},
  {unit:"1.5", q:"What does a kangaroo's tail do when it jumps?", options:["It helps with balance while the back legs push off","It is the main organ for breathing","It makes the front legs springy","It replaces the tendons in the back legs"], answer:0, explanation:"Powerful back legs create the jump, while the tail helps the kangaroo balance."},
  {unit:"1.5", q:"What is stored in a camel's hump?", options:["Fat that can be used for energy","Liquid water for drinking","Oxygen for a sandstorm","A layer of fur for cooling"], answer:0, explanation:"A camel's hump stores fat, not water. The camel can use the fat as an energy source."},
  {unit:"1.5", q:"Why does the sound of a fly's buzz change when its wings beat at a different speed?", options:["Moving wings make vibrations that create sound","Only the back legs make the sound","Flies make the sound with vocal cords","The sound has no link to the wings"], answer:0, explanation:"Fast wing beats make the air vibrate. We hear these vibrations as a buzz."},
  {unit:"1.5", q:"What evidence can help scientists study an extinct animal such as the megalodon?", options:["Chemicals in fossil teeth, compared with evidence from living animals","Only the colour of modern sharks","Watching living megalodons in the ocean","Insect wings preserved in amber"], answer:0, explanation:"Scientists study chemical traces in fossil teeth and compare them with living species to learn about ancient animals."},
  {unit:"1.1", q:"Why can the inner core stay solid even though it is extremely hot?", options:["It is made of cold rock","It has no pressure around it","The enormous pressure keeps its material solid","The mantle cools it below freezing"], answer:2, explanation:"The pages explain that pressure deep inside Earth is so great that the inner core remains solid."},
  {unit:"1.1", q:"What is one reason scientists use earthquake waves to study Earth's deep layers?", options:["The waves travel through Earth and reveal changes inside it","They measure the colour of the crust","They show how fast clouds move","They directly photograph the inner core"], answer:0, explanation:"Earthquake waves pass through the planet. Their movement gives scientists clues about hidden layers."},
  {unit:"1.1", q:"Which layer lies directly below Earth's crust?", options:["The exosphere","The mantle","The inner core","The stratosphere"], answer:1, explanation:"The mantle is below the crust and above the core."},
  {unit:"1.1", q:"Why is Earth's internal structure often shown as separate layers in diagrams?", options:["The layers have different materials and properties","Each layer is a separate planet","The layers move around the Sun at different speeds","The layers are all made of air"], answer:0, explanation:"Earth's layers differ in material and physical state, so diagrams show them separately."},
  {unit:"1.1", q:"What is the best description of convection in the mantle?", options:["Cold air rises through the atmosphere","Hot material rises and cooler material sinks, creating slow movement","The crust melts every morning and hardens at night","Ocean water flows into the core"], answer:1, explanation:"Heat makes warmer mantle material rise. As it cools, it sinks again, creating slow currents."},
  {unit:"1.2", q:"Which order lists the lowest atmospheric layer first and the highest last?", options:["Stratosphere, troposphere, exosphere, mesosphere","Troposphere, stratosphere, mesosphere, thermosphere, exosphere","Exosphere, thermosphere, troposphere, stratosphere","Mesosphere, troposphere, stratosphere, exosphere"], answer:1, explanation:"The troposphere is the lowest layer. The stratosphere, mesosphere, thermosphere and exosphere are above it."},
  {unit:"1.2", q:"How can some air pollution help create acid rain?", options:["Pollutants react with water in the atmosphere","Rain turns oxygen into volcanic ash","Clouds change into solid rock","Sunlight removes all gases from the air"], answer:0, explanation:"Some pollutants react with water in the air and can make rainfall more acidic."},
  {unit:"1.2", q:"What does the Moon's gravity do to Earth's oceans?", options:["It helps create ocean tides","It stops ocean currents","It removes salt from seawater","It keeps the oceans from moving"], answer:0, explanation:"The Moon's pull affects the oceans and helps create tides."},
  {unit:"1.2", q:"According to the pages, how does the Moon help Earth stay stable over long periods?", options:["It keeps Earth's axis from changing too wildly","It stops Earth from rotating","It blocks all sunlight at night","It controls the amount of oxygen in the air"], answer:0, explanation:"The Moon helps keep Earth's axis stable, which affects the planet's long-term conditions."},
  {unit:"1.2", q:"Why can extra greenhouse gases make Earth's average temperature rise?", options:["They trap more heat in the atmosphere","They stop the Sun from shining","They turn oceans into volcanoes","They remove all clouds"], answer:0, explanation:"More greenhouse gases can hold more heat in the atmosphere, warming the planet."},
  {unit:"1.3", q:"Why is a crab more vulnerable just after it moults?", options:["Its new shell is soft and has not hardened yet","It loses all of its legs","It can no longer breathe underwater","It must leave the ocean permanently"], answer:0, explanation:"A crab's new shell is soft at first, so it offers less protection until it hardens."},
  {unit:"1.3", q:"How can crabs help the ocean environment?", options:["They help clean the seabed by feeding on available material","They turn seawater into fresh water","They stop all other animals from hunting","They make coral grow instantly"], answer:0, explanation:"The crab reading describes crabs as helping to keep the ocean clean."},
  {unit:"1.3", q:"Which feature helps a tiger absorb the shock of landing?", options:["A strong skeleton and body structure","A thin outer shell","A long, flat tail used as a parachute","Flippers instead of paws"], answer:0, explanation:"The tiger's strong bones and body structure support its powerful movement and landing."},
  {unit:"1.3", q:"What change happens to a bear's heart during hibernation, according to the page?", options:["It beats much more slowly","It stops forever","It beats faster than during exercise","It changes into a different organ"], answer:0, explanation:"The page notes that a hibernating bear's heart rate can fall to fewer than 20 beats per minute."},
  {unit:"1.3", q:"Why does a crab need to form a new shell after moulting?", options:["Its soft body needs protection as it grows","The old shell turns into food","A new shell helps it fly","The crab changes from a fish into a mammal"], answer:0, explanation:"After moulting, the crab's body is exposed until the replacement shell grows and hardens."},
  {unit:"1.4", q:"How can venom affect prey besides causing pain?", options:["Some venom components can damage tissue or block nerve signals","It always makes prey fall asleep safely","It changes prey into a different species","It removes the need for digestion"], answer:0, explanation:"The reading describes venom as a mixture that can damage tissue and interfere with nerve signals."},
  {unit:"1.4", q:"How does a mosquito pass malaria parasites to a person?", options:["The parasites enter through the mosquito's saliva during a bite","They pass through the mosquito's wings","They fall from the mosquito's feet into the air","The mosquito injects them with its eggs"], answer:0, explanation:"The page explains that malaria parasites enter the bloodstream with the mosquito's saliva."},
  {unit:"1.4", q:"Why can a crocodile have a powerful bite but struggle to open its jaws against a simple band?", options:["The muscles that close the jaws are much stronger than the muscles that open them","Its teeth are not attached to its jaws","It can only open its mouth underwater","Its jaw is made of soft cartilage"], answer:0, explanation:"Crocodiles have very strong closing muscles, but their jaw-opening muscles are comparatively weak."},
  {unit:"1.4", q:"Which clue can help tell a crocodile from an alligator when its mouth is closed?", options:["A crocodile's lower fourth tooth can remain visible","An alligator has no teeth","A crocodile has feathers on its snout","An alligator's tail is always shorter than its legs"], answer:0, explanation:"The guide notes that a crocodile's fourth lower tooth sticks up when its mouth is closed."},
  {unit:"1.4", q:"Why is venom useful to an ambush predator?", options:["It can quickly weaken prey after a short strike","It lets the predator grow plants","It helps the animal breathe without air","It makes every prey animal harmless"], answer:0, explanation:"A fast-acting venom can help an ambush predator stop prey quickly and reduce a long struggle."},
  {unit:"1.5", q:"How can a penguin turn quickly underwater?", options:["It can change the angle of one flipper and twist its body","It stops moving its flippers completely","It uses its feet to fly through the water","It opens its feathers like a parachute"], answer:0, explanation:"The reading explains that changing one flipper's angle helps a penguin turn or stop quickly."},
  {unit:"1.5", q:"How do a kangaroo's tendons help it jump?", options:["They store and release energy like springs","They hold water inside the tail","They stop the back legs from moving","They make the animal lighter than air"], answer:0, explanation:"Elastic tendons stretch and return energy, helping power repeated jumps."},
  {unit:"1.5", q:"What is one reason scientists think some giant prehistoric insects disappeared?", options:["Climate change may have changed their habitat and food supply","They all moved to the Moon","Their wings stopped working in sunlight","Modern birds ate every insect"], answer:0, explanation:"The page suggests that climate change may have damaged the habitat and food supply of giant insects."},
  {unit:"1.5", q:"Why does a snake's vision become less clear just before it sheds its skin?", options:["The old skin covering its eyes becomes cloudy","Its eyes disappear permanently","It closes its eyes for the whole year","Its new skin blocks all light"], answer:0, explanation:"Before shedding, the skin covering a snake's eyes becomes cloudy and affects its vision."},
  {unit:"1.5", q:"What is the main job of a penguin's flippers while it swims?", options:["To push water and move the bird forward","To keep the bird warm by storing fat","To pull air into the lungs","To steer only when the bird is on land"], answer:0, explanation:"Penguin flippers act like paddles and provide the force that moves the bird through water."},
  {unit:"2", section:"2.1", q:"Which path does light take through the eye before it is detected?", options:["Cornea and pupil, then lens, then retina","Retina, then lens, then pupil","Optic nerve, then cornea, then retina","Pupil, then optic nerve, then lens"], answer:0, explanation:"Light enters through the cornea and pupil, the lens focuses it, and the retina detects it."},
  {unit:"2", section:"2.1", q:"A person can see a dim room but struggles to tell colours apart. Which cells are most likely working better?", options:["Rods, which are sensitive in low light","Cones, which detect colour","Hair cells in the cochlea","Pain receptors in the skin"], answer:0, explanation:"Rods are more useful in dim light. Cones help us detect colour and fine detail."},
  {unit:"2", section:"2.1", q:"Why does the lens change shape when you look from a distant object to a nearby one?", options:["To focus light from different distances onto the retina","To change the colour of the object","To move the blind spot","To create nerve signals without the retina"], answer:0, explanation:"Changing shape lets the lens focus light from near and far objects on the retina."},
  {unit:"2", section:"2.1", q:"A person's eyeball is too long, so light from a distant object focuses before it reaches the retina. What is this condition?", options:["Short-sightedness (myopia)","Long-sightedness (hyperopia)","Colour blindness","An eye floater"], answer:0, explanation:"In myopia, the eye is often too long and distant images focus in front of the retina."},
  {unit:"2", section:"2.1", q:"Why can a person with a shorter-than-usual eyeball have trouble seeing nearby objects clearly?", options:["The image may focus behind the retina","The optic nerve stops carrying every signal","The pupil permanently closes","The retina becomes the lens"], answer:0, explanation:"In hyperopia, light may focus behind the retina, making nearby objects harder to see clearly."},
  {unit:"2", section:"2.1", q:"What happens after light-sensitive cells in the retina respond to light?", options:["They send signals through the optic nerve towards the brain","They send sound vibrations to the eardrum","They move the lens into the brain","They turn the signals directly into memories"], answer:0, explanation:"The retina changes light into nerve signals, which travel along the optic nerve to the brain."},
  {unit:"2", section:"2.1", q:"Why do some nerve fibres cross at the optic chiasm?", options:["So information from each side of the visual field reaches the correct brain areas","So the eyes can make tears","So the pupil can control sound","So the retina can change its colour"], answer:0, explanation:"Some fibres cross at the optic chiasm, helping route visual information from both eyes to the brain."},
  {unit:"2", section:"2.1", q:"Why can an inherited change on the X chromosome affect colour vision more often in men?", options:["Men usually have only one X chromosome, so one affected copy can have an effect","Men do not have cone cells","The X chromosome controls the pupil only","Women cannot inherit genes for colour vision"], answer:0, explanation:"A man usually has one X chromosome. A change on that copy is less likely to be masked by a second, unaffected copy."},
  {unit:"2", section:"2.1", q:"Why is there a small blind spot in each eye?", options:["The optic nerve leaves the retina at a point with no light receptors","The lens blocks all light in the centre","The pupil has no muscles","The cornea absorbs every colour"], answer:0, explanation:"At the optic disc, where the optic nerve exits the eye, there are no light-detecting cells."},
  {unit:"2", section:"2.1", q:"Why can a floater look like a small shape moving across a bright background?", options:["It casts a moving shadow on the retina","It is an object on the outside of the cornea","It is a colour made by the optic nerve","It is a sound signal mistaken for light"], answer:0, explanation:"Small particles in the clear gel inside the eye cast shadows on the retina, which we perceive as floaters."},
  {unit:"2", section:"2.2", q:"Which sequence best describes how sound travels through the ear?", options:["Ear canal → eardrum → tiny bones → cochlea","Cochlea → eardrum → ear canal → brain","Eardrum → retina → tiny bones → cochlea","Outer ear → optic nerve → brain"], answer:0, explanation:"The outer ear guides sound through the canal to the eardrum, then the middle-ear bones pass vibrations to the cochlea."},
  {unit:"2", section:"2.2", q:"What is the main job of the three tiny bones in the middle ear?", options:["They pass eardrum vibrations on to the inner ear","They make earwax","They detect colour","They keep the head upright"], answer:0, explanation:"The small bones carry vibrations from the eardrum towards the inner ear."},
  {unit:"2", section:"2.2", q:"How does the cochlea help turn sound into a message the brain can use?", options:["Moving fluid bends hair cells, which start nerve signals","It focuses light onto the retina","It sends air directly into the brain","It moves the jaw to match each sound"], answer:0, explanation:"Vibrations move fluid in the cochlea. This bends hair cells and leads to signals travelling along nerves."},
  {unit:"2", section:"2.2", q:"Which structure is most directly involved in sensing head movement and helping with balance?", options:["The vestibular system in the inner ear","The lens in the eye","The taste buds on the tongue","The large intestine"], answer:0, explanation:"The vestibular system in the inner ear detects movement and helps maintain balance."},
  {unit:"2", section:"2.2", q:"What do the fluid-filled semicircular canals mainly help detect?", options:["Rotational movements of the head","The colour of nearby objects","Changes in blood sugar","The taste of food"], answer:0, explanation:"Movement of fluid in the semicircular canals helps the brain detect head rotation."},
  {unit:"2", section:"2.2", q:"Why can looking at a stable point help someone feel steadier while moving?", options:["Vision gives the brain another source of information about movement","The eyes stop the inner ear from working","The retina controls the leg muscles directly","Light makes the vestibular fluid stop moving"], answer:0, explanation:"The brain combines visual information with inner-ear and body-position signals to maintain balance."},
  {unit:"2", section:"2.2", q:"A person feels dizzy after spinning, even after they stop. What is a likely reason?", options:["Fluid in the semicircular canals continues moving briefly","The eardrum has become the retina","The pupil is still changing shape","The cochlea has stopped sending every signal"], answer:0, explanation:"After spinning stops, inner-ear fluid can keep moving for a short time and make the brain sense continued motion."},
  {unit:"2", section:"2.2", q:"What could happen if the tiny hair cells in the cochlea were badly damaged?", options:["Sound vibrations would be less effectively changed into nerve signals","The eye would lose its blind spot","The tongue could not sense sweetness","The body would lose its sense of time"], answer:0, explanation:"Cochlear hair cells help convert sound vibrations into signals for the brain."},
  {unit:"2", section:"2.2", q:"Why is balance not controlled by the inner ear alone?", options:["The brain also uses information from vision and body-position senses","The inner ear only detects taste","The brain cannot process movement","Balance depends only on hearing loud sounds"], answer:0, explanation:"The brain combines inner-ear signals with information from the eyes and proprioception."},
  {unit:"2", section:"2.2", q:"What is the difference between hearing and balance in the ear?", options:["The cochlea supports hearing; the vestibular system supports balance","The cochlea controls balance; the retina supports hearing","Both are controlled only by the outer ear","Hearing happens in the eardrum, but balance happens in the tongue"], answer:0, explanation:"The cochlea processes sound, while vestibular structures in the inner ear detect movement and support balance."},
  {unit:"2", section:"2.3", q:"What do smell receptors in the nose detect?", options:["Chemical molecules in the air","Light waves from the Sun","Pressure inside the joints","Vibrations in the eardrum"], answer:0, explanation:"Olfactory receptors respond to chemicals carried in the air."},
  {unit:"2", section:"2.3", q:"How does proprioception help you pick up a cup without watching your hand?", options:["It tells the brain where body parts are and how they are moving","It measures the cup's colour","It detects the cup's smell","It blocks pain signals from the hand"], answer:0, explanation:"Proprioception gives the brain information about the position and movement of body parts."},
  {unit:"2", section:"2.3", q:"Which statement best separates nociception from pain?", options:["Nociception detects possible harm; pain is the brain's experience of it","Nociception is a taste; pain is a smell","They are exactly the same process","Pain is detected only by the eyes"], answer:0, explanation:"Nociceptors detect potentially harmful stimuli. Pain is the experience created by the brain from many signals."},
  {unit:"2", section:"2.3", q:"What information do thermoreceptors provide?", options:["Changes in heat and cold","The position of each finger","The colour of food","The speed of sound"], answer:0, explanation:"Thermoreceptors help the body sense temperature."},
  {unit:"2", section:"2.3", q:"Why might a withdrawal reflex begin before a person is fully aware of pain?", options:["The spinal cord can start a fast protective response before the brain finishes processing the signal","The skin sends signals straight to the muscles without nerves","Pain only begins after the movement","The reflex is controlled by the stomach"], answer:0, explanation:"A fast spinal reflex can move the body away from danger while the brain is still processing the signal."},
  {unit:"2", section:"2.3", q:"Why can histamine make an itchy area feel worse?", options:["It can activate or sensitise itch-related nerve endings","It turns the skin into muscle","It blocks every signal from reaching the brain","It changes pain into sound"], answer:0, explanation:"Histamine released during some skin reactions can activate itch-sensitive nerve endings."},
  {unit:"2", section:"2.3", q:"Why is it difficult to tickle yourself?", options:["The brain predicts your own movement and reduces the surprise","Your skin has no touch receptors","The spinal cord blocks all touch signals","Your hands cannot feel their own movement"], answer:0, explanation:"The brain predicts the sensation caused by your own movement, so it is less surprising than a tickle from someone else."},
  {unit:"2", section:"2.3", q:"What does chronception refer to?", options:["The sense of time and the body's internal timing","The sense of body position","The ability to detect colour","The ability to taste bitter food"], answer:0, explanation:"Chronception is the perception of time, supported in part by the body's internal clock."},
  {unit:"2", section:"2.3", q:"What is synesthesia?", options:["A condition where one kind of sense can trigger an additional sensory experience","A complete loss of hearing","A reflex that moves the hand away from heat","The process of digesting fats"], answer:0, explanation:"In synesthesia, a stimulus in one sense can automatically produce an experience in another, such as seeing a colour with a sound."},
  {unit:"2", section:"2.3", q:"Why can the brain reduce pain signals in some situations?", options:["Nerve pathways can increase or inhibit signals before they are experienced as pain","The brain stops receiving all information from the body","Pain receptors disappear when a person is busy","The eyes turn pain into colour"], answer:0, explanation:"Pain pathways can be adjusted by the nervous system, so the strength of the signal reaching the brain can change."},
  {unit:"2", section:"2.3", q:"Why might a person feel unsteady with their eyes closed?", options:["They lose some visual information that normally helps the brain track balance","Their inner ear stops producing fluid","Their muscles stop sensing temperature","Their sense of smell becomes stronger"], answer:0, explanation:"Balance uses information from vision as well as the inner ear and proprioception."},
  {unit:"2", section:"2.4", q:"Which taste is often described as savoury and is linked to glutamate?", options:["Umami","Bitter","Sour","Sweet"], answer:0, explanation:"Umami is the savoury taste associated with glutamate-rich foods."},
  {unit:"2", section:"2.4", q:"What does saliva do before food reaches the stomach?", options:["Moistens food and starts breaking down some starch","Absorbs all nutrients into the blood","Produces bile to digest fat","Moves waste into the rectum"], answer:0, explanation:"Saliva moistens food and contains enzymes that begin digestion in the mouth."},
  {unit:"2", section:"2.4", q:"How does the body help keep swallowed food out of the airway?", options:["A reflex closes the airway as food is directed into the oesophagus","The stomach closes the mouth","The tongue sends food into the nose","The pancreas blocks the windpipe"], answer:0, explanation:"During swallowing, coordinated movements and a reflex protect the airway while food enters the oesophagus."},
  {unit:"2", section:"2.4", q:"What moves food along the oesophagus towards the stomach?", options:["Waves of muscle contraction called peristalsis","Gravity alone, in every body position","Air moving through the lungs","The beating of the heart"], answer:0, explanation:"Peristalsis is a series of muscle contractions that pushes food along the digestive tract."},
  {unit:"2", section:"2.4", q:"Why does the stomach need a protective mucus lining?", options:["It helps protect the stomach wall from acid and digestive enzymes","It stops the stomach from moving","It turns food into oxygen","It absorbs all vitamins directly"], answer:0, explanation:"The stomach's mucus barrier helps protect its own tissue from the acidic digestive mixture."},
  {unit:"2", section:"2.4", q:"What is the main benefit of stomach churning?", options:["It mixes food with digestive juices and breaks it into a softer mixture","It sends food directly into the blood","It produces taste receptors","It removes water from the body"], answer:0, explanation:"Muscle contractions churn food and mix it with acid and enzymes to continue digestion."},
  {unit:"2", section:"2.4", q:"Why does the pancreas release bicarbonate into the small intestine?", options:["It helps neutralise acidic material arriving from the stomach","It makes the stomach more acidic","It moves oxygen into the blood","It stores undigested food"], answer:0, explanation:"Bicarbonate helps make the mixture less acidic as it enters the small intestine."},
  {unit:"2", section:"2.4", q:"How do villi help the small intestine absorb nutrients?", options:["They greatly increase the intestine's surface area","They stop food from being digested","They store bile between meals","They push food back into the stomach"], answer:0, explanation:"The many tiny villi create a large surface area where digested nutrients can be absorbed."},
  {unit:"2", section:"2.4", q:"What is one important job of the large intestine?", options:["Absorbing water from the remaining material","Making saliva","Focusing light on the retina","Breaking food with teeth"], answer:0, explanation:"The large intestine absorbs water from material that was not digested earlier."},
  {unit:"2", section:"2.4", q:"How can dietary fibre support healthy movement through the gut?", options:["It adds bulk and helps material move through the intestines","It replaces all digestive enzymes","It prevents the stomach from churning","It turns protein directly into vitamins"], answer:0, explanation:"Fibre helps add bulk to stool and supports movement through the digestive tract."},
  {unit:"2", section:"2.5", q:"Which skin cells produce melanin?", options:["Melanocytes","Red blood cells","Hair cells","Nociceptors"], answer:0, explanation:"Melanocytes produce melanin, a pigment that absorbs some ultraviolet radiation."},
  {unit:"2", section:"2.5", q:"What is one way melanin helps protect the skin?", options:["It absorbs some UV radiation before it can damage deeper cells","It reflects every type of light completely","It repairs every DNA change instantly","It prevents the skin from making new cells"], answer:0, explanation:"Melanin absorbs some UV energy and provides partial protection, but it does not block all damage."},
  {unit:"2", section:"2.5", q:"Why is a suntan not proof that the skin is unharmed?", options:["Tanning is a response to UV exposure, which can also damage cell DNA","A tan means no UV reached the skin","Only cold weather can damage skin","Melanin is made only when the skin is covered"], answer:0, explanation:"A tan follows UV exposure. The same exposure can damage DNA in skin cells."},
  {unit:"2", section:"2.5", q:"Which long-term effect is linked to repeated or intense UV exposure?", options:["Premature skin ageing and a higher risk of skin cancer","Improved hearing and balance","Permanent protection from all sunlight","Faster digestion"], answer:0, explanation:"Repeated or intense UV exposure can damage skin and increase the risk of early ageing and skin cancer."},
  {unit:"2", section:"2.5", q:"Why can UV radiation damage skin even on a cool day?", options:["UV exposure is not the same thing as feeling hot","UV only exists when the air is warm","Cold air turns into UV light","The skin stops sensing temperature in sunlight"], answer:0, explanation:"Temperature and UV radiation are different. A cool day can still have UV exposure."},
  {unit:"2", section:"2.5", q:"What does the skin's outer layer mainly do?", options:["Acts as a barrier between the body and the outside environment","Turns sound waves into nerve signals","Digests carbohydrates","Controls the movement of the eye lens"], answer:0, explanation:"The skin forms a protective barrier at the body's surface."},
  {unit:"2", section:"2.5", q:"Why is melanin only partial protection from the Sun?", options:["Some UV can still reach and damage skin cells","Melanin is found only in the hair","Melanin blocks visible light but not UV","The body removes all melanin after one hour"], answer:0, explanation:"Melanin absorbs some UV but does not prevent all radiation from reaching skin cells."},
  {unit:"2", section:"2.5", q:"Which plan best reduces UV exposure during a long day outside?", options:["Use shade, protective clothing and sunscreen","Rely only on a tan from earlier in the day","Avoid water but stay in direct sunlight","Wear sunglasses but leave all skin uncovered"], answer:0, explanation:"Using several forms of protection together reduces the amount of UV reaching the skin."},
  {unit:"2", section:"2.5", q:"Which statement best explains why a body's natural tanning response is not enough protection?", options:["Melanin absorbs some UV, but it cannot prevent all UV damage","A tan means the skin has stopped making melanin","Tanning blocks all UV from reaching DNA","Melanin only protects the skin from cold"], answer:0, explanation:"Melanin offers some protection, but UV can still reach skin cells and damage their DNA."}
*/];

let unit3Questions = [/*
  {unit:"3.1",q:"Explain why the immune system needs both rapid general defences and slower, targeted defences.",answer:"Innate defences act quickly and broadly, while adaptive immunity targets particular antigens and can form memory cells for a faster later response.",criteria:[["innate","general","broad"],["adaptive","specific","target"],["memory","remember","faster later"]],explanation:"A complete comparison connects rapid, broad innate responses with targeted adaptive responses and immune memory."},
  {unit:"3.1",q:"How do physical barriers reduce the chance that an infection will begin, and what happens if a pathogen gets past them?",answer:"Barriers such as skin and mucus block entry; if pathogens pass them, innate immune responses such as inflammation and immune cells respond.",criteria:[["skin","barrier","mucus"],["pathogen","germ","microbe"],["innate","inflammation","immune cell"]],explanation:"Barriers help prevent entry; innate responses act when pathogens get beyond them."},
  {unit:"3.1",q:"Distinguish an antigen from an antibody and explain how they interact.",answer:"An antigen is a molecule recognised as a target; an antibody is a protein that binds a matching antigen.",criteria:[["antigen","target"],["antibody","protein"],["bind","match","recognise"]],explanation:"Antibodies are made to bind particular antigens; the two terms are not interchangeable."},
  {unit:"3.1",q:"Describe how B cells contribute to a targeted immune response.",answer:"B cells recognise specific antigens and can develop into cells that produce matching antibodies; some become memory cells.",criteria:[["b cell","b-cell","lymphocyte"],["antibody","antibodies"],["memory","specific antigen","matching antigen"]],explanation:"B cells contribute through antigen-specific antibodies and, in some cases, immune memory."},
  {unit:"3.1",q:"Compare the roles of helper T cells and cytotoxic T cells.",answer:"Helper T cells coordinate or activate other immune cells, while cytotoxic T cells kill infected or abnormal body cells.",criteria:[["helper t","coordinate","activate"],["cytotoxic","killer t"],["infected cell","abnormal cell","kill"]],explanation:"Helper T cells coordinate responses; cytotoxic T cells kill infected or abnormal cells."},
  {unit:"3.1",q:"Why can a later exposure to a previously encountered pathogen produce a faster response?",answer:"Adaptive immunity can leave memory cells that recognise the pathogen's antigens and respond more quickly on re-exposure.",criteria:[["adaptive","memory cell","memory cells"],["antigen","recognise","recognize"],["faster","quickly","second exposure","re-exposure"]],explanation:"Memory cells help the adaptive system recognise a familiar antigen and respond faster."},
  {unit:"3.1",q:"Explain how inflammation can help defend the body, while also causing noticeable symptoms.",answer:"Inflammation brings immune activity and blood flow to affected tissue; this can help fight infection but also cause redness, warmth, swelling or pain.",criteria:[["blood flow","immune cell","immune response"],["infection","pathogen","injury"],["redness","warmth","swelling","pain"]],explanation:"Inflammation supports a local defence response and produces familiar signs such as redness or swelling."},
  {unit:"3.1",q:"Why is an allergic reaction different from the body's response to a dangerous pathogen?",answer:"An allergy is an immune response to a normally harmless substance, such as pollen, and can involve histamine and symptoms like itching or swelling.",criteria:[["harmless","pollen","allergen"],["immune response","immune system"],["histamine","itch","swelling","allergy"]],explanation:"An allergy mistakenly treats a generally harmless allergen as a threat; histamine can contribute to symptoms."},
  {unit:"3.1",q:"What is the role of histamine in many allergic symptoms?",answer:"Histamine released during an allergic response affects nearby tissues and blood vessels, contributing to itching, swelling or inflammation.",criteria:[["histamine"],["allergy","allergic","immune response"],["itch","swelling","inflammation","blood vessel"]],explanation:"Histamine is a signalling chemical that contributes to symptoms such as itch and swelling."},
  {unit:"3.1",q:"Explain why a severe allergic reaction can become dangerous beyond the original contact site.",answer:"A widespread reaction can cause swelling or breathing and circulation problems; severe anaphylaxis needs urgent medical treatment.",criteria:[["widespread","whole body","systemic"],["breathing","airway","circulation","blood pressure"],["anaphylaxis","emergency","urgent"]],explanation:"A severe systemic reaction can impair breathing or circulation and is a medical emergency."},
  {unit:"3.1",q:"What goes wrong in an autoimmune disease?",answer:"The immune system fails to distinguish self from non-self correctly and attacks the body's own cells or tissues.",criteria:[["immune system","immune response"],["self","own"],["attack","damage","tissue"]],explanation:"Autoimmunity means immune activity is directed against the body's own tissues."},
  {unit:"3.1",q:"How can an infection trigger an autoimmune response in a susceptible person?",answer:"Immune activation during infection can mistakenly target similar-looking self molecules or expose self-antigens, leading to damage of the body's tissues.",criteria:[["infection","pathogen"],["self antigen","self-antigen","own tissue","similar"],["immune response","attack","damage"]],explanation:"In susceptible people, immune responses associated with infection can become misdirected toward self tissues."},
  {unit:"3.1",q:"Why can an immune response against insulin-producing cells affect blood-sugar control?",answer:"If immune cells damage insulin-producing pancreatic cells, the body makes too little insulin to regulate blood glucose normally.",criteria:[["pancreas","insulin-producing","beta cell","beta-cell"],["insulin","less insulin"],["blood sugar","blood glucose","glucose"]],explanation:"Damage to insulin-producing cells reduces insulin, disrupting blood-glucose regulation."},
  {unit:"3.1",q:"Why does the immune system need ways to distinguish self from non-self?",answer:"It must target pathogens or abnormal cells while usually avoiding healthy body tissues; failure can cause infection or autoimmunity.",criteria:[["pathogen","foreign","non-self"],["healthy","own","self"],["autoimmune","attack own","damage tissue"]],explanation:"Correct recognition helps attack threats without damaging healthy self tissues."},
  {unit:"3.1",q:"Why can a transplanted organ be rejected even when it is healthy?",answer:"The recipient's immune system may recognise donor antigens or tissue markers as foreign and attack the transplanted cells.",criteria:[["transplant","donor organ","donor tissue"],["foreign","different","mismatch"],["immune system","attack","reject"]],explanation:"A recipient can recognise differences in donor tissue as non-self and mount an immune response."},
  {unit:"3.1",q:"How do tissue matching and immunosuppressant medicines help after transplantation?",answer:"Matching reduces immune-recognition differences, while immunosuppressants reduce the recipient's immune attack; they also increase infection risk.",criteria:[["match","matching","compatible"],["immunosuppress","suppress immune"],["rejection","infection risk","infection"]],explanation:"Matching and immunosuppression reduce rejection, but a suppressed immune system is less able to fight infections."},
  {unit:"3.1",q:"What is the difference between an immune response to a pathogen and an allergy?",answer:"A pathogen can cause infection and harm; an allergy is an excessive or misdirected response to a normally harmless allergen.",criteria:[["pathogen","infection","germ"],["harmless","allergen","pollen"],["allergy","allergic","overreact","misdirected"]],explanation:"The key distinction is the target: an infection-causing pathogen versus a normally harmless allergen."},
  {unit:"3.1",q:"Why can the same immune defence protect against infection but also contribute to tissue damage?",answer:"Inflammation and immune cells help remove pathogens, but an excessive, prolonged or misdirected response can harm nearby or self tissues.",criteria:[["pathogen","infection","defend"],["inflammation","immune cell","immune response"],["damage","excessive","misdirected","own tissue"]],explanation:"Protective immune processes can damage tissue when they are too strong, prolonged or aimed incorrectly."},
  {unit:"3.1",q:"How are antibodies useful, and why are they not a complete defence by themselves?",answer:"Antibodies bind specific antigens and help mark or neutralise threats, but other cells and immune processes are needed to remove infection and coordinate defence.",criteria:[["bind","recognise","match"],["antigen","pathogen"],["other cells","immune system","not alone","coordinate"]],explanation:"Antibodies are one part of a coordinated response, not the entire immune system."},
  {unit:"3.1",q:"Why might a virus-infected body cell become a target for cytotoxic T cells?",answer:"The infected cell can display viral antigens, allowing cytotoxic T cells to recognise and destroy it before it produces more virus.",criteria:[["virus","viral"],["antigen","display","recognise"],["cytotoxic t","kill","destroy","infected cell"]],explanation:"Cytotoxic T cells can recognise infected cells and kill them, limiting viral production."},
  {unit:"3.1",q:"How can immune memory make vaccination useful without requiring the full disease first?",answer:"A vaccine exposes the immune system to a safe form or part of an antigen, helping create memory cells so later exposure triggers a faster response.",criteria:[["vaccine","vaccination"],["antigen","safe form","part"],["memory","faster response","later exposure"]],explanation:"Vaccination trains adaptive immune memory so a later encounter can prompt a faster defence."},
  {unit:"3.1",q:"What is the difference between innate and adaptive immunity in how they recognise threats?",answer:"Innate immunity uses broad patterns and responds quickly; adaptive immunity recognises particular antigens and can build specific memory.",criteria:[["innate","broad","general"],["adaptive","specific","particular antigen"],["memory","quick","rapid"]],explanation:"Innate defence is rapid and broad; adaptive defence is antigen-specific and can form memory."},
  {unit:"3.1",q:"Why can suppressing the immune system help one condition but create another risk?",answer:"It can reduce harmful immune attacks, such as transplant rejection or autoimmunity, but also makes infections easier to acquire or harder to control.",criteria:[["reduce","suppress","prevent"],["rejection","autoimmune","immune attack"],["infection","pathogen","less able to fight"]],explanation:"Immunosuppression can control harmful responses but lowers protection against infection."},
  {unit:"3.1",q:"Explain why allergy symptoms do not by themselves prove that a substance is an infectious pathogen.",answer:"Allergens can be harmless substances that trigger immune signalling such as histamine; symptoms reflect the response, not proof of infection.",criteria:[["harmless","allergen","pollen"],["histamine","immune response","immune reaction"],["not infection","not pathogen","symptom","response"]],explanation:"Symptoms can result from an immune reaction to a harmless allergen and do not establish infection."},
  {unit:"3.1",q:"Describe a cause-and-effect chain linking a pathogen's entry to an adaptive immune response.",answer:"A pathogen crosses a barrier, immune cells detect its antigens, and adaptive B or T cells respond specifically; memory cells may remain afterward.",criteria:[["barrier","enter","entry"],["antigen","detect","recognise"],["b cell","t cell","adaptive"],["memory"]],explanation:"The chain runs from entry and antigen recognition to a targeted B- or T-cell response and possible memory."},
  {unit:"3.2",q:"What does the word microbiome refer to, and why can it change from one body site to another?",answer:"A microbiome is the community of microbes in an environment; the gut, mouth and skin have different conditions and therefore different communities.",criteria:[["community","microbes","microorganisms"],["environment","ecosystem","body site"],["gut","mouth","skin","different conditions"]],explanation:"Microbiomes are communities shaped by their environment, so different body sites host different microbes."},
  {unit:"3.2",q:"Why is it inaccurate to describe all bacteria in the body as harmful?",answer:"Many bacteria are harmless or beneficial, helping with digestion, useful compounds or competition against pathogens; effects depend on species and context.",criteria:[["not all","many","beneficial","helpful"],["digestion","nutrient","compound","compete"],["pathogen","context","species"]],explanation:"Many bacteria contribute to normal body functions; whether a microbe is harmful depends on its identity and setting."},
  {unit:"3.2",q:"Give two ways a healthy gut microbial community can support its human host.",answer:"Gut microbes can help break down food or make useful compounds, and they can compete with harmful microbes or support immune development.",criteria:[["digest","break down food","food"],["compound","vitamin","nutrient"],["compete","pathogen","immune"]],explanation:"Examples include helping with digestion, producing useful compounds, competing with pathogens and supporting immune development."},
  {unit:"3.2",q:"How can the same microbe be helpful in one setting but harmful in another?",answer:"Its effect depends on its species, location, abundance and the host's condition; a normally harmless organism can cause disease if it reaches another site or grows excessively.",criteria:[["location","site","where"],["abundance","overgrow","too many"],["host","condition","disease","harmful"]],explanation:"Microbial effects depend on context, including location, abundance and host health."},
  {unit:"3.2",q:"Compare bacteria, fungi, archaea and viruses as types of microbes.",answer:"Bacteria and archaea are distinct single-celled groups; fungi are a separate group of organisms, while viruses are non-cellular and reproduce using host cells.",criteria:[["bacteria","bacterial"],["archaea","fungi"],["virus","non-cellular","not cells"],["host cell","host cells"]],explanation:"These groups are not interchangeable; viruses are non-cellular and rely on host cells to reproduce."},
  {unit:"3.2",q:"Why are viruses usually not classified as living cells, and how do they reproduce?",answer:"Viruses lack cellular structure and cannot reproduce independently; they use a host cell's machinery to make copies.",criteria:[["not cells","non-cellular","lack cells"],["host cell","host"],["reproduce","copies","replicate","machinery"]],explanation:"Viruses do not reproduce on their own; they use host-cell machinery."},
  {unit:"3.2",q:"How can bacteriophages affect bacteria, and why does that not make them ordinary bacteria?",answer:"Bacteriophages are viruses that infect bacteria and use bacterial cells to reproduce; they are not bacterial cells themselves.",criteria:[["bacteriophage","phage"],["virus","infect"],["bacteria","bacterial cell"],["not bacteria","host cell","reproduce"]],explanation:"A bacteriophage is a virus that infects bacteria, not a kind of bacterium."},
  {unit:"3.2",q:"Why can loss of microbial diversity sometimes make an ecosystem less resilient?",answer:"If many microbial types are lost, fewer roles or alternative species remain to maintain functions and limit harmful organisms when conditions change.",criteria:[["diversity","different species","microbes"],["roles","functions","balance"],["resilient","change","harmful"]],explanation:"Diverse communities can provide overlapping functions and resist disruption better than depleted communities."},
  {unit:"3.2",q:"Why does the label 'good microbe' or 'bad microbe' need context?",answer:"A microbe's effect can change with its location, amount and host; one may support normal functions in one place but cause disease elsewhere or when overgrown.",criteria:[["location","place","site"],["amount","abundance","overgrow"],["host","disease","helpful","harmful"]],explanation:"Microbes cannot always be classified as simply good or bad; their effects depend on context."},
  {unit:"3.2",q:"Why do antibiotics not cure illnesses caused only by viruses?",answer:"Antibiotics target bacterial structures or processes, while viruses reproduce inside host cells and do not have those bacterial targets.",criteria:[["bacteria","bacterial"],["target","structure","process"],["virus","host cell","not bacteria"]],explanation:"Antibiotics act on bacterial targets, which viruses do not possess."},
  {unit:"3.2",q:"Explain how antibiotic use can make a resistant bacterial population more common without deliberately changing each bacterium.",answer:"Some bacteria already carry resistance variations; antibiotics kill susceptible bacteria more readily, leaving resistant survivors to reproduce and pass resistance on.",criteria:[["variation","already resistant","resistance gene"],["susceptible","sensitive","kill"],["survive","reproduce","pass","spread"]],explanation:"Antibiotics select among existing variation: resistant survivors reproduce and increase in frequency."},
  {unit:"3.2",q:"Why is antibiotic overuse described as a selection pressure?",answer:"Frequent or unnecessary exposure gives resistant bacteria a survival advantage over susceptible ones, so resistance becomes more common.",criteria:[["unnecessary","overuse","frequent"],["resistant","resistance"],["survive","advantage","more common","selection"]],explanation:"Overuse favours resistant bacteria because susceptible ones are more likely to be removed."},
  {unit:"3.2",q:"Describe two ways bacteria can resist an antibiotic.",answer:"Bacteria may destroy or modify a drug with enzymes, change the drug's target, reduce drug entry or pump it out.",criteria:[["enzyme","destroy","modify"],["target","change","mutation"],["pump","efflux","entry","block"]],explanation:"Resistance mechanisms include drug-destroying enzymes, altered targets, reduced entry and efflux pumps."},
  {unit:"3.2",q:"What makes a bacterium such as MRSA a 'superbug'?",answer:"MRSA is a strain of Staphylococcus aureus resistant to methicillin and often other antibiotics, making infections harder to treat.",criteria:[["mrsa","staphylococcus aureus"],["methicillin","antibiotic"],["resistant","harder to treat","multiple"]],explanation:"MRSA resists methicillin and can resist other drugs, narrowing treatment options."},
  {unit:"3.2",q:"Why are antibiotic-resistant infections especially concerning in hospitals?",answer:"Hospitals have vulnerable patients, frequent antibiotic use and close contact, which can favour resistant microbes and allow them to spread.",criteria:[["vulnerable","patient","ill"],["antibiotic use","selection","resistance"],["spread","contact","hospital"]],explanation:"Vulnerability, selection pressure and opportunities for transmission combine in healthcare settings."},
  {unit:"3.2",q:"How can infection-control practices slow the spread of resistant bacteria without directly killing them?",answer:"Hand hygiene, cleaning, protective equipment and isolating contagious patients reduce transmission between people and contaminated surfaces.",criteria:[["hand","hygiene","wash"],["clean","surface","equipment"],["transmission","spread","isolate"]],explanation:"Infection control interrupts routes of transmission and reduces opportunities for resistant bacteria to spread."},
  {unit:"3.2",q:"Why can antibiotics disrupt helpful microbes as well as disease-causing bacteria?",answer:"Antibiotics can affect susceptible bacteria beyond the pathogen, reducing helpful members of the microbiome and disturbing its balance.",criteria:[["helpful","beneficial","normal"],["microbiome","gut bacteria","microbes"],["balance","disrupt","kill"]],explanation:"Antibiotics may affect non-target susceptible bacteria and change the microbial community."},
  {unit:"3.2",q:"How might a disrupted microbiome make it easier for a harmful microbe to grow?",answer:"If helpful microbes that compete for space or resources are reduced, a pathogen may face less competition and expand.",criteria:[["helpful microbes","beneficial bacteria","normal bacteria"],["compete","competition","resources"],["pathogen","harmful","grow","expand"]],explanation:"Removing competitors can create an opportunity for a harmful organism to increase."},
  {unit:"3.2",q:"Why is it scientifically wrong to say that an individual bacterium becomes resistant because it 'tries' to survive treatment?",answer:"Resistance is not a deliberate choice; inherited variation or mutations allow some bacteria to survive, and treatment selects those survivors.",criteria:[["not deliberate","not choose","not try","variation","mutation"],["survive","resistant"],["selection","reproduce","inherit","pass on"]],explanation:"Resistance spreads through variation and natural selection, not through a bacterium deciding to adapt."},
  {unit:"3.2",q:"Explain why preventing infection can also help limit antibiotic resistance.",answer:"Fewer infections mean fewer antibiotic courses are needed and fewer resistant bacteria are selected or transmitted.",criteria:[["prevent","fewer infection"],["less antibiotic","fewer antibiotic","use"],["resistance","selection","spread"]],explanation:"Prevention reduces both antibiotic exposure and opportunities for resistant microbes to circulate."},
  {unit:"3.2",q:"How can bacteria transfer resistance to later generations?",answer:"Resistant bacteria reproduce and pass resistance genes to their offspring; some bacteria can also exchange genes with other bacteria.",criteria:[["reproduce","offspring","generation"],["resistance gene","gene","inherited"],["exchange","transfer","other bacteria"]],explanation:"Resistance can be inherited during reproduction and, in some cases, shared between bacteria."},
  {unit:"3.2",q:"What is meningitis, and why can it become an emergency?",answer:"Meningitis is inflammation of the membranes around the brain and spinal cord, sometimes caused by infection; it can progress rapidly and needs urgent medical assessment.",criteria:[["membrane","meninges","brain and spinal cord"],["inflammation","infection"],["urgent","emergency","rapid","medical"]],explanation:"Meningitis affects the protective membranes around the brain and spinal cord and can become serious quickly."},
  {unit:"3.2",q:"Why should suspected meningitis symptoms not be treated as proof of a particular microbe?",answer:"Symptoms such as fever, severe headache, stiff neck or light sensitivity can indicate meningitis, but diagnosis is needed to identify the cause and treatment.",criteria:[["fever","headache","stiff neck","light sensitivity"],["symptom","not prove","diagnosis"],["cause","bacteria","virus","treatment"]],explanation:"Symptoms raise concern but do not by themselves identify the organism; urgent clinical diagnosis is needed."},
  {unit:"3.2",q:"How does the idea of the body as an ecosystem change the way we think about health?",answer:"Health depends not only on individual pathogens but also on interactions among host, microbes and environment; disrupting the community can affect normal functions.",criteria:[["ecosystem","community","microbiome"],["interaction","host","environment"],["balance","function","disrupt"]],explanation:"The ecosystem view focuses on relationships among the body, microbes and surroundings, not only individual germs."},
  {unit:"3.2",q:"Why can the mouth microbiome provide evidence about a person's past as well as present health?",answer:"Microbial communities and their traces can persist in dental plaque or ancient remains, offering clues about diet, disease and past populations.",criteria:[["mouth","oral","dental","teeth"],["microbe","microbiome","plaque"],["past","ancient","diet","disease","population"]],explanation:"Oral microbes and preserved traces can reveal information about diet, disease and earlier populations."}
*/];
questions = window.fieldnotesQuestionBank.filter(item => !item.unit.startsWith("3."));
unit3Questions = window.fieldnotesQuestionBank.filter(item => item.unit.startsWith("3."));

const pageMap = {1:33,2:32,3:31,4:30,5:29,6:28,7:27,8:26,9:25,10:24,11:23,12:22,13:21,14:20,15:19,16:18,17:17,18:16,19:15,20:14,21:13,22:12,23:11,24:10,25:9,26:7,27:6,28:5,29:4,30:3,31:2,32:1};
const pageTitles = {
  1:"Earth: an incredible story",2:"Journey to Earth's centre",3:"Earth's structure",4:"Earth's atmosphere",5:"Air pollution and the greenhouse effect",
  6:"What if Earth had no Moon?",7:"Volcanic eruptions",9:"Cheetahs and wolves",10:"Strength and jumping",11:"Animal record-breakers",
  12:"Why crabs matter",13:"A crab's life cycle",14:"Animal brain anatomy",15:"Hibernation",16:"Animals and danger",
  17:"Where dangerous encounters happen",18:"Jellyfish and cassowaries",19:"Mosquitoes and polar bears",20:"Venom and predators",21:"Venomous animals",
  22:"Predators and their behaviour",23:"Hippos and sharks",24:"Crocodile anatomy",25:"Crocodile or alligator?",
  26:"Why do snakes shed their skin?",27:"The power of a bite",28:"Why do flies buzz?",29:"How penguins swim",
  30:"Giant prehistoric arthropods",31:"Prehistoric giants",32:"The megalodon",33:"Why do camels have humps?"
};
const imageName = (n, unit = "1") => {
  if (unit === "3" || unit.startsWith("3.")) return `unit3/photo_${n}_2026-12-03_22-03-12.jpg`;
  if (unit === "4" || unit.startsWith("4.")) return `unit4/photo_${n}_2026-12-05_17-32-28.jpg`;
  if (unit === "5" || unit.startsWith("5.")) {
    const timestamp = n <= 20 ? "2026-12-05_17-33-34" : "2026-12-05_17-33-35";
    return `unit5/photo_${n}_${timestamp}.jpg`;
  }
  if (unit === "2" || unit.startsWith("2.")) {
    const timestamp = n <= 17 ? "2026-12-02_20-44-46" : "2026-12-02_20-44-47";
    return `unit2/photo_${n}_${timestamp}.jpg`;
  }
  return `photo_${n}_2026-12-02_19-58-01.jpg`;
};
const unit2PhotoTitles = {
  1:"The science of vision",2:"Eye structure and protection",3:"How colour vision works",4:"How we see",5:"How animals see the world",
  6:"Animal eyes: snakes, rats and horses",7:"What are eye floaters?",8:"How ears work",9:"The vestibular system and balance",
  10:"Exploring the other senses",11:"The body's messengers",12:"Smell and reflexes",13:"Key nerves and reflexes",
  14:"How senses connect",15:"Balance and body position",16:"Pain and the body's internal clock",
  17:"Temperature and itch",18:"Why tickling makes us laugh",19:"The journey of food",20:"Saliva and digestion",
  21:"Chewing, saliva and swallowing",22:"Stomach, duodenum and pancreas",23:"Inside the stomach",24:"The small and large intestines",
  25:"How the intestine absorbs nutrients",26:"The rectum and waste",27:"Food and the digestive system",28:"Skin and ultraviolet light"
};
const allFilter = "all";
let activeUnit = "1.1";
let activeWordUnit = "1.1";
let wordDeck = [];
let wordIndex = 0;
let wordScore = 0;
let wordAnswered = false;
let wordProgress = JSON.parse(localStorage.getItem("fieldnotes-word-progress") || "{}");
let currentFilter = allFilter;
let galleryQuery = "";
let deck = [];
let questionIndex = 0;
let score = 0;
let answered = false;
let reviewed = new Set(JSON.parse(localStorage.getItem("fieldnotes-reviewed") || "[]"));
let correctTotal = Number(localStorage.getItem("fieldnotes-correct") || 0);

function setView(view) {
  document.querySelectorAll(".view-panel").forEach(panel => panel.classList.toggle("active", panel.id === `${view}View`));
  document.querySelectorAll(".nav-link").forEach(button => button.classList.toggle("active", button.dataset.view === view));
  if (view === "quiz" && deck.length === 0) startQuiz();
  window.scrollTo({top: 0, behavior: "smooth"});
}
document.querySelectorAll("[data-view]").forEach(button => button.addEventListener("click", () => setView(button.dataset.view)));
document.querySelectorAll("[data-go]").forEach(button => button.addEventListener("click", () => setView(button.dataset.go)));

function renderBookTabs() {
  const tabs = document.getElementById("bookTabs");
  tabs.innerHTML = bookUnits.map(unit => `<button class="unit-tab${unit.id === activeUnit ? " active" : ""}" data-unit="${unit.id}" role="tab" aria-selected="${unit.id === activeUnit}"><small>${unit.id}</small>${unit.title}</button>`).join("");
  tabs.querySelectorAll(".unit-tab").forEach(button => button.addEventListener("click", () => {
    activeUnit = button.dataset.unit;
    renderBookTabs();
    renderBook();
  }));
}
function renderBook() {
  const unit = bookUnits.find(item => item.id === activeUnit);
  const sourceLabel = unit.id.startsWith("1.")
    ? `PAGE ${pageMap[unit.image]}`
    : `UNIT ${unit.id[0]} · PHOTO ${String(unit.image).padStart(2,"0")}`;
  document.getElementById("bookContent").innerHTML = `
    <div class="book-photo"><img src="${imageName(unit.image, unit.id)}" alt="${sourceLabel}: ${unit.photoTitle}"><div class="book-photo-caption"><span>VISUAL SOURCE · ${sourceLabel}</span><b>${unit.photoTitle}</b></div></div>
    <article class="book-notes"><div class="chapter-kicker">UNIT ${unit.id} / ${unit.pages}</div><h3>${unit.subtitle}</h3><p class="chapter-intro">${unit.intro}</p>
      <div class="note-list">${unit.notes.map(([number,text]) => `<div class="note-item"><span>${number}</span><p>${text}</p></div>`).join("")}</div>
      <div class="source-note">A CLEAR, ORIGINAL SUMMARY BASED ON YOUR PHOTOS.</div>
    </article>`;
}

function renderWordTabs() {
  const tabs = document.getElementById("wordTabs");
  tabs.innerHTML = window.fieldnotesVocabulary.map(unit => {
    const progress = wordProgress[unit.id];
    const status = progress && progress.passed ? "PASSED" : progress ? `${progress.best}% BEST` : `${unit.words.length} WORDS`;
    return `<button class="unit-tab${unit.id === activeWordUnit ? " active" : ""}" data-word-unit="${unit.id}" role="tab" aria-selected="${unit.id === activeWordUnit}"><small>${unit.id} · ${status}</small>${unit.title}</button>`;
  }).join("");
  tabs.querySelectorAll(".unit-tab").forEach(button => button.addEventListener("click", () => {
    activeWordUnit = button.dataset.wordUnit;
    document.getElementById("wordTestArea").hidden = true;
    document.getElementById("wordListArea").hidden = false;
    renderWordTabs();
    renderWords();
  }));
}
function renderWords() {
  const unit = window.fieldnotesVocabulary.find(item => item.id === activeWordUnit);
  const progress = wordProgress[unit.id];
  document.getElementById("wordUnitSummary").textContent =
    `${unit.words.length} words · ${progress && progress.passed ? "Passed" : progress ? `Best score: ${progress.best}%` : "Not tested yet"}`;
  document.getElementById("wordGrid").innerHTML = unit.words.map(([word, meaning], index) =>
    `<article class="word-card"><span>${String(index + 1).padStart(2, "0")}</span><div><h3>${word}</h3><p>${meaning}</p></div></article>`
  ).join("");
}
function startWordTest() {
  const unit = window.fieldnotesVocabulary.find(item => item.id === activeWordUnit);
  wordDeck = shuffle(unit.words);
  wordIndex = 0;
  wordScore = 0;
  wordAnswered = false;
  document.getElementById("wordListArea").hidden = true;
  document.getElementById("wordTestArea").hidden = false;
  renderWordQuestion();
}
function renderWordQuestion() {
  const card = document.getElementById("wordTestArea");
  if (wordIndex >= wordDeck.length) {
    const percent = Math.round(wordScore / wordDeck.length * 1000) / 10;
    const passed = wordScore / wordDeck.length >= 0.7;
    const previous = wordProgress[activeWordUnit] || {best: 0, passed: false};
    wordProgress[activeWordUnit] = {
      best: Math.max(previous.best || 0, percent),
      passed: previous.passed || passed
    };
    localStorage.setItem("fieldnotes-word-progress", JSON.stringify(wordProgress));
    renderWordTabs();
    renderWords();
    card.innerHTML = `<div class="result-state"><div class="eyebrow">UNIT ${activeWordUnit} · TEST COMPLETE</div><div class="result-score">${percent}<span style="font-size:25px;color:#879086">%</span></div><h3>${passed ? "Unit passed." : "Keep practising."}</h3><p>You got ${wordScore} of ${wordDeck.length} words right. ${passed ? "You reached the 70% pass mark." : "You need 70% or higher to pass. Review the words and try again."}</p><div class="word-result-actions"><button class="button button-outline" id="reviewWordList">Review words</button><button class="button button-dark" id="retryWordTest">Try again ↻</button></div></div>`;
    document.getElementById("reviewWordList").addEventListener("click", () => {
      card.hidden = true;
      document.getElementById("wordListArea").hidden = false;
    });
    document.getElementById("retryWordTest").addEventListener("click", startWordTest);
    return;
  }
  wordAnswered = false;
  const [word, meaning] = wordDeck[wordIndex];
  card.innerHTML = `<div class="quiz-meta"><span><strong>UNIT ${activeWordUnit}</strong> · WORD ${wordIndex + 1} OF ${wordDeck.length}</span><span>${wordScore} CORRECT</span></div>
    <div class="quiz-progress"><i style="width:${wordIndex / wordDeck.length * 100}%"></i></div>
    <h3 class="question-text">What does <em>${word}</em> mean?</h3>
    <label class="written-answer-label" for="wordWrittenAnswer">WRITE THE MEANING IN ENGLISH</label>
    <textarea class="written-answer" id="wordWrittenAnswer" rows="3" placeholder="Type the meaning yourself..." ${wordAnswered ? "disabled" : ""}></textarea>
    <p class="written-answer-help">Capitalization and punctuation do not matter. Close spelling, synonyms and a few key meaning words are accepted.</p>
    <div class="answer-feedback" id="wordAnswerFeedback" aria-live="polite"></div>
    <div class="quiz-footer"><span>WRITE YOUR ANSWER</span><div class="written-actions"><button class="button button-outline" id="checkWordAnswer" disabled>Check answer</button><button class="next-button" id="nextWordQuestion" disabled>${wordIndex === wordDeck.length - 1 ? "See results →" : "Next word →"}</button></div></div>`;
  const answerInput = document.getElementById("wordWrittenAnswer");
  const checkButton = document.getElementById("checkWordAnswer");
  answerInput.addEventListener("input", () => {
    checkButton.disabled = !answerInput.value.trim() || wordAnswered;
  });
  checkButton.addEventListener("click", () => {
    if (wordAnswered) return;
    wordAnswered = true;
    const correct = matchesVocabularyMeaning(answerInput.value, meaning);
    if (correct) wordScore++;
    answerInput.disabled = true;
    checkButton.disabled = true;
    const feedback = document.getElementById("wordAnswerFeedback");
    feedback.classList.toggle("wrong", !correct);
    feedback.innerHTML = `<strong>${correct ? "Correct." : "Not quite."}</strong> ${correct ? "" : `The meaning is: ${meaning}`}`;
    document.getElementById("nextWordQuestion").disabled = false;
  });
  document.getElementById("nextWordQuestion").addEventListener("click", () => {
    wordIndex++;
    renderWordQuestion();
  });
}
function matchesVocabularyMeaning(response, meaning) {
  const ignoredWords = new Set(["a", "an", "the", "as", "at", "by", "for", "from", "in", "of", "on", "or", "to", "with"]);
  const expectedWords = meaning.toLowerCase().replace(/[-–—]/g, " ").replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(word => word && !ignoredWords.has(word));
  const responseWords = new Set(response.toLowerCase().replace(/[-–—]/g, " ").replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(Boolean));
  if (expectedWords.length === 0 || responseWords.size === 0) return false;

  const vocabularySynonyms = [
    ["center", "centre", "middle"],
    ["first", "initial", "earliest", "beginning"],
    ["different", "various", "diverse"],
    ["give", "provide", "offer"],
    ["made", "make", "create"],
    ["available", "provided", "accessible"],
    ["let", "allow"],
    ["go", "leave", "release"],
    ["think", "consider", "believe"],
    ["too", "very", "much", "excessively"],
    ["much", "many", "lots"],
    ["serious", "severe", "grave", "bad"],
    ["goal", "target", "aim", "objective"],
    ["start", "begin", "launch", "started"],
    ["main", "primary", "central", "key"],
    ["briefly", "shortly", "quickly", "summarily"],
    ["exact", "precise", "literal"],
    ["brave", "courageous", "heroic"],
    ["people", "person", "persons", "humans"],
    ["walking", "walk", "on foot"],
    ["remove", "take out", "pull out", "extract"],
    ["leave", "exit", "depart"],
    ["important", "significant", "key"],
    ["unexpected", "surprising", "sudden"],
    ["very", "extremely", "really"],
    ["worried", "concerned", "anxious"],
    ["excited", "thrilled", "enthusiastic"],
    ["below", "under", "underneath", "beneath"],
    ["extremely", "very", "really"],
    ["upset", "devastated", "distressed", "sad"],
    ["approval", "admiration", "praise"],
    ["central", "main", "core", "hub"],
    ["meet", "gather", "get together"],
    ["strong", "great", "intense"],
    ["love", "passion", "enthusiasm"],
    ["pay", "fee", "payment"],
    ["tools", "equipment", "items"],
    ["ideas", "suggestions", "brainstorm"],
    ["decide", "determine", "choose"],
    ["difficulty", "adversity", "hardship"],
    ["deal", "handle", "manage"],
    ["innovative", "groundbreaking", "new"],
    ["many", "numerous", "several"],
    ["likely", "expected", "probable"],
    ["dependence", "reliance"],
    ["factory", "processed"],
    ["inactive", "sedentary"],
    ["harm", "damage", "toll"],
    ["honest", "frank", "sincerely"],
    ["related", "relevant", "connected"],
    ["different", "distinct", "separate"]
  ];

  const normalizedResponseWords = [...responseWords];
  const uniqueExpectedWords = [...new Set(expectedWords)];
  const matchedCount = uniqueExpectedWords.filter(expectedWord => {
    return normalizedResponseWords.some(responseWord => {
      if (answerWordsMatch(responseWord, expectedWord)) return true;

      const synonymGroup = vocabularySynonyms.find(group =>
        group.includes(responseWord) || group.includes(expectedWord)
      );
      if (synonymGroup &&
          synonymGroup.includes(responseWord) &&
          synonymGroup.includes(expectedWord)) return true;

      if (responseWord.length < 4 || expectedWord.length < 4) return false;
      const distance = vocabularyLevenshteinDistance(responseWord, expectedWord);
      const maxDistance = Math.max(expectedWord.length, responseWord.length) >= 8 ? 2 : 1;
      return distance <= maxDistance;
    });
  }).length;

  if (uniqueExpectedWords.length === 1) return matchedCount === 1;
  if (uniqueExpectedWords.length === 2) return matchedCount >= 1;
  const required = Math.max(2, Math.ceil(uniqueExpectedWords.length * 0.6));
  return matchedCount >= required;
}

function vocabularyLevenshteinDistance(first, second) {
  const previous = Array.from({length: second.length + 1}, (_, index) => index);
  for (let firstIndex = 1; firstIndex <= first.length; firstIndex++) {
    const current = [firstIndex];
    for (let secondIndex = 1; secondIndex <= second.length; secondIndex++) {
      current[secondIndex] = Math.min(
        current[secondIndex - 1] + 1,
        previous[secondIndex] + 1,
        previous[secondIndex - 1] + (first[firstIndex - 1] === second[secondIndex - 1] ? 0 : 1)
      );
    }
    previous.splice(0, previous.length, ...current);
  }
  return previous[second.length];
}

function renderQuizSelect() {
  const allQuestions = [...questions, ...unit3Questions];
  const countForUnit = unit => allQuestions.filter(item => item.unit.startsWith(`${unit}.`)).length;
  document.getElementById("quizUnit").innerHTML =
    `<option value="all">All units · ${allQuestions.length} written questions</option>` +
    [1, 2, 3, 4, 5].map(unit => `<option value="${unit}">Unit ${unit} full test · ${countForUnit(unit)} written questions</option>`).join("") +
    bookUnits.map(unit => `<option value="${unit.id}">${unit.id} · ${unit.title}</option>`).join("");
}
function shuffle(items) {
  const shuffledItems = [...items];
  for (let i = shuffledItems.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledItems[i], shuffledItems[j]] = [shuffledItems[j], shuffledItems[i]];
  }
  return shuffledItems;
}
function startQuiz() {
  const selected = document.getElementById("quizUnit").value;
  const pool = selected === "all"
    ? [...questions, ...unit3Questions]
    : selected === "1"
      ? questions.filter(item => item.unit.startsWith("1."))
      : selected === "2"
        ? questions.filter(item => item.unit.startsWith("2."))
        : selected === "3"
          ? [...unit3Questions]
          : selected.startsWith("3.")
            ? unit3Questions.filter(item => item.unit === selected)
            : questions.filter(item => item.unit === selected || item.unit.startsWith(`${selected}.`) || item.section === selected);
  deck = shuffle(pool);
  questionIndex = 0;
  score = 0;
  answered = false;
  renderQuestion();
}
function renderQuestion() {
  const card = document.getElementById("quizCard");
  if (questionIndex >= deck.length) {
    const percent = deck.length ? Math.round(score / deck.length * 100) : 0;
    card.innerHTML = `<div class="result-state"><div class="eyebrow">SESSION COMPLETE / ${deck.length} QUESTIONS</div><div class="result-score">${score}<span style="font-size:25px;color:#879086">/${deck.length}</span></div><h3>${percent >= 80 ? "Excellent work." : percent >= 50 ? "Good progress." : "Keep practising."}</h3><p>${percent >= 80 ? "You can connect the facts and explain why they matter." : "Review the chapters and photo archive, then try again. The questions will be shuffled."}</p><button class="button button-dark" id="againButton">Try again ↻</button></div>`;
    document.getElementById("againButton").addEventListener("click", startQuiz);
    return;
  }
  answered = false;
  const item = deck[questionIndex];
  const isWritten = Array.isArray(item.criteria);
  const itemIndex = questions.includes(item) ? questions.indexOf(item) : unit3Questions.indexOf(item);
  const questionId = `${item.unit}-${itemIndex}`;
  const previouslyReviewed = reviewedWritten.has(questionId);
  const unitLabel = item.section ? `UNIT ${item.unit} · SECTION ${item.section}` : `UNIT ${item.unit}`;
  if (isWritten) {
    card.innerHTML = `<div class="quiz-meta"><span><strong>${unitLabel}</strong> · QUESTION ${questionIndex + 1} OF ${deck.length}</span><span>${previouslyReviewed ? "REVIEW" : "NEW QUESTION"}</span></div>
      <div class="quiz-progress"><i style="width:${questionIndex / deck.length * 100}%"></i></div>
      <h3 class="question-text">${item.q}</h3>
      <label class="written-answer-label" for="writtenAnswer">WRITE YOUR ANSWER IN ENGLISH</label>
      <textarea class="written-answer" id="writtenAnswer" rows="5" placeholder="Explain your reasoning in your own words..."></textarea>
      <p class="written-answer-help">Exact wording is not required. Equivalent words are accepted when your answer includes the book's key facts.</p>
      <div class="answer-feedback" id="answerFeedback" aria-live="polite"></div>
      <div class="quiz-footer"><span>OPEN RESPONSE · ${previouslyReviewed ? "PRACTICE AGAIN" : "WRITE AND SUBMIT"}</span><div class="written-actions"><button class="button button-outline" id="submitAnswer" disabled>Check answer</button><button class="next-button" id="nextQuestion" disabled>${questionIndex === deck.length - 1 ? "See results →" : "Next question →"}</button></div></div>`;
    const textarea = document.getElementById("writtenAnswer");
    const submitButton = document.getElementById("submitAnswer");
    textarea.addEventListener("input", () => { submitButton.disabled = textarea.value.trim().length < 8 || answered; });
    submitButton.addEventListener("click", () => checkWrittenAnswer(textarea.value, item, questionId));
    document.getElementById("nextQuestion").addEventListener("click", () => { questionIndex++; renderQuestion(); });
    return;
  }
  const options = shuffle(item.options.map((text,index) => ({text,index})));
  card.innerHTML = `<div class="quiz-meta"><span><strong>${unitLabel}</strong> · QUESTION ${questionIndex + 1} OF ${deck.length}</span><span>${previouslyReviewed ? "REVIEW" : "NEW QUESTION"}</span></div>
    <div class="quiz-progress"><i style="width:${questionIndex / deck.length * 100}%"></i></div>
    <h3 class="question-text">${item.q}</h3>
    <div class="answer-list">${options.map((option,index) => `<button class="answer-option" data-answer="${option.index}"><span class="option-letter">${String.fromCharCode(65+index)}</span>${option.text}</button>`).join("")}</div>
    <div class="answer-feedback" id="answerFeedback" aria-live="polite"></div>
    <div class="quiz-footer"><span>THINK IT THROUGH — THEN CHOOSE</span><button class="next-button" id="nextQuestion" disabled>${questionIndex === deck.length - 1 ? "See results →" : "Next question →"}</button></div>`;
  card.querySelectorAll(".answer-option").forEach(button => button.addEventListener("click", () => selectAnswer(Number(button.dataset.answer), item, questionId)));
  document.getElementById("nextQuestion").addEventListener("click", () => { questionIndex++; renderQuestion(); });
}
function checkWrittenAnswer(response, item, questionId) {
  if (answered) return;
  const normalized = normalizeAnswer(response);
  const matched = item.criteria.filter(group => group.some(term => matchesAnswerTerm(normalized, term)));
  const required = Math.min(item.criteria.length, Math.max(2, Math.ceil(item.criteria.length * 0.6)));
  const correct = matched.length >= required || answerSemanticallyMatches(normalized, item);
  answered = true;
  reviewedWritten.add(questionId);
  localStorage.setItem("fieldnotes-written-reviewed", JSON.stringify([...reviewedWritten]));
  if (correct) {
    score++;
    correctTotal++;
    localStorage.setItem("fieldnotes-correct", String(correctTotal));
  }
  const missing = item.criteria.filter(group => !group.some(term => matchesAnswerTerm(normalized, term))).map(group => group[0]);
  const feedback = document.getElementById("answerFeedback");
  feedback.classList.toggle("wrong", !correct);
  feedback.innerHTML = `<strong>${correct ? "Accepted — your answer matches the key meaning." : "Not quite yet."}</strong> ${correct ? "" : `Matched ${matched.length} of ${item.criteria.length} key ideas. Review: ${missing.join(", ")}. `}<br><span class="model-answer"><b>One strong answer:</b> ${item.answer}</span>`;
  document.getElementById("submitAnswer").disabled = true;
  document.getElementById("nextQuestion").disabled = false;
  updateProgress();
}
function normalizeAnswer(text) {
  return text.toLowerCase().replace(/[-–—]/g, " ").replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
}
const answerSynonyms = [
  ["outer", "outside", "external", "exterior"],
  ["below", "under", "beneath"],
  ["layer", "shell"],
  ["solid", "hard", "firm"],
  ["liquid", "fluid"],
  ["current", "stream", "flow"],
  ["heat", "warmth", "thermal", "hot", "warm"],
  ["cool", "cold", "chilly", "winter", "lower temperature", "decrease temperature"],
  ["block", "cover", "close", "shade", "obscure", "screen"],
  ["sunlight", "sun light", "sun rays", "sun"],
  ["surface", "ground"],
  ["air", "atmosphere"],
  ["absorb", "take in"],
  ["send back", "return", "give back"],
  ["pollution", "contamination"],
  ["acid rain", "acidic rain", "acidic precipitation"],
  ["microbe", "microorganism", "germ"],
  ["bacteria", "bacterium"],
  ["fungi", "fungus"],
  ["colour", "color"],
  ["mould", "mold"],
  ["oesophagus", "esophagus", "food pipe"],
  ["rectum", "lower bowel"],
  ["swell", "swelling"],
  ["damage", "harm"],
  ["defence", "defense", "protection"],
  ["spread", "transmit"],
  ["common", "more frequent"],
  ["energy", "fuel"]
];
const answerStopWords = new Set([
  "a", "an", "and", "are", "as", "at", "be", "because", "been", "being", "but",
  "by", "can", "could", "did", "do", "does", "for", "from", "had", "has", "have",
  "how", "in", "into", "is", "it", "its", "may", "might", "of", "on", "or", "our",
  "some", "than", "that", "the", "their", "then", "there", "these", "they", "this",
  "those", "through", "to", "under", "up", "was", "we", "were", "what", "when",
  "where", "which", "while", "who", "why", "will", "with", "would", "you", "your"
]);
function answerContentWords(text) {
  return normalizeAnswer(text).split(" ").filter(word => word && !answerStopWords.has(word));
}
function answerSemanticallyMatches(response, item) {
  const responseWords = answerContentWords(response);
  const questionWords = answerContentWords(item.q);
  const expectedWords = answerContentWords(item.answer).filter(expectedWord =>
    !questionWords.some(questionWord => answerWordsMatch(questionWord, expectedWord))
  );
  if (!expectedWords.length || !responseWords.length) return false;
  const matchedCount = expectedWords.filter(expectedWord =>
    responseWords.some(responseWord => answerWordsMatch(responseWord, expectedWord))
  ).length;
  const required = Math.max(1, Math.ceil(expectedWords.length * 0.5));
  return matchedCount >= required;
}
function answerWordForms(word) {
  const forms = new Set([word]);
  if (word.length > 4 && word.endsWith("ies")) forms.add(`${word.slice(0, -3)}y`);
  if (word.length > 5 && word.endsWith("ly")) forms.add(word.slice(0, -2));
  if (word.length > 4 && word.endsWith("ing")) {
    forms.add(word.slice(0, -3));
    forms.add(`${word.slice(0, -3)}e`);
  }
  if (word.length > 4 && word.endsWith("er")) forms.add(word.slice(0, -2));
  if (word.length > 5 && word.endsWith("est")) forms.add(word.slice(0, -3));
  if (word.length > 3 && word.endsWith("ed")) {
    forms.add(word.slice(0, -2));
    forms.add(`${word.slice(0, -1)}`);
  }
  if (word.length > 3 && word.endsWith("s") && !word.endsWith("ss")) forms.add(word.slice(0, -1));
  return forms;
}
function answerWordsMatch(responseWord, expectedWord) {
  const responseForms = answerWordForms(responseWord);
  const expectedForms = answerWordForms(expectedWord);
  if ([...responseForms].some(word => expectedForms.has(word))) return true;
  return answerSynonyms.some(group => {
    const expanded = group.flatMap(term => normalizeAnswer(term).split(" "));
    return [...responseForms].some(word => expanded.some(alias => answerWordForms(alias).has(word))) &&
      [...expectedForms].some(word => expanded.some(alias => answerWordForms(alias).has(word)));
  });
}
function matchesAnswerTerm(response, term) {
  const termWords = normalizeAnswer(term).split(" ").filter(Boolean);
  const responseWords = response.split(" ");
  return termWords.every(expectedWord => responseWords.some(responseWord => answerWordsMatch(responseWord, expectedWord)));
}
function selectAnswer(choice, item, questionId) {
  if (answered) return;
  answered = true;
  reviewed.add(questionId);
  localStorage.setItem("fieldnotes-reviewed", JSON.stringify([...reviewed]));
  const correct = choice === item.answer;
  if (correct) {
    score++;
    correctTotal++;
    localStorage.setItem("fieldnotes-correct", String(correctTotal));
  }
  document.querySelectorAll(".answer-option").forEach(button => {
    const optionIndex = Number(button.dataset.answer);
    button.disabled = true;
    if (optionIndex === item.answer) button.classList.add("correct");
    else if (optionIndex === choice) button.classList.add("incorrect");
  });
  const feedback = document.getElementById("answerFeedback");
  feedback.classList.toggle("wrong", !correct);
  feedback.innerHTML = `<strong>${correct ? "Correct." : "Not quite."}</strong> ${item.explanation}`;
  document.getElementById("nextQuestion").disabled = false;
  updateProgress();
}
function updateProgress() {
  const max = questions.length + unit3Questions.length;
  const completed = reviewedWritten.size;
  const percent = Math.min(100, Math.round(completed / max * 100));
  document.getElementById("progressBar").style.width = `${percent}%`;
  document.getElementById("progressLabel").textContent = `${completed} / ${max}`;
}

function groupForPhoto(n) {
  const page = pageMap[n];
  if (page <= 3) return "1.1";
  if (page <= 9) return "1.2";
  if (page <= 17) return "1.3";
  if (page <= 27) return "1.4";
  return "1.5";
}
function groupForUnit2Photo(n) {
  if (n <= 7) return "2.1";
  if (n <= 9) return "2.2";
  if (n <= 18) return "2.3";
  if (n <= 27) return "2.4";
  return "2.5";
}
function groupForUnit3Photo(n) {
  return n <= 9 ? "3.1" : "3.2";
}
function groupForUnit4Photo(n) {
  if (n <= 14) return "4.1";
  if (n <= 19) return "4.2";
  if (n <= 23) return "4.3";
  if (n <= 39) return "4.4";
  return "4.5";
}
function groupForUnit5Photo(n) {
  if (n <= 11) return "5.1";
  if (n <= 21) return "5.2";
  if (n <= 27) return "5.3";
  return "5.4";
}
function renderGalleryFilters() {
  const filters = [{id:allFilter,label:"All photos · 166"},...bookUnits.map(unit => ({id:unit.id,label:`${unit.id} ${unit.title}`}))];
  const host = document.getElementById("galleryFilters");
  host.innerHTML = filters.map(filter => `<button class="filter-pill${filter.id === currentFilter ? " active" : ""}" data-filter="${filter.id}">${filter.label}</button>`).join("");
  host.querySelectorAll(".filter-pill").forEach(button => button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;
    renderGalleryFilters();
    renderGallery();
  }));
}
function renderGallery() {
  const photos = [
    ...Array.from({length:32},(_,index) => {
      const number = index + 1;
      const page = pageMap[number];
      return {number, sourceUnit:"1", group:groupForPhoto(number), title:pageTitles[page] || "Textbook page", label:`NO.${String(number).padStart(2,"0")} · P.${page}`};
    }),
    ...Array.from({length:28},(_,index) => {
      const number = index + 1;
      return {number, sourceUnit:"2", group:groupForUnit2Photo(number), title:unit2PhotoTitles[number], label:`UNIT 2 · PHOTO ${String(number).padStart(2,"0")}`};
    }),
    ...Array.from({length:23},(_,index) => {
      const number = index + 1;
      return {number, sourceUnit:"3", group:groupForUnit3Photo(number), title:unit3PhotoTitles[number], label:`UNIT 3 · PHOTO ${String(number).padStart(2,"0")}`};
    }),
    ...Array.from({length:45},(_,index) => {
      const number = index + 1;
      const group = groupForUnit4Photo(number);
      return {number, sourceUnit:"4", group, title:unit4PhotoTitles[number] || unit4Chapters.find(unit => unit.id === group).title, label:`UNIT 4 · PHOTO ${String(number).padStart(2,"0")}`};
    }),
    ...Array.from({length:38},(_,index) => {
      const number = index + 1;
      const group = groupForUnit5Photo(number);
      return {number, sourceUnit:"5", group, title:unit5PhotoTitles[number] || unit5Chapters.find(unit => unit.id === group).title, label:`UNIT 5 · PHOTO ${String(number).padStart(2,"0")}`};
    })
  ].filter(photo => {
    const query = galleryQuery.trim().toLowerCase();
    return (currentFilter === allFilter || photo.group === currentFilter) && (!query || `${photo.title} ${photo.label} ${photo.group}`.toLowerCase().includes(query));
  });
  const grid = document.getElementById("galleryGrid");
  if (!photos.length) {
    grid.innerHTML = `<p class="gallery-empty">No photos found. Try another word or choose a different chapter.</p>`;
    return;
  }
  grid.innerHTML = photos.map(photo => {
    return `<button class="gallery-card" data-photo="${photo.number}" data-photo-unit="${photo.sourceUnit}" aria-label="Open Unit ${photo.sourceUnit} photo ${photo.number}: ${photo.title}"><img loading="lazy" src="${imageName(photo.number, photo.sourceUnit)}" alt="${photo.title}"><span class="gallery-card-copy"><b>${photo.title}</b><span>${photo.label}</span></span></button>`;
  }).join("");
  grid.querySelectorAll(".gallery-card").forEach(button => button.addEventListener("click", () => openPhoto(Number(button.dataset.photo), button.dataset.photoUnit)));
}
function openPhoto(number, sourceUnit) {
  const image = document.getElementById("dialogImage");
  const title = sourceUnit === "5"
    ? unit5PhotoTitles[number] || unit5Chapters.find(unit => unit.id === groupForUnit5Photo(number)).title
    : sourceUnit === "4"
      ? unit4PhotoTitles[number] || unit4Chapters.find(unit => unit.id === groupForUnit4Photo(number)).title
      : sourceUnit === "3"
        ? unit3PhotoTitles[number]
        : sourceUnit === "2"
          ? unit2PhotoTitles[number]
          : pageTitles[pageMap[number]] || "PreToefl 2 page";
  image.src = imageName(number, sourceUnit);
  image.alt = title;
  const photoCounts = {"1":32,"2":28,"3":23,"4":45,"5":38};
  document.getElementById("dialogCaption").textContent = sourceUnit === "1"
    ? `${title} · PHOTO ${number} / ${photoCounts[sourceUnit]} · PAGE ${pageMap[number]}`
    : `${title} · UNIT ${sourceUnit} PHOTO ${number} / ${photoCounts[sourceUnit]}`;
  document.getElementById("imageDialog").showModal();
}

document.getElementById("quizUnit").addEventListener("change", startQuiz);
document.getElementById("restartQuiz").addEventListener("click", startQuiz);
document.getElementById("startWordTest").addEventListener("click", startWordTest);
document.getElementById("gallerySearch").addEventListener("input", event => { galleryQuery = event.target.value; renderGallery(); });
document.getElementById("closeDialog").addEventListener("click", () => document.getElementById("imageDialog").close());
document.getElementById("imageDialog").addEventListener("click", event => {
  if (event.target === document.getElementById("imageDialog")) document.getElementById("imageDialog").close();
});
const reviewedWritten = new Set(JSON.parse(localStorage.getItem("fieldnotes-written-reviewed") || "[]"));
const unit3PhotoTitles = {
  1:"The immune system",2:"Allergies and immune defences",3:"Adaptive immunity",4:"Antibodies and immune cells",
  5:"Viruses and immune responses",6:"Autoimmune disease",7:"The autoimmune response",8:"Antibiotic resistance",
  9:"How antibiotics work",10:"Body bugs",11:"The human microbiome",12:"Microbes and the body",
  13:"Bacteria, archaea, fungi and viruses",14:"The good and the bad",15:"Microbes in the gut",
  16:"Microbes across the body",17:"Ancient mouth microbes",18:"The rise of superbugs",
  19:"Types of superbug",20:"How resistance spreads",21:"Antibiotic resistance mechanisms",
  22:"Superbugs in hospitals",23:"Meningitis"
};
const unit4PhotoTitles = {
  1:"The human brain",4:"Inside your brain",15:"Never forget a face",
  20:"How to naturally improve your memory",22:"How technology changes our memory",
  32:"How to get a good night's sleep",34:"Why can't we remember our dreams?",
  36:"Plastic and black holes: what-if questions",40:"Fight or flight",42:"Are fears genetic?"
};
const unit5PhotoTitles = {
  5:"Fleming and Pasteur: discoveries in microbiology",8:"Rutherford's gold-foil experiment and conservation of mass",
  10:"The creation of graphene",12:"Nanomedicine",14:"Stem cells and curing blindness",
  16:"Personalised medicine",18:"Printing body parts",20:"Helping people to walk again",
  22:"How germs spread",26:"Halting heart attacks and strokes",
  28:"Air traffic and flight data",32:"Self-driving vehicles explained",35:"Inside Tesla's Model S"
};
document.getElementById("topicCount").textContent = String(bookUnits.length);
document.getElementById("questionCount").textContent = String(questions.length + unit3Questions.length);
document.getElementById("photoCount").textContent = "166";
document.getElementById("navPhotoCount").textContent = "166";
renderBookTabs();
renderBook();
renderWordTabs();
renderWords();
renderQuizSelect();
renderGalleryFilters();
renderGallery();
updateProgress();
startQuiz();
