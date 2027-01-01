/**
 * The long read under each research and consulting page. Figures come from the
 * paper or the project repository linked on the same page; keep them in step.
 */
export interface DeepDive {
  sections: { heading: string; text: string[] }[];
  table?: { caption: string; head: string[]; rows: string[][] };
  limits?: string[];
  background?: { text: string; links: { label: string; href: string }[] };
  faqs: { q: string; a: string }[];
}

/** Earlier academic work that the supercritical CO₂ practice grew out of. */
const co2Background = {
  text: 'This work builds on our founder’s postdoctoral research at City, University of London, on recovering industrial waste heat with supercritical CO₂. One result was the design of a blowdown test rig to study condensation in CO₂ compressors, where the gas can briefly turn to liquid at the blade’s leading edge.',
  links: [
    { label: 'Read the 2022 test-rig paper', href: 'https://sco2symposium.com/proceedings2022/186-paper.pdf' },
    { label: 'See the UK-funded waste-heat project', href: 'https://isopco2.eu/2023/03/01/scotwhor-industrial-waste-heat-recovery-using-supercritical-carbon-dioxide-cycles/' },
  ],
};

export const researchDives: Record<string, DeepDive> = {
  'active-circuit-discovery': {
    sections: [
      { heading: 'What is circuit discovery?', text: [
        'Mechanistic interpretability tries to explain a neural network by its internal parts. A circuit is a small set of those parts that together produce one behaviour, such as working out which name completes a sentence.',
        'Tools such as transcoders break a model’s activity into features that people can often read. An attribution graph then estimates how those features influence each other and the final answer. The graph is a map of suspects. To know which features matter, you have to change one and see whether the answer moves.',
      ] },
      { heading: 'Why borrow a theory of the brain?', text: [
        'Each test costs a run of the model, and one prompt can raise hundreds of candidates. Neuroscience has a similar puzzle: where should the eye look next to learn the most about a scene? Active inference answers it by weighing what an action would teach against the goal it serves.',
        'The agent applies that to a language model. It holds beliefs about each feature’s importance, its place in the layers and its influence. At every step it picks both a feature and a kind of test: switch it off, swap it, or turn it up. Then it updates its beliefs, including its picture of how tests behave.',
        'The effect is measured as the KL divergence between the model’s answer before and after. We score the agent against an oracle that already knows the best choices, with 20 tests per prompt.',
      ] },
      { heading: 'Does steering a feature prove you have found the cause?', text: [
        'Not by itself, and this may be the most useful result. Turning chosen features up tenfold changed the prediction in 11 of 50 trials on Gemma-2-2B. Doing the same to random active features changed it in 8 of 50. The difference is not significant.',
        'Part of what looks like precise control is the effect of turning almost anything up. Studies that use steering as evidence need a random control beside it.',
      ] },
    ],
    table: { caption: 'Share of the ideal score reached in 20 tests', head: ['Task', 'Model', 'Agent', 'Random', 'Attribution ranking'], rows: [
      ['Indirect object identification', 'Gemma-2-2B', '82.0%', '57.1%', '91.9%'],
      ['Indirect object identification', 'Llama-3.2-1B', '52.1%', '48.4%', '95.2%'],
    ] },
    limits: ['A plain ranking by attribution score is a strong baseline, and the agent does not consistently beat it.', 'The gain over random choice is significant on Gemma-2-2B (p = 0.031, five prompts) and not on Llama-3.2-1B.', 'On multi-step reasoning the agent reached 73.0% on Gemma-2-2B and only 9.3% on Llama-3.2-1B. Splitting the layers more finely raised the second figure to 37.8%.', 'It chooses which tests to run. It does not map whole circuits.'],
    faqs: [
      { q: 'Can I run Active Circuit Discovery myself?', a: 'Yes. The code is open under the MIT licence and the notebooks run on a free Google Colab GPU.' },
      { q: 'What is an attribution graph?', a: 'It is an estimate of how much each internal feature of a language model contributed to an answer, drawn as a network. It suggests what to test, and interventions confirm or reject it.' },
      { q: 'Where should I start reading?', a: 'The interactive essay explains the idea from the beginning and lets you step through a real run. The University of York post tells the story in four minutes, and the Symmetry paper has the full method and results.' },
    ],
  },
  'refusal-symmetry': {
    sections: [
      { heading: 'What is the refusal direction in a language model?', text: [
        'When a chat model declines a harmful request, much of that decision can be traced to a single direction in its internal activity. Earlier work by Arditi and colleagues in 2024 showed that removing this direction stops a model refusing. This project measures it, doses it, and asks what holds across model families.',
        'On Gemma-2-2B, removing the direction raised attack success from 0 to 0.90. Adding it back made the model refuse safe requests as well, raising over-refusal by 0.95. Graded doses follow a smooth dose-response curve, with R² = 0.996.',
      ] },
      { heading: 'What does “broken refusal” mean?', text: [
        'A jailbreak does not have to remove what a model knows about harm. It only has to stop the refusal signal from forming or from taking effect. We describe this as a broken symmetry: a model that could go either way is tipped to one side. The phrase is an interpretation, and the measurements stand without it.',
        'The signal inside and the behaviour outside can also come apart. In our tests, prompt injection cut the internal refusal signal by 34% in Gemma and 45% in Qwen, yet it took over the model’s behaviour in only 1% to 2.4% of cases.',
      ] },
      { heading: 'Does it work the same way in every model?', text: [
        'The core does. Removing one direction breaks refusal in both Gemma-2-2B and Qwen2.5-3B, and adding one direction restores it once the dose is set for that model. An early result suggested the two families differed here. A full sweep of doses showed the difference came from using one fixed dose.',
        'The quantities do differ: how strong a dose is needed, how wide the useful range is, and how many dimensions refusal occupies (one in Gemma, three in Qwen).',
      ] },
    ],
    limits: ['The detailed measurements cover two small open model families.', 'The comparison with hypnosis and vaśīkaraṇa is an analogy about function. Several of the bolder ideas in the project were tested and rejected.', 'Direction vectors and harmful generations are kept out of the public repository on purpose.'],
    faqs: [
      { q: 'Why do language models refuse some requests?', a: 'Safety training teaches them to. In the models studied here, that training leaves a measurable direction in the internal activity, and its strength tracks whether the model refuses.' },
      { q: 'Can refusal be removed from an open-weight model?', a: 'Yes, and that is why it matters. Anyone with the weights can weaken refusal, so a deployment should not rely on it as the only safeguard.' },
      { q: 'How does this help defend against jailbreaks?', a: 'Knowing what an attack switches off shows what to watch and reinforce. Prabodha, our jailbreak defence project, builds on that idea.' },
    ],
  },
  prabodha: {
    sections: [
      { heading: 'How does a recognition-gated jailbreak defence work?', text: [
        'Most defences add instructions to the prompt or filter the text. An attacker can read, argue with or disguise text. Prabodha works below the prompt, in the model’s internal activity.',
        'It first measures where harmful and harmless requests separate inside a given model. At run time it reads that signal. If a request lands on the harmful side, it strengthens refusal. If not, it does nothing, so ordinary users see the same model as before.',
      ] },
      { heading: 'Why not simply make the model refuse more?', text: [
        'Because it stops being useful. In our Gemma-2-2B test, always-on hardening cut attacks by the same amount as the gated version, but it also refused every safe request in the test. The gate gives the protection without that cost.',
      ] },
      { heading: 'When does it work, and when does it fail?', text: [
        'We tried it on four small open models. It helped on two and failed on two. The deciding factor is whether harmful and harmless requests form a clear gap inside the model, which can be measured before anything is deployed.',
        'On SmolLM2-1.7B the hardening backfired and attacks succeeded more often. Any defence of this kind needs testing on the exact model you plan to ship.',
      ] },
    ],
    table: { caption: 'Attack success rate, lower is better', head: ['Model', 'Before', 'After', 'Result'], rows: [
      ['Gemma-2-2B', '0.50', '0.25', 'Works, no extra refusals of safe requests'],
      ['Llama-3.2-1B', '0.25', '0.083', 'Works, no extra refusals of safe requests'],
      ['Qwen2.5-1.5B', '–', '–', 'No useful effect'],
      ['SmolLM2-1.7B', '0.58', '0.92', 'Backfires'],
    ] },
    limits: ['These are exploratory tests with small samples and a single seed, on models of about 1 to 2.5 billion parameters.', 'Refusals were counted by matching phrases, which can miss partial compliance.', 'Defence inside the model needs access to the weights. For closed models, only the prompt-level options apply.'],
    faqs: [
      { q: 'Can Prabodha protect a closed model such as one behind an API?', a: 'Only in part. Closed models can use the prompt-level wrappers. The gate inside the model needs open weights.' },
      { q: 'Does it make a model jailbreak-proof?', a: 'No. It lowered attack success on two of the four models tested. Treat it as one layer, alongside access control, monitoring and limits on what the model can do.' },
      { q: 'How do I know whether my model is a good candidate?', a: 'Measure the gap between harmful and harmless requests inside it first. If the two overlap, this method is likely to fail or backfire.' },
    ],
  },
  pramana: {
    sections: [
      { heading: 'What is Navya-Nyāya, and why use it for AI?', text: [
        'Nyāya is an Indian school of logic and the theory of knowledge, with roots about 2,500 years old. Navya-Nyāya is its later, more formal development. It asks what you doubt, what counts as evidence, whether the rule you rely on is universal, and whether your argument hides a known fallacy.',
        'Those are the steps a language model tends to skip. A confident chain of reasoning can hide a claim with no support. Pramana makes the support part of the answer.',
      ] },
      { heading: 'The six phases', text: [
        'Saṃśaya names the doubt. Pramāṇa lists the sources of evidence: perception, inference, comparison or testimony. Pañcāvayava builds a five-part argument with a universal rule and an example. Tarka assumes the opposite and looks for a contradiction. Hetvābhāsa checks for fallacies. Nirṇaya gives the verdict, or says the evidence is not enough.',
      ] },
      { heading: 'How was it trained and tested?', text: [
        'Llama-3.2-3B and DeepSeek-R1-Distill-Llama-8B were fine-tuned on 55 logic problems written out in this structure, covering constraint satisfaction, Boolean satisfiability and multi-step deduction.',
        'On the held-out problems the first-stage model reached the right answer every time, while only 40% of its answers followed the format strictly. The models seem to take in the reasoning before they take in the form.',
      ] },
    ],
    limits: ['The training set is 55 problems and the held-out set is small, so a perfect score there is an early sign and not a general result.', 'The problems are formal logic puzzles. Performance on open-ended business or legal questions has not been shown here.', 'Prompt format and temperature changed results noticeably.'],
    faqs: [
      { q: 'How is this different from chain-of-thought prompting?', a: 'Chain of thought asks a model to show steps. Pramana fixes what the steps must be, including naming the evidence, testing the opposite case and checking for fallacies.' },
      { q: 'Are the models and data available?', a: 'Yes. The models, datasets and training code are public on Hugging Face and GitHub.' },
      { q: 'Does it stop hallucination?', a: 'No method does that outright. This one makes unsupported claims easier to see, because each answer must state its evidence and may end with “not enough evidence”.' },
    ],
  },
  'prabhasa-babylm': {
    sections: [
      { heading: 'What is the BabyLM challenge?', text: [
        'BabyLM asks teams to train a language model on about as much text as a child might meet: 100 million words on the Strict track and 10 million on Strict-Small. Entries are then scored on grammar and language understanding. It is a good test bed for ideas about data-efficient training, because you cannot win by adding data.',
      ] },
      { heading: 'Which ideas from Pāṇini were tested?', text: [
        'Pāṇini’s grammar of Sanskrit describes how words are built from smaller parts, and the role (kāraka) each noun plays in an action. We turned this into three training signals: embeddings that mark word-part boundaries, masking that depends on each word’s role, and an extra task of predicting the role.',
        'No Pāṇinian parser exists for English, so roles were mapped from a standard dependency parse. The paper sets out the full mapping and measures its loss: 68.3% of the positions the model sees carry the role that the parse assigned.',
      ] },
      { heading: 'What made the difference in the end?', text: [
        'Plain choices did. At 100 million words, pure masked-language-model training beat a mixed objective by 5.49 points. The architecture, the training budget and a complete evaluation also counted. Role-based masking had no effect at a matched budget, and the role-prediction task added only 0.76 points over five seeds.',
        'The entry scores 74.56 on BLiMP, against 74.53 for a GPT-2 baseline. It stood third on the Strict track by overall average, 45.21, when the paper was written.',
      ] },
    ],
    limits: ['The negative result applies to this scale, this mapping onto English, and these three mechanisms. It does not show that grammar can never help.', 'Leaderboard positions can change as new entries arrive.'],
    faqs: [
      { q: 'How large is the model?', a: 'It is a bidirectional encoder with 114 million parameters, trained from scratch.' },
      { q: 'Why publish a result that went against the idea?', a: 'Because the controls are the useful part. Without them, the ranking could have been credited to the grammar, and others would have built on a mistake.' },
      { q: 'What can a small-model team take from this?', a: 'Test every clever addition against a control with the same budget and several seeds. Get the objective, schedule and evaluation right first.' },
    ],
  },
  'pratyabhijna-world-model': {
    sections: [
      { heading: 'What is a world model?', text: [
        'A world model learns how a situation changes, so a system can imagine what comes next before it acts. Dreamer is a well-known family of these models, used mostly for games and robots. This project asks whether the same idea can hold the state of a piece of creative writing.',
      ] },
      { heading: 'How is the system put together?', text: [
        'Text is turned into observations for a recurrent world model with three levels. A planner based on active inference chooses actions by expected free energy. An associative memory recalls related states, and a sleep-like phase replays and consolidates them. A trained bridge then nudges a frozen 120B language model, which writes the words.',
        'The design takes its vocabulary from Pratyabhijñā, a school of Kashmir Śaiva philosophy concerned with recognition.',
      ] },
      { heading: 'What worked and what did not', text: [
        'Inside the world model the results are strong. The active-inference planner earned 29.7 times the mean reward of a REINFORCE baseline. The three-level version scored 23.6 times better than a one-level version on the model’s own training measure, though two of those runs ended early. Memory improved completion of hidden states by 1.3 times.',
        'The test that matters most to a reader came back negative. When the bridge was switched on, an automatic scorer rated the text lower than text from the same language model without it (effect size g = −0.47).',
      ] },
    ],
    limits: ['The gains are internal to the world model and do not show better writing.', 'No human evaluation has been completed. Automatic scores are a weak stand-in for a reader’s judgement.', 'It is a research prototype. Running the 120B model needs substantial local hardware.'],
    faqs: [
      { q: 'How does this differ from giving a language model a long context?', a: 'A long context is a record of text already written. A world model keeps a separate, learned state that it can roll forward to imagine options before any text is written.' },
      { q: 'What is active inference?', a: 'It is a theory in which an agent acts to reduce its uncertainty and reach preferred outcomes. Here it gives the planner a reason to explore when reward is rare.' },
      { q: 'What comes next?', a: 'A better coupling between the world model and the language model, and a study with human readers.' },
    ],
  },
  sco2rl: {
    sections: [
      { heading: 'What is a supercritical CO₂ Brayton cycle?', text: [
        'A Brayton cycle makes power by compressing a gas, heating it and expanding it through a turbine. Above about 31 °C and 74 bar, carbon dioxide becomes supercritical: as dense as a liquid in places, yet flowing like a gas. Compressing it there takes less work, so the machinery can be compact and efficient.',
        'This project looks at a recuperated cycle that recovers heat from steelmaking furnaces, where exhaust runs from 200 °C to 1,200 °C and changes quickly.',
      ] },
      { heading: 'Why is it hard to control?', text: [
        'Near the critical point, a small change in temperature causes a large change in density. A controller tuned for one condition can behave badly a few degrees away. PID control, the industry standard, reacts to error and does not anticipate this.',
      ] },
      { heading: 'How was the controller trained?', text: [
        'The digital twin is an OpenModelica simulation with accurate CO₂ property data. The controller sees 14 measurements and sets four actuators. It learns with PPO, a common reinforcement-learning method, through seven stages that run from steady state to an emergency trip, with safety limits built into the training.',
        'A neural surrogate of the simulation trains at 250,000 steps per second, about 470 times faster than the full simulation. The finished controller answers in under 0.05 milliseconds at the 99th percentile.',
      ] },
    ],
    table: { caption: 'Learned controller against a tuned PID controller', head: ['Operating condition', 'Result'], rows: [
      ['Steady running', '30.3% higher score'],
      ['Load following, ±30%', '30.4% higher score'],
      ['Changing ambient temperature', '39.0% higher score'],
      ['Furnace transients, load rejection, cold start, emergency trip', 'PID is better'],
    ] },
    limits: ['All results are in simulation. Nothing here has run on a physical plant.', 'The score is the cumulative training reward, which combines several goals. It is not a 30% gain in efficiency or power.', 'Severe transients each had under 5% of the training steps, which is the likely reason PID won there.'],
    background: co2Background,
    faqs: [
      { q: 'Could reinforcement learning replace PID control in a power plant?', a: 'Not on this evidence. A sensible route is to keep PID for start-up, trips and protection, and use a learned controller within tested limits during normal running.' },
      { q: 'Why train on a digital twin?', a: 'Learning needs millions of trials, including bad ones. A digital twin makes those safe and fast.' },
      { q: 'Can the same approach be used for other machines?', a: 'The method carries over to systems with a trustworthy simulation and a controller to compare against. The trained controller itself does not transfer.' },
    ],
  },
  cins: {
    sections: [
      { heading: 'What is inverse aerofoil design?', text: [
        'Ordinary analysis starts from a shape and works out the pressure around it. Inverse design goes the other way. The engineer knows the pressure distribution they want, perhaps to delay separation or spread the load, and needs the shape that produces it.',
        'The usual route is an optimiser wrapped around a flow solver: change the shape, solve, compare, repeat. Each step costs a fresh flow solution, and the trade-off between goals hides in penalty weights.',
      ] },
      { heading: 'How does CINS avoid the optimiser?', text: [
        'It describes the aerofoil (or airfoil) with the Class-Shape Transformation, a standard parameterisation in which the surface is linear in its coefficients. Those coefficients join the unknowns of the flow solver, so one Newton iteration updates the flow and the shape together.',
        'Design limits become equations of their own. Leading-edge radius, trailing-edge angle and cross-sectional area are met exactly, not traded against the pressure target. The flow solver underneath is mfoil, an open viscous-inviscid code by Krzysztof Fidkowski.',
      ] },
      { heading: 'How was it checked?', text: [
        'The main test is a round trip. Take a known aerofoil, compute its pressure distribution, hand CINS only the pressure, and see whether the original comes back. It does, to within 2.75 × 10⁻¹¹ in six iterations. It also recovered all 18 usable sections in a NACA panel, and all 83 sections that converged out of 117 from the UIUC database.',
        'Before solving, a separate check asks whether the requested pressure is physically possible. Many targets drawn by hand are not.',
      ] },
    ],
    limits: ['On the UIUC panel, 34 of 117 sections did not converge, and the run missed its target for iteration count.', 'Current results cover single aerofoils in two dimensions. Turbine and compressor cascades are the next stage.', 'The round-trip test uses a target that is known to be reachable. Real targets may have no exact solution.', 'The answer is as good as the flow model underneath, which is a fast engineering method and not a full CFD simulation.'],
    faqs: [
      { q: 'Is CINS faster than optimisation?', a: 'Yes, by a useful but modest amount. Against a well-tuned optimiser it needed 3.1 to 8.1 times fewer flow solutions and about 3.4 times less computing time.' },
      { q: 'Can I try it without installing anything?', a: 'Yes. The live app runs analysis and inverse design in the browser. The code is open under the MIT licence.' },
      { q: 'When is an optimiser still the better choice?', a: 'When you have several operating points, or goals that cannot be written as a target pressure plus firm limits.' },
    ],
  },
};

export const serviceDives: Record<string, DeepDive> = {
  ai: {
    sections: [
      { heading: 'Interpretability and LLM safety', text: [
        'We look inside a model to find what drives an answer, then test it by changing that part and watching the result. This suits open-weight models that you host yourself, where a wrong or unexplained answer has a cost.',
        'For safety work we measure how often attacks succeed, how often safe requests are refused, and how both change with each defence. Our own tests show why this has to be done per model: the same hardening that halved attacks on one model made another less safe.',
      ] },
      { heading: 'Fine-tuning and small models', text: [
        'Often the first question is whether to fine-tune at all. Better retrieval or a clearer prompt may be enough. When training is the right answer, we start from a fixed test set and a simple baseline, and every addition has to beat a control with the same budget.',
        'Small models are a good fit when data must stay on your own hardware, when response time matters, or when the task is narrow.',
      ] },
      { heading: 'How an engagement runs', text: [
        'A short teardown comes first: what the model does today, where it fails and what that costs you. Next comes a prototype measured against an agreed baseline. If it earns its place we build it properly, with tests, documentation and a handover. If it does not, you find out early and keep the evidence.',
      ] },
    ],
    faqs: [
      { q: 'What is an interpretability audit?', a: 'It is an examination of why a model gives the answers it gives. We trace the internal features behind a chosen behaviour, test them by intervention, and report what is established and what remains uncertain.' },
      { q: 'Can you audit a model we only reach through an API?', a: 'We can test its behaviour, including jailbreaks and over-refusal. Looking inside needs access to the weights.' },
      { q: 'Should we fine-tune a model or use retrieval?', a: 'Use retrieval when the problem is missing or changing facts. Fine-tune when the problem is how the model reasons, writes or follows a format. Many systems need some of each.' },
      { q: 'Can the work stay on our own hardware?', a: 'Yes. Much of our research runs on a single desktop-class GPU system with open models, so it suits teams whose data cannot leave the building.' },
    ],
  },
  'deep-tech': {
    sections: [
      { heading: 'Turbomachinery and aerodynamics', text: [
        'We work on turbine and compressor blading, aerofoil design and the analysis behind it, from first sizing to test support. Past work includes a turbine cascade proven in a full wind-tunnel campaign with Politecnico di Milano, and peer-reviewed designs for supercritical CO₂ axial turbines.',
        'For blade and aerofoil shaping we also build our own tools. CINS, an open project, finds the shape that produces a target pressure distribution in one constrained solve.',
      ] },
      { heading: 'Supercritical CO₂ and waste heat', text: [
        'Cycle layout, component sizing and control have to be settled together, because the fluid changes so sharply near its critical point. We can model a cycle, compare layouts at your site conditions, and test whether a proposed control scheme holds up away from the design point.',
      ] },
      { heading: 'Machine learning for physical systems', text: [
        'Learning is useful when a simulation is too slow to explore, when a controller has to cope with changing conditions, or when sensors hold an early warning that nobody reads. We keep the physics model as the reference and compare every learned component with the method it would replace.',
        'We also say where it loses. In our own power-cycle study a learned controller beat PID in normal running, and PID was better in severe transients.',
      ] },
    ],
    background: co2Background,
    faqs: [
      { q: 'What does a turbomachinery consultant do?', a: 'They help you design, analyse or fix rotating machines such as turbines, compressors and pumps. That can mean blade and cycle design, reviewing a supplier’s numbers, planning a test, or finding the cause of a performance or reliability problem.' },
      { q: 'Can you review a design made by someone else?', a: 'Yes. An independent review is a common first step and can be as short as two days.' },
      { q: 'What do you need to start on predictive maintenance?', a: 'Some history from the machine’s sensors, its operating modes, and a record of past faults if there is one. Having few recorded failures is normal, and there are methods for that.' },
      { q: 'What is a digital twin, in plain terms?', a: 'It is a model of a real machine that is kept close to how the machine behaves, so you can test a change on the model first.' },
    ],
  },
};
