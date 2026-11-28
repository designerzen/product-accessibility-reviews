export interface Paper {
  id: string;
  authors: string;
  year: number;
  title: string;
  publication: string;
  doi: string;
  kind: string;
  summary: string;
  limitation: string;
  openUrl?: string;
  affiliation?: string;
}

// Reference numbers are shared by the commentaries and archive. Append new papers
// to preserve existing reference numbers and links.
export const papers: Paper[] = [
  {
    id: 'power-2012',
    authors: 'Christopher Power, André Pimenta Freire, Helen Petrie & David Swallow',
    year: 2012,
    title: 'Guidelines are only half of the story: accessibility problems encountered by blind users on the web',
    publication: 'Proceedings of CHI 2012, pp. 433–442',
    doi: '10.1145/2207676.2207736',
    kind: 'Empirical study · peer-reviewed conference paper',
    summary: 'Task-based evaluations with 32 blind participants on 16 websites identified problems beyond those covered by WCAG 2.0 success criteria.',
    limitation: 'This study concerns a particular set of websites and WCAG 2.0. Its findings do not measure the coverage of later guidelines or all disabled users’ experiences.',
    openUrl: 'https://www.firah.org/upload/notices3/2012/2207676-2207736.pdf',
  },
  {
    id: 'rix-2020',
    authors: 'Jonathan Rix, Helena Garcia Carrizosa, Jane Seale, Kieron Sheehy & Simon Hayhoe',
    year: 2020,
    title: 'The while of participation: A systematic review of participatory research involving people with sensory impairments and/or intellectual impairments',
    publication: 'Disability & Society, 35(7), pp. 1031–1057',
    doi: '10.1080/09687599.2019.1669431',
    kind: 'Systematic review · peer-reviewed journal article',
    summary: 'A review of 54 papers explores how power, voice and support shape participation throughout research, rather than treating participation as a named activity.',
    limitation: 'The review examines research participation. Applying its insights to product development is an editorial interpretation, rather than a tested product-design intervention.',
    openUrl: 'https://oro.open.ac.uk/67187/2/The%20while%20of%20participation%20-%20Rix%20et%20al%202019.pdf',
    affiliation: 'Jonathan Rix · participatory research',
  },
  {
    id: 'watts-2023',
    authors: 'Paul Watts, Gosia Kwiatkowska & Andy Minnion',
    year: 2023,
    title: 'Using multimedia technology to enhance self-advocacy of people with intellectual disabilities: Introducing a theoretical framework for ‘Multimedia Advocacy’',
    publication: 'Journal of Applied Research in Intellectual Disabilities, 36(4), pp. 739–749',
    doi: '10.1111/jar.13107',
    kind: 'Theoretical review · peer-reviewed journal article',
    summary: 'Maps the theories behind Multimedia Advocacy: using digital media to express identity, communicate preferences and participate in decisions.',
    limitation: 'This is a theoretical framework, not a controlled effectiveness trial. It does not establish that any particular app improves self-advocacy.',
    openUrl: 'https://onlinelibrary.wiley.com/doi/pdfdirect/10.1111/jar.13107',
    affiliation: 'RIX Centre · University of East London',
  },
  {
    id: 'kwiatkowska-2021',
    authors: 'Gosia Kwiatkowska, Andy Minnion & Jo Finch',
    year: 2021,
    title: 'The RIX Wiki: the use of multimedia advocacy to support person-centred planning in a special needs secondary school – implications for current policy and practice',
    publication: 'Support for Learning, 36(4), pp. 512–531',
    doi: '10.1111/1467-9604.12378',
    kind: 'School pilot study · peer-reviewed journal article',
    summary: 'Reports a 2012–2013 school pilot of the RIX Wiki, with positive findings for person-centred planning and communicating young people’s aspirations and choices.',
    limitation: 'A pilot in one school offers contextual evidence; it cannot establish effects across all schools, products or people with learning disabilities.',
    affiliation: 'RIX Centre · University of East London',
  },
  {
    id: 'seale-2014',
    authors: 'Jane Seale',
    year: 2014,
    title: 'The role of supporters in facilitating the use of technologies by adolescents and adults with learning disabilities: a place for positive risk-taking?',
    publication: 'European Journal of Special Needs Education, 29(2), pp. 220–236',
    doi: '10.1080/08856257.2014.906980',
    kind: 'Literature review · peer-reviewed journal article',
    summary: 'Examines support, safety and risk as influences on technology access, proposing positive risk-taking as a way to investigate these relationships.',
    limitation: 'The paper proposes a conceptual approach and calls for further research. It is not a trial proving that a specific support model works.',
    openUrl: 'https://oro.open.ac.uk/46182/1/Seale_EJSNE_pre-print_March2014.pdf',
  },
  {
    id: 'frid-2019',
    authors: 'Emma Frid',
    year: 2019,
    title: 'Accessible Digital Musical Instruments—A Review of Musical Interfaces in Inclusive Music Practice',
    publication: 'Multimodal Technologies and Interaction, 3(3), article 57',
    doi: '10.3390/mti3030057',
    kind: 'Systematic review · peer-reviewed journal article',
    summary: 'Reviews 113 publications and 83 accessible digital musical instruments, documenting a wide range of interfaces for inclusive music-making.',
    limitation: 'A varied collection of instruments and evaluations does not establish that one interface suits every musician or produces lasting inclusion.',
    openUrl: 'https://www.mdpi.com/2414-4088/3/3/57',
  },
  {
    id: 'phillips-1993', authors: 'Betsy Phillips & Hongxin Zhao', year: 1993,
    title: 'Predictors of Assistive Technology Abandonment', publication: 'Assistive Technology, 5(1), pp. 36–45',
    doi: '10.1080/10400435.1993.10132205', kind: 'Empirical study · peer-reviewed journal article',
    summary: 'Examines associations between device abandonment, user involvement, device performance and changing needs.',
    limitation: 'An older observational study cannot establish causation or predict abandonment rates for current products.',
  },
  {
    id: 'chinn-2017', authors: 'Deborah Chinn & Claire Homeyard', year: 2017,
    title: 'Easy read and accessible information for people with intellectual disabilities: Is it worth it? A meta-narrative literature review',
    publication: 'Health Expectations, 20(6), pp. 1189–1200', doi: '10.1111/hex.12520',
    kind: 'Meta-narrative review · peer-reviewed journal article',
    summary: 'Examines different ways of evaluating accessible written information and the assumptions behind those evaluations.',
    limitation: 'Focuses on information for adults with intellectual disabilities, particularly health information; a format alone cannot guarantee understanding.',
    openUrl: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5689240/',
  },
  {
    id: 'kane-2011', authors: 'Shaun K. Kane, Jacob O. Wobbrock & Richard E. Ladner', year: 2011,
    title: 'Usable gestures for blind people: understanding preference and performance',
    publication: 'Proceedings of CHI 2011, pp. 413–422', doi: '10.1145/1978942.1979001',
    kind: 'Two user studies · peer-reviewed conference paper',
    summary: 'Compares gesture preferences and performance among blind and sighted participants, finding differences that matter for touchscreen design.',
    limitation: 'Small, controlled studies of particular gestures do not establish universal preferences or describe all contemporary mobile interfaces.',
    openUrl: 'https://faculty.washington.edu/wobbrock/pubs/chi-11.05.pdf',
  },
  {
    id: 'loaiza-2026', authors: 'Isaías Loaiza-Ramírez & Beatriz A. González-Beltrán', year: 2026,
    title: 'Digital accessibility guidelines for deaf and hard of hearing persons: a state-of-the-art review article',
    publication: 'Universal Access in the Information Society, 25, article 4 (published online 2025)',
    doi: '10.1007/s10209-025-01270-y', kind: 'State-of-the-art review · peer-reviewed journal article',
    summary: 'Reviews gaps in digital accessibility guidance, including captioning, sign writing and nonverbal information.',
    limitation: 'A review of guidance and implementation gaps does not measure the effectiveness of a specific captioning system.',
    openUrl: 'https://link.springer.com/article/10.1007/s10209-025-01270-y',
  },
  {
    id: 'wobbrock-2011', authors: 'Jacob O. Wobbrock, Shaun K. Kane, Krzysztof Z. Gajos, Susumu Harada & Jon Froehlich', year: 2011,
    title: 'Ability-Based Design: Concept, Principles and Examples',
    publication: 'ACM Transactions on Accessible Computing, 3(3), article 9', doi: '10.1145/1952383.1952384',
    kind: 'Design framework · peer-reviewed journal article',
    summary: 'Proposes designing around users’ abilities, with principles and examples of adaptable interactive systems.',
    limitation: 'A design framework is not evidence that every adaptation benefits every user or product context.',
    openUrl: 'https://kgajos.seas.harvard.edu/papers/wobbrock11abd.pdf',
  },
  {
    id: 'kebede-2022', authors: 'Abraham Sahilemichael Kebede, Lise-Lotte Ozolins, Hanna Holst & Kathleen Galvin', year: 2022,
    title: 'Digital Engagement of Older Adults: Scoping Review',
    publication: 'Journal of Medical Internet Research, 24(12), e40192', doi: '10.2196/40192',
    kind: 'Scoping review · peer-reviewed journal article',
    summary: 'Maps older adults’ experiences of nonuse, adoption and sustained engagement with digital technology.',
    limitation: 'The evidence concentrates on initial adoption; the authors identify less research on nonuse and sustained engagement.',
    openUrl: 'https://www.jmir.org/2022/12/e40192/',
  },
  {
    id: 'capp-2017', authors: 'Matthew James Capp', year: 2017,
    title: 'The effectiveness of universal design for learning: a meta-analysis of literature between 2013 and 2016',
    publication: 'International Journal of Inclusive Education, 21(8), pp. 791–807', doi: '10.1080/13603116.2017.1325074',
    kind: 'Meta-analysis · peer-reviewed journal article',
    summary: 'Synthesises 18 empirical papers using pre- and post-testing to examine Universal Design for Learning.',
    limitation: 'Studies from 2013–2016 do not establish the effectiveness of every learning platform or feature marketed as UDL.',
  },
  {
    id: 'yuan-2011', authors: 'Bei Yuan, Eelke Folmer & Frederick C. Harris', year: 2011,
    title: 'Game accessibility: a survey', publication: 'Universal Access in the Information Society, 10(1), pp. 81–100',
    doi: '10.1007/s10209-010-0189-5', kind: 'Research survey · peer-reviewed journal article',
    summary: 'Surveys accessible games and design strategies addressing sensory, motor and cognitive barriers.',
    limitation: 'Published before many current platforms, it provides a conceptual foundation rather than an assessment of current game accessibility.',
    openUrl: 'https://www.csd.uoc.gr/~hy469/files/panels/Game_Accessibility.pdf',
  },
  {
    id: 'sauer-2010', authors: 'Angela L. Sauer, Andra Parks & Patricia C. Heyn', year: 2010,
    title: 'Assistive technology effects on the employment outcomes for people with cognitive disabilities: A systematic review',
    publication: 'Disability and Rehabilitation: Assistive Technology, 5(6), pp. 377–391', doi: '10.3109/17483101003746360',
    kind: 'Systematic review · peer-reviewed journal article',
    summary: 'Reviews nine vocational studies, reporting positive task-performance outcomes from assistive technology interventions.',
    limitation: 'A small, older evidence base on job performance does not establish long-term employment, earnings or workplace inclusion effects.',
  },
];

export interface Commentary {
  id: string;
  topic: string;
  title: string;
  standfirst: string;
  evidence: { text: string; papers: string[] }[];
  implication: string;
  question: string;
}

export const commentaries: Commentary[] = [
  {
    id: 'everyday-access',
    topic: 'Everyday access',
    title: 'Can someone finish what they came to do?',
    standfirst: 'A product’s accessibility becomes tangible in the tasks people can complete.',
    evidence: [{ text: 'Power and colleagues studied blind people using websites and found that WCAG 2.0 did not cover every problem they encountered. The study supports combining standards-based evaluation with observation of actual use. It concerns an older version of WCAG; it cannot tell us how much today’s guidelines cover.', papers: ['power-2012'] }],
    implication: 'For product teams, a useful next step is to test a complete journey: finding information, setting up an account, recovering from an error and finishing the task. Invite people who use assistive technology to work with their usual tools, and record where they need help or have to abandon the journey.',
    question: 'Where does the journey stop working for the person using it?',
  },
  {
    id: 'shared-decisions',
    topic: 'Co-design & participation',
    title: 'An invitation is only the start of inclusion.',
    standfirst: 'Participation depends on who can influence the decisions that follow.',
    evidence: [{ text: 'Jonathan Rix and colleagues’ systematic review places power, voice and support at the centre of participatory research. Across the literature, the way people worked together mattered: communication, relationships, flexibility and time shaped the experience of participation.', papers: ['rix-2020'] }],
    implication: 'Applied to product development, this suggests making room for disabled participants to shape the questions, respond to prototypes in their preferred ways and revisit the team’s interpretation. That application is our editorial reading of research practice. A practical starting point is to tell participants which decisions they can influence, then show what changed because of their contribution.',
    question: 'Whose contribution can change the direction of this product?',
  },
  {
    id: 'multimedia-advocacy',
    topic: 'Voice & self-advocacy',
    title: 'Give people more ways to tell their own story.',
    standfirst: 'A text box can be a narrow doorway into a much richer conversation.',
    evidence: [
      { text: 'RIX Centre researchers Watts, Kwiatkowska and Minnion describe Multimedia Advocacy as an approach to identity, communication and self-advocacy using digital media. Their paper sets out a theoretical framework; it does not test an app’s effectiveness.', papers: ['watts-2023'] },
      { text: 'A separate RIX Wiki pilot in a special needs secondary school reported positive findings for person-centred planning. The single-school setting matters: it offers a grounded example, rather than proof that the same results will occur everywhere.', papers: ['kwiatkowska-2021'] },
    ],
    implication: 'For feedback tools and personal profiles, consider offering pictures, audio and video alongside writing. These options should help people express what matters to them. Our design recommendation is to pair that flexibility with understandable sharing choices and a way for the person to review or change what is said on their behalf.',
    question: 'Can the person recognise, edit and control the story being shared?',
  },
  {
    id: 'supported-use',
    topic: 'Support & digital inclusion',
    title: 'Access also depends on the support around a product.',
    standfirst: 'Getting a device is one step. Having the opportunity to use it is another.',
    evidence: [{ text: 'Seale’s review identifies supporters’ approaches to risk and safety as important influences on technology access for people with learning disabilities. It proposes positive risk-taking as a framework for examining support, while recognising the need for further research.', papers: ['seale-2014'] }],
    implication: 'This invites product teams to consider supported use explicitly: explain permissions clearly, make mistakes recoverable and help someone practise without losing their work. Support arrangements should be discussed with the person using the product. These are design proposals informed by the review, rather than outcomes the review has demonstrated.',
    question: 'Does the support help someone make choices and build confidence?',
  },
  {
    id: 'inclusive-music',
    topic: 'Music & creative access',
    title: 'A musical instrument should make room for the musician.',
    standfirst: 'Creative access starts with the ways someone wants to play and express themselves.',
    evidence: [{ text: 'Frid’s systematic review documents accessible digital musical instruments with a broad range of control interfaces, including gaze, touchless and adapted controllers. It shows the diversity of approaches available; it does not identify a single best instrument for all musicians.', papers: ['frid-2019'] }],
    implication: 'For a music product, our practical interpretation is to involve musicians in choosing controls and feedback, then try the whole setup in the place it will be used. Ask about positioning, connections, setup assistance and opportunities to develop musical control. Assessing the experience over time can reveal barriers that a short demonstration misses.',
    question: 'Can this musician make the musical choices they want to make?',
  },
  {
    id: 'lasting-use', topic: 'Assistive technology & lasting use',
    title: 'A useful device needs a life beyond the demonstration.',
    standfirst: 'Adoption is a beginning. Continued use deserves equal attention.',
    evidence: [{ text: 'Phillips and Zhao associated assistive-device abandonment with factors including user involvement, performance and changing needs. Their observational study highlights the importance of fit over time; it does not establish a causal formula for preventing abandonment.', papers: ['phillips-1993'] }],
    implication: 'Our product recommendation is to plan follow-up after purchase or provision. Ask whether the device still fits the person’s routines, whether maintenance is manageable and whether alternatives are available when needs change. Treat a decision to stop using a product as information about its fit, rather than a failure by the user.',
    question: 'What would make this useful six months after someone first tries it?',
  },
  {
    id: 'readable-information', topic: 'Cognitive access & readable information',
    title: 'Readable information needs a conversation about understanding.',
    standfirst: 'The label “easy read” is a starting point for evaluation.',
    evidence: [{ text: 'Chinn and Homeyard’s review examines how accessible information for people with intellectual disabilities has been evaluated. It invites scrutiny of what counts as a useful outcome, rather than assuming that adapting the document completes the work.', papers: ['chinn-2017'] }],
    implication: 'For instructions, consent flows and product explanations, our proposal is to test what someone can understand and do with the information. Offer time to ask questions, explain unfamiliar terms in context and involve intended readers in revision. A short document can still leave a difficult decision unexplained.',
    question: 'Can someone use this information to make the decision in front of them?',
  },
  {
    id: 'nonvisual-interaction', topic: 'Blindness & nonvisual interaction',
    title: 'A gesture is only intuitive when it makes sense to its user.',
    standfirst: 'Visual conventions do not automatically translate into nonvisual interaction.',
    evidence: [{ text: 'Kane, Wobbrock and Ladner found differences between blind and sighted participants’ gesture preferences and performance in two studies. The findings make a case for direct investigation of interaction techniques, within the limits of their small study sample.', papers: ['kane-2011'] }],
    implication: 'When developing a touchscreen product, invite blind participants to explore and propose controls. Our practical recommendation is to make actions discoverable, provide feedback that does not depend on sight and offer a way to recover from an unintended gesture. Test with the assistive tools and settings people actually use.',
    question: 'How would someone discover and confirm this action without seeing the screen?',
  },
  {
    id: 'hearing-access', topic: 'Deafness, captions & sign language',
    title: 'Access to sound includes the meaning around the words.',
    standfirst: 'Different people need different routes into spoken and nonverbal information.',
    evidence: [{ text: 'Loaiza-Ramírez and González-Beltrán review gaps in digital accessibility guidance for deaf and hard of hearing people. They discuss captioning and the representation of nonverbal information alongside sign-based communication. The paper reviews the field rather than testing a single solution.', papers: ['loaiza-2026'] }],
    implication: 'Our editorial recommendation is to examine what a listener is expected to infer: who is speaking, whether an alert matters, or what a change in tone communicates. Discuss communication preferences with intended users, and assess captions and other access options in the actual product context.',
    question: 'What essential meaning disappears when someone cannot hear the audio?',
  },
  {
    id: 'flexible-controls', topic: 'Motor access & alternative controls',
    title: 'Let the controls adapt to the person.',
    standfirst: 'A product can accommodate different ways of acting on the same intention.',
    evidence: [{ text: 'Wobbrock and colleagues’ ability-based design framework puts users’ capabilities at the centre of interactive-system design. It offers principles and examples, rather than a universal prescription for controls.', papers: ['wobbrock-2011'] }],
    implication: 'For product teams, our recommendation is to explore alternative input methods, adjustable timing and forgiving targets with intended users. Expose useful settings clearly and make experimentation reversible. Someone should be able to change how an action is performed without losing access to the action itself.',
    question: 'Which demands could the interface change to suit this person’s movement?',
  },
  {
    id: 'ageing-access', topic: 'Ageing & sustained digital use',
    title: 'Getting online once is different from staying connected.',
    standfirst: 'Confidence, support and usefulness can change throughout a product’s life.',
    evidence: [{ text: 'Kebede and colleagues map barriers and facilitators across older adults’ digital nonuse, adoption and sustained engagement. Their scoping review finds that the literature pays more attention to initial adoption than to the other stages.', papers: ['kebede-2022'] }],
    implication: 'Our interpretation is to look beyond successful onboarding. Revisit people after updates, a changed device or a break in use. Ask whether they can recover an account, recognise a changed screen and get help in a form they prefer. Age alone should not stand in for an understanding of someone’s experience or preferences.',
    question: 'What helps someone return confidently after their routine changes?',
  },
  {
    id: 'learning-access', topic: 'Learning & education',
    title: 'Offer more than one route to taking part in learning.',
    standfirst: 'A learning product should make its educational purpose accessible in practice.',
    evidence: [{ text: 'Capp’s meta-analysis examines Universal Design for Learning through 18 empirical papers with pre- and post-testing. This is evidence about educational approaches in particular studies, rather than validation of any product carrying the UDL label.', papers: ['capp-2017'] }],
    implication: 'Our design proposal is to separate the learning goal from unnecessary demands imposed by the interface. Explore different ways to access explanations and demonstrate understanding, and check whether those choices work with assistive technology. Ask learners which barriers remain during real coursework, beyond an isolated platform demonstration.',
    question: 'Is this interface demand necessary for the skill someone is learning?',
  },
  {
    id: 'gaming-access', topic: 'Games & virtual environments',
    title: 'Preserve the challenge people came to play.',
    standfirst: 'Access options can change the route into a game while preserving meaningful choices.',
    evidence: [{ text: 'Yuan, Folmer and Harris survey game-accessibility research and strategies addressing sensory, motor and cognitive barriers. Their historical survey provides a vocabulary for examining barriers; it does not evaluate today’s games or hardware.', papers: ['yuan-2011'] }],
    implication: 'For game teams, our practical recommendation is to inspect controls, feedback, timing and information separately. Test access options with disabled players and discuss the experience they want. Ask whether an option preserves agency and understanding, including in menus, tutorials and multiplayer interaction.',
    question: 'Which challenge belongs to the game, and which comes from an inaccessible interface?',
  },
  {
    id: 'work-access', topic: 'Employment & workplace access',
    title: 'Workplace tools need to fit the work people actually do.',
    standfirst: 'Access is experienced across tasks, colleagues and the surrounding systems.',
    evidence: [{ text: 'Sauer, Parks and Heyn’s review of nine vocational studies reports positive task-performance outcomes from assistive technology for people with cognitive disabilities. The authors call for further evidence; these findings do not establish long-term employment or inclusion outcomes.', papers: ['sauer-2010'] }],
    implication: 'Our recommendation is to evaluate a workplace tool in the full workflow: instructions, task completion, handover and getting help. Include the employee in decisions about prompts and support, and review whether an accommodation remains useful as tasks change. Keep performance of a particular task distinct from wider claims about employment opportunity.',
    question: 'Does this accommodation work within the employee’s real workflow?',
  },
  {
    id: 'everyday-products', topic: 'Everyday products & environments',
    title: 'The product begins before its main feature.',
    standfirst: 'Packaging, setup and everyday handling also shape who can participate.',
    evidence: [{ text: 'Ability-based design asks designers to make systems work with people’s capabilities. Extending that lens to a product’s surrounding experience is our interpretation of the framework, rather than a finding about packaging or transport.', papers: ['wobbrock-2011'] }],
    implication: 'Examine opening, positioning, connecting, cleaning and storing alongside the central interaction. Our proposal is to involve people with different access needs in those tasks and document where assistance is required. The first physical encounter deserves the same care as the polished interface that follows.',
    question: 'Can someone reach the main feature through all the steps that surround it?',
  },
];

export function getPaper(id: string) {
  const paper = papers.find((paper) => paper.id === id);
  if (!paper) throw new Error(`Unknown research paper: ${id}`);
  return paper;
}

export function referenceNumber(id: string) {
  getPaper(id);
  return papers.findIndex((paper) => paper.id === id) + 1;
}

export function papersForCommentary(commentary: Commentary) {
  return [...new Set(commentary.evidence.flatMap((paragraph) => paragraph.papers))].map(getPaper);
}

export function topicsForPaper(id: string) {
  return commentaries.filter((commentary) => papersForCommentary(commentary).some((paper) => paper.id === id));
}
