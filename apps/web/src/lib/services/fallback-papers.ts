export interface FallbackPaper {
  id: string
  title: string
  authors: string[]
  year: number
  citationCount: number
  field: string
  abstract: string
  relevanceScore: number
  doi: string | null
}

export interface SyntheticEdge {
  source: string
  target: string
  label: string
}

export const fallbackPapers: FallbackPaper[] = [
  {
    "id": "fb-ml1",
    "title": "Attention Is All You Need",
    "authors": [
      "Ashish Vaswani",
      "Noam Shazeer",
      "Niki Parmar",
      "Jakob Uszkoreit",
      "Llion Jones",
      "Aidan N. Gomez",
      "Lukasz Kaiser",
      "Illia Polosukhin"
    ],
    "year": 2017,
    "citationCount": 120000,
    "field": "Machine Learning",
    "abstract": "The dominant sequence transduction models are based on complex recurrent or convolutional neural networks that include an encoder and a decoder. We propose the Transformer, based solely on attention mechanisms, dispensing with recurrence and convolutions entirely.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-ml2",
    "title": "BERT: Pre-training of Deep Bidirectional Transformers",
    "authors": [
      "Jacob Devlin",
      "Ming-Wei Chang",
      "Kenton Lee",
      "Kristina Toutanova"
    ],
    "year": 2019,
    "citationCount": 98000,
    "field": "Natural Language Processing",
    "abstract": "We introduce BERT, designed to pre-train deep bidirectional representations from unlabeled text by jointly conditioning on both left and right context in all layers.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-ml3",
    "title": "Deep Residual Learning for Image Recognition",
    "authors": [
      "Kaiming He",
      "Xiangyu Zhang",
      "Shaoging Ren",
      "Jian Sun"
    ],
    "year": 2015,
    "citationCount": 200000,
    "field": "Computer Vision",
    "abstract": "We present a residual learning framework to ease the training of substantially deeper networks than used previously.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-ml4",
    "title": "Generative Adversarial Nets",
    "authors": [
      "Ian Goodfellow",
      "Jean Pouget-Abadie",
      "Mehdi Mirza",
      "Bing Xu",
      "David Warde-Farley",
      "Sherjil Ozair",
      "Aaron Courville",
      "Yoshua Bengio"
    ],
    "year": 2014,
    "citationCount": 95000,
    "field": "Machine Learning",
    "abstract": "We propose a new framework for estimating generative models via an adversarial process with two models: a generator and a discriminator.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-ml5",
    "title": "Language Models are Few-Shot Learners",
    "authors": [
      "Tom B. Brown",
      "Benjamin Mann",
      "Nick Ryder",
      "Melanie Subbiah",
      "Jared Kaplan",
      "Prafulla Dhariwal",
      "Arvind Neelakantan",
      "Pranav Shyam"
    ],
    "year": 2020,
    "citationCount": 65000,
    "field": "Natural Language Processing",
    "abstract": "We demonstrate that scaling up language models greatly improves task-agnostic few-shot performance. GPT-3 has 175 billion parameters.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-ml6",
    "title": "Denoising Diffusion Probabilistic Models",
    "authors": [
      "Jonathan Ho",
      "Ajay Jain",
      "Pieter Abbeel"
    ],
    "year": 2020,
    "citationCount": 25000,
    "field": "Machine Learning",
    "abstract": "We present high quality image synthesis using diffusion probabilistic models, a class of latent variable models.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-ml7",
    "title": "An Image is Worth 16x16 Words: Transformers for Image Recognition",
    "authors": [
      "Alexey Dosovitskiy",
      "Lucas Beyer",
      "Alexander Kolesnikov",
      "Dirk Weissenborn",
      "Xiaohua Zhai",
      "Thomas Unterthiner",
      "Mostafa Dehghani",
      "Matthias Minderer"
    ],
    "year": 2020,
    "citationCount": 55000,
    "field": "Computer Vision",
    "abstract": "We show that a pure transformer applied to image patches performs very well on image classification tasks.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-ml8",
    "title": "NeRF: Representing Scenes as Neural Radiance Fields",
    "authors": [
      "Ben Mildenhall",
      "Pratul P. Srinivasan",
      "Matthew Tancik",
      "Jonathan T. Barron",
      "Ravi Ramamoorthi",
      "Ren Ng"
    ],
    "year": 2020,
    "citationCount": 30000,
    "field": "Computer Vision",
    "abstract": "We achieve state-of-the-art results for novel view synthesis by optimizing a continuous volumetric scene function.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-ml9",
    "title": "Graph Attention Networks",
    "authors": [
      "Petar Velickovic",
      "Guillem Cucurull",
      "Arantxa Casanova",
      "Adriana Romero",
      "Pietro Lio",
      "Yoshua Bengio"
    ],
    "year": 2018,
    "citationCount": 35000,
    "field": "Machine Learning",
    "abstract": "We present graph attention networks operating on graph-structured data via masked self-attentional layers.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-ml10",
    "title": "Auto-Encoding Variational Bayes",
    "authors": [
      "Diederik P. Kingma",
      "Max Welling"
    ],
    "year": 2014,
    "citationCount": 45000,
    "field": "Machine Learning",
    "abstract": "We introduce a stochastic variational inference and learning algorithm that scales to large datasets.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-ml11",
    "title": "Human-Level Control Through Deep Reinforcement Learning",
    "authors": [
      "Volodymyr Mnih",
      "Koray Kavukcuoglu",
      "David Silver",
      "Andrei A. Rusu",
      "Joel Veness",
      "Marc G. Bellemare",
      "Alex Graves",
      "Martin Riedmiller"
    ],
    "year": 2015,
    "citationCount": 60000,
    "field": "Reinforcement Learning",
    "abstract": "The first deep learning model to learn control policies directly from high-dimensional sensory input using reinforcement learning.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-ml12",
    "title": "Show and Tell: A Neural Image Caption Generator",
    "authors": [
      "Oriol Vinyals",
      "Alexander Toshev",
      "Samy Bengio",
      "Dumitru Erhan"
    ],
    "year": 2015,
    "citationCount": 12000,
    "field": "Computer Vision",
    "abstract": "A generative model based on deep recurrent architecture for generating natural sentences describing an image.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-ml13",
    "title": "EfficientNet: Rethinking Model Scaling for Convolutional Neural Networks",
    "authors": [
      "Mingxing Tan",
      "Quoc V. Le"
    ],
    "year": 2019,
    "citationCount": 25000,
    "field": "Machine Learning",
    "abstract": "We systematically study model scaling and identify that carefully balancing network depth, width, and resolution can lead to better performance. We propose a compound scaling method for ConvNets.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-ml14",
    "title": "LoRA: Low-Rank Adaptation of Large Language Models",
    "authors": [
      "Edward J. Hu",
      "Yelong Shen",
      "Phillip Wallis",
      "Zeyuan Allen-Zhu",
      "Yuanzhi Li",
      "Shean Wang",
      "Lu Wang",
      "Weizhu Chen"
    ],
    "year": 2021,
    "citationCount": 15000,
    "field": "Machine Learning",
    "abstract": "We propose Low-Rank Adaptation (LoRA), which freezes pre-trained model weights and injects trainable rank decomposition matrices into Transformer layers, drastically reducing the number of trainable parameters for downstream tasks.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-ml15",
    "title": "Rethinking the Inception Architecture for Computer Vision",
    "authors": [
      "Christian Szegedy",
      "Vincent Vanhoucke",
      "Sergey Ioffe",
      "Jonathon Shlens",
      "Zbigniew Wojna"
    ],
    "year": 2016,
    "citationCount": 30000,
    "field": "Computer Vision",
    "abstract": "We explore ways to scale up networks in ways that aim to utilize the added computation as efficiently as possible through factorization and aggressive regularization.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-astro1",
    "title": "Gravitational Waves from Binary Neutron Star Mergers",
    "authors": [
      "B. P. Abbott",
      "R. Abbott",
      "T. D. Abbott"
    ],
    "year": 2017,
    "citationCount": 5000,
    "field": "Astrophysics",
    "abstract": "First direct detection of gravitational waves from a binary neutron star inspiral by LIGO and Virgo.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-astro2",
    "title": "The Physics of Galaxy Formation and Evolution",
    "authors": [
      "A. Cattaneo",
      "A. Dekel",
      "J. Devriendt"
    ],
    "year": 2009,
    "citationCount": 900,
    "field": "Astrophysics",
    "abstract": "Review of physical processes that shape galaxy formation and evolution across cosmic time.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-astro3",
    "title": "Electromagnetic Counterparts to Gravitational Wave Sources",
    "authors": [
      "B. D. Metzger",
      "E. Berger"
    ],
    "year": 2012,
    "citationCount": 1200,
    "field": "Astrophysics",
    "abstract": "Review of electromagnetic counterparts of compact binary mergers and their detectability.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-astro4",
    "title": "The First Galaxies: Assembly of Disks and Bulges",
    "authors": [
      "Avishai Dekel",
      "Yohan Dubois"
    ],
    "year": 2015,
    "citationCount": 800,
    "field": "Astrophysics",
    "abstract": "Simulations of the formation of the first galaxies and the assembly of their disks and bulges.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-astro5",
    "title": "Spectroscopic Confirmation of High-Redshift Galaxies with JWST",
    "authors": [
      "P. A. Oesch",
      "G. Brammer",
      "P. G. van Dokkum"
    ],
    "year": 2023,
    "citationCount": 350,
    "field": "Astrophysics",
    "abstract": "JWST/NIRSpec spectroscopy confirming galaxies at redshifts beyond 10.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-astro6",
    "title": "Strong Gravitational Lensing by Galaxy Clusters",
    "authors": [
      "M. Bartelmann",
      "P. Schneider"
    ],
    "year": 2001,
    "citationCount": 4000,
    "field": "Astrophysics",
    "abstract": "Theory and observations of strong gravitational lensing by galaxy clusters.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-astro7",
    "title": "The Chemical Evolution of Galaxies",
    "authors": [
      "Francesca Matteucci"
    ],
    "year": 2001,
    "citationCount": 1500,
    "field": "Astrophysics",
    "abstract": "Chemical evolution of galaxies from nucleosynthesis to galactic scales.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-astro8",
    "title": "The Cosmological Constant and Dark Energy",
    "authors": [
      "P. J. E. Peebles",
      "B. Ratra"
    ],
    "year": 2003,
    "citationCount": 15000,
    "field": "Astrophysics",
    "abstract": "Review of the physics of the cosmological constant and dark energy.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-astro9",
    "title": "Black Hole Formation and Growth in Galaxy Centers",
    "authors": [
      "M. Volonteri",
      "A. E. Reines"
    ],
    "year": 2016,
    "citationCount": 1100,
    "field": "Astrophysics",
    "abstract": "Review of black hole formation, growth, and co-evolution with their host galaxies.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-astro10",
    "title": "Supermassive Black Holes and Their Host Galaxies",
    "authors": [
      "J. Kormendy",
      "L. C. Ho"
    ],
    "year": 2013,
    "citationCount": 8000,
    "field": "Astrophysics",
    "abstract": "Review of the demographics of supermassive black holes and their relationship with galaxy properties.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-astro11",
    "title": "Accretion Disks Around Black Holes",
    "authors": [
      "J. P. Lasota"
    ],
    "year": 2001,
    "citationCount": 3000,
    "field": "Astrophysics",
    "abstract": "Review of accretion disk theory and observations around stellar-mass and supermassive black holes.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-astro12",
    "title": "Neutron Star Mergers and Heavy Element Nucleosynthesis",
    "authors": [
      "S. Rosswog",
      "M. Liebendoerfer"
    ],
    "year": 2003,
    "citationCount": 500,
    "field": "Astrophysics",
    "abstract": "Simulations of neutron star mergers as sites for heavy element nucleosynthesis.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-astron1",
    "title": "Stellar Population Synthesis in Galaxies",
    "authors": [
      "G. Bruzual",
      "S. Charlot"
    ],
    "year": 2003,
    "citationCount": 15000,
    "field": "Astronomy",
    "abstract": "A new model for the evolution of stellar populations in galaxies from the UV to the near-infrared.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-astron2",
    "title": "The Mass Assembly History of Galaxies",
    "authors": [
      "S. Kaviraj",
      "J. Silk"
    ],
    "year": 2010,
    "citationCount": 450,
    "field": "Astronomy",
    "abstract": "The mass assembly history of galaxies using semi-analytic models.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-astron3",
    "title": "Exoplanet Atmospheres: Detection and Characterization",
    "authors": [
      "S. Seager",
      "D. Deming"
    ],
    "year": 2010,
    "citationCount": 2000,
    "field": "Astronomy",
    "abstract": "Methods for detecting and characterizing exoplanet atmospheres.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-astron4",
    "title": "Dark Matter Halos: Structure and Evolution",
    "authors": [
      "J. F. Navarro",
      "C. S. Frenk",
      "S. D. M. White"
    ],
    "year": 1997,
    "citationCount": 25000,
    "field": "Astronomy",
    "abstract": "N-body simulations of dark matter halo structure and evolution.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-astron5",
    "title": "The Cosmic Microwave Background: 25 Years of Discovery",
    "authors": [
      "G. F. Smoot",
      "D. Scott"
    ],
    "year": 2007,
    "citationCount": 300,
    "field": "Astronomy",
    "abstract": "Discovery and implications of the cosmic microwave background radiation.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-astron6",
    "title": "Automated Spectral Classification of Stars",
    "authors": [
      "C. A. L. Bailer-Jones"
    ],
    "year": 2000,
    "citationCount": 350,
    "field": "Astronomy",
    "abstract": "Methods for automated classification of stellar spectra.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-astron7",
    "title": "Supernova Spectra and Their Interpretation",
    "authors": [
      "D. Branch",
      "J. C. Wheeler"
    ],
    "year": 2017,
    "citationCount": 250,
    "field": "Astronomy",
    "abstract": "Interpretation of supernova spectra across all phases.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-astron8",
    "title": "Quasar Absorption Lines",
    "authors": [
      "D. E. Turnshek"
    ],
    "year": 1988,
    "citationCount": 200,
    "field": "Astronomy",
    "abstract": "Quasar absorption line systems as probes of intervening matter.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-astron9",
    "title": "Spectroscopic Characterization of Exoplanet Atmospheres",
    "authors": [
      "N. Madhusudhan",
      "S. Seager"
    ],
    "year": 2010,
    "citationCount": 1800,
    "field": "Astronomy",
    "abstract": "Spectroscopic characterization of exoplanet atmospheres.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-astron10",
    "title": "High-Resolution Stellar Spectroscopy",
    "authors": [
      "D. L. Lambert"
    ],
    "year": 2004,
    "citationCount": 300,
    "field": "Astronomy",
    "abstract": "Techniques and applications in high-resolution stellar spectroscopy.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-astron11",
    "title": "Planet Formation and Migration",
    "authors": [
      "P. J. Armitage"
    ],
    "year": 2007,
    "citationCount": 2000,
    "field": "Astronomy",
    "abstract": "Review of planet formation theory including core accretion and migration.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-astron12",
    "title": "The Habitable Zone Around Stars",
    "authors": [
      "R. K. Kopparapu",
      "R. Ramirez"
    ],
    "year": 2013,
    "citationCount": 800,
    "field": "Astronomy",
    "abstract": "Updated habitable zone boundaries for exoplanet characterization.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-cosmo1",
    "title": "Inflationary Universe: A Possible Solution",
    "authors": [
      "A. H. Guth"
    ],
    "year": 1981,
    "citationCount": 20000,
    "field": "Cosmology",
    "abstract": "The inflationary universe theory solves the horizon, flatness, and monopole problems.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-cosmo2",
    "title": "Cosmological Inflation and Large-Scale Structure",
    "authors": [
      "A. R. Liddle",
      "D. H. Lyth"
    ],
    "year": 2000,
    "citationCount": 5000,
    "field": "Cosmology",
    "abstract": "Review of inflationary cosmology and the generation of primordial density perturbations.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-cosmo3",
    "title": "Dark Energy and the Accelerating Universe",
    "authors": [
      "M. S. Turner"
    ],
    "year": 2001,
    "citationCount": 4000,
    "field": "Cosmology",
    "abstract": "Review of dark energy and the evidence for cosmic acceleration.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-cosmo4",
    "title": "The Cosmic Microwave Background Anisotropies",
    "authors": [
      "W. Hu",
      "S. Dodelson"
    ],
    "year": 2002,
    "citationCount": 3000,
    "field": "Cosmology",
    "abstract": "Review of CMB anisotropies and their cosmological implications.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-cosmo5",
    "title": "Large-Scale Structure of the Universe",
    "authors": [
      "V. Springel",
      "C. S. Frenk",
      "S. D. M. White"
    ],
    "year": 2006,
    "citationCount": 12000,
    "field": "Cosmology",
    "abstract": "The Millennium Simulation of cosmic structure formation.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-cosmo6",
    "title": "Baryon Acoustic Oscillations as a Standard Ruler",
    "authors": [
      "D. J. Eisenstein",
      "W. Hu"
    ],
    "year": 1998,
    "citationCount": 4000,
    "field": "Cosmology",
    "abstract": "Baryon acoustic oscillations imprinted in galaxy clustering as a cosmic standard ruler.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-spec1",
    "title": "High-Resolution Fourier Transform Spectrometry",
    "authors": [
      "J. W. Brault"
    ],
    "year": 1985,
    "citationCount": 800,
    "field": "Spectrometry",
    "abstract": "Principles and applications of Fourier transform spectrometry at high resolution.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-spec2",
    "title": "Mass Spectrometry for Proteomics",
    "authors": [
      "R. Aebersold",
      "M. Mann"
    ],
    "year": 2003,
    "citationCount": 25000,
    "field": "Spectrometry",
    "abstract": "Mass spectrometry-based proteomics and its applications in biology.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-spec3",
    "title": "Laser-Induced Breakdown Spectrometry",
    "authors": [
      "L. J. Radziemski",
      "D. A. Cremers"
    ],
    "year": 1989,
    "citationCount": 500,
    "field": "Spectrometry",
    "abstract": "Development of laser-induced breakdown spectrometry for elemental analysis.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-spec4",
    "title": "UV-Visible Spectrometry in Environmental Analysis",
    "authors": [
      "O. Thomas",
      "C. Burgess"
    ],
    "year": 2007,
    "citationCount": 400,
    "field": "Spectrometry",
    "abstract": "UV-visible spectrometry for environmental monitoring applications.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-spec5",
    "title": "Raman Spectrometry: Principles and Applications",
    "authors": [
      "D. A. Long"
    ],
    "year": 2002,
    "citationCount": 700,
    "field": "Spectrometry",
    "abstract": "Theoretical foundations and practical applications of Raman spectrometry.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-spec6",
    "title": "Atomic Absorption Spectrometry in Geochemistry",
    "authors": [
      "W. Slavin"
    ],
    "year": 1980,
    "citationCount": 300,
    "field": "Spectrometry",
    "abstract": "Atomic absorption spectrometry techniques for geochemical analysis.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-spec7",
    "title": "Time-of-Flight Secondary Ion Mass Spectrometry",
    "authors": [
      "A. Benninghoven"
    ],
    "year": 1994,
    "citationCount": 1500,
    "field": "Spectrometry",
    "abstract": "Development of TOF-SIMS for surface analysis.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-spec8",
    "title": "Near-Infrared Spectrometry in Agriculture",
    "authors": [
      "P. C. Williams",
      "K. Norris"
    ],
    "year": 2001,
    "citationCount": 600,
    "field": "Spectrometry",
    "abstract": "NIR spectrometry for agricultural product quality assessment.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-spec9",
    "title": "Spectral Unmixing in Hyperspectral Imaging",
    "authors": [
      "N. Keshava",
      "J. F. Mustard"
    ],
    "year": 2002,
    "citationCount": 3500,
    "field": "Spectrometry",
    "abstract": "Spectral unmixing techniques for hyperspectral image analysis.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-spec10",
    "title": "Flame Atomic Absorption Spectrometry",
    "authors": [
      "B. Welz",
      "M. Sperling"
    ],
    "year": 1999,
    "citationCount": 1200,
    "field": "Spectrometry",
    "abstract": "Comprehensive methods for flame atomic absorption spectrometry.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-spec11",
    "title": "Inductively Coupled Plasma Mass Spectrometry",
    "authors": [
      "S. J. Hill",
      "A. Fisher"
    ],
    "year": 2001,
    "citationCount": 800,
    "field": "Spectrometry",
    "abstract": "Development and applications of ICP-MS for trace element analysis.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-spec12",
    "title": "X-Ray Fluorescence Spectrometry in Archaeometry",
    "authors": [
      "M. Mantler",
      "M. Schreiner"
    ],
    "year": 2000,
    "citationCount": 500,
    "field": "Spectrometry",
    "abstract": "XRF applications in archaeological and cultural heritage studies.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-spec13",
    "title": "Gamma-Ray Spectrometry in Nuclear Physics",
    "authors": [
      "G. F. Knoll"
    ],
    "year": 1989,
    "citationCount": 4000,
    "field": "Spectrometry",
    "abstract": "Principles and applications of gamma-ray spectrometry for nuclear physics.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-spec14",
    "title": "NMR Spectroscopy in Structural Biology",
    "authors": [
      "K. Wuthrich"
    ],
    "year": 2001,
    "citationCount": 6000,
    "field": "Spectrometry",
    "abstract": "NMR spectroscopy methods for determining protein structures in solution.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-spec15",
    "title": "Terahertz Time-Domain Spectroscopy",
    "authors": [
      "M. Tonouchi"
    ],
    "year": 2007,
    "citationCount": 5000,
    "field": "Spectrometry",
    "abstract": "Cutting-edge terahertz spectroscopy and its applications in materials characterization.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-qp1",
    "title": "Quantum Computing with Superconducting Circuits",
    "authors": [
      "J. Clarke",
      "F. K. Wilhelm"
    ],
    "year": 2008,
    "citationCount": 6000,
    "field": "Quantum Physics",
    "abstract": "Superconducting qubits as a platform for quantum computing.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-qp2",
    "title": "Quantum Teleportation and Entanglement",
    "authors": [
      "C. H. Bennett",
      "G. Brassard",
      "C. Crepeau",
      "R. Jozsa",
      "A. Peres",
      "W. K. Wootters"
    ],
    "year": 1993,
    "citationCount": 15000,
    "field": "Quantum Physics",
    "abstract": "Theoretical proposal for quantum teleportation using entangled states.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-qp3",
    "title": "Many-Body Localization and Thermalization",
    "authors": [
      "R. Nandkishore",
      "D. A. Huse"
    ],
    "year": 2015,
    "citationCount": 3000,
    "field": "Quantum Physics",
    "abstract": "Review of many-body localization and its implications for statistical mechanics.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-qp4",
    "title": "Topological Phases of Matter",
    "authors": [
      "X. G. Wen"
    ],
    "year": 2017,
    "citationCount": 5000,
    "field": "Quantum Physics",
    "abstract": "Review of topological order and topological phases in condensed matter.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-qp5",
    "title": "Quantum Error Correction",
    "authors": [
      "D. Gottesman"
    ],
    "year": 2010,
    "citationCount": 4000,
    "field": "Quantum Physics",
    "abstract": "Theory and practice of quantum error correcting codes.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-qp6",
    "title": "The Quantum Hall Effect",
    "authors": [
      "K. von Klitzing"
    ],
    "year": 1986,
    "citationCount": 10000,
    "field": "Quantum Physics",
    "abstract": "Discovery and theory of the integer quantum Hall effect.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-bio1",
    "title": "Crispr-Cas9 Genome Engineering",
    "authors": [
      "F. A. Ran",
      "P. D. Hsu",
      "J. Wright",
      "V. Agarwala",
      "D. A. Scott",
      "F. Zhang"
    ],
    "year": 2013,
    "citationCount": 15000,
    "field": "Biology",
    "abstract": "Development of the CRISPR-Cas9 system for genome editing in eukaryotic cells.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-bio2",
    "title": "RNA Interference: The Molecular Machinery",
    "authors": [
      "G. Meister",
      "T. Tuschl"
    ],
    "year": 2004,
    "citationCount": 8000,
    "field": "Biology",
    "abstract": "Molecular mechanisms of RNA interference pathways.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-bio3",
    "title": "Deep Learning for Protein Structure Prediction",
    "authors": [
      "J. Jumper",
      "R. Evans",
      "A. Pritzel",
      "T. Green",
      "M. Figurnov",
      "O. Ronneberger",
      "K. Tunyasuvunakool",
      "R. Bates"
    ],
    "year": 2021,
    "citationCount": 20000,
    "field": "Biology",
    "abstract": "AlphaFold: accurate protein structure prediction using deep learning.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-bio4",
    "title": "Single-Cell RNA Sequencing Technology",
    "authors": [
      "A. Regev",
      "S. A. Teichmann",
      "E. S. Lander",
      "I. Amit"
    ],
    "year": 2017,
    "citationCount": 12000,
    "field": "Biology",
    "abstract": "Single-cell RNA-seq methods and their applications in biology.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-bio5",
    "title": "The Structure of the Ribosome",
    "authors": [
      "V. Ramakrishnan"
    ],
    "year": 2002,
    "citationCount": 4000,
    "field": "Biology",
    "abstract": "X-ray crystallography of the ribosome at atomic resolution.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-bio6",
    "title": "A Draft Sequence of the Human Genome",
    "authors": [
      "E. S. Lander",
      "L. M. Linton",
      "B. Birren",
      "C. Nusbaum",
      "M. C. Zody",
      "J. Baldwin",
      "K. Devon",
      "K. Dewar"
    ],
    "year": 2001,
    "citationCount": 40000,
    "field": "Biology",
    "abstract": "The human genome sequence provides a framework for understanding human biology and disease. Here we report the initial sequencing and analysis of the human genome.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-bio7",
    "title": "Induction of Pluripotent Stem Cells from Adult Human Fibroblasts by Defined Factors",
    "authors": [
      "K. Takahashi",
      "K. Tanabe",
      "M. Ohnuki",
      "M. Narita",
      "T. Ichisaka",
      "K. Tomoda",
      "S. Yamanaka"
    ],
    "year": 2007,
    "citationCount": 25000,
    "field": "Biology",
    "abstract": "We demonstrate the generation of induced pluripotent stem cells from adult human dermal fibroblasts using four transcription factors: Oct3/4, Sox2, Klf4, and c-Myc.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-bio8",
    "title": "DNA Sequencing with Chain-Terminating Inhibitors",
    "authors": [
      "F. Sanger",
      "S. Nicklen",
      "A. R. Coulson"
    ],
    "year": 1977,
    "citationCount": 80000,
    "field": "Biology",
    "abstract": "A new method for determining nucleotide sequences in DNA using dideoxynucleotide chain terminators and polyacrylamide gel electrophoresis.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-chem1",
    "title": "Graphene: Synthesis and Properties",
    "authors": [
      "A. K. Geim",
      "K. S. Novoselov"
    ],
    "year": 2007,
    "citationCount": 30000,
    "field": "Chemistry",
    "abstract": "Review of graphene synthesis, electronic properties, and applications.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-chem2",
    "title": "Perovskite Solar Cells",
    "authors": [
      "H. J. Snaith"
    ],
    "year": 2013,
    "citationCount": 15000,
    "field": "Chemistry",
    "abstract": "Progress in perovskite solar cell efficiency and stability.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-chem3",
    "title": "Click Chemistry: Concept and Applications",
    "authors": [
      "H. C. Kolb",
      "M. G. Finn",
      "K. B. Sharpless"
    ],
    "year": 2001,
    "citationCount": 25000,
    "field": "Chemistry",
    "abstract": "The concept of click chemistry for rapid synthesis of new compounds.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-chem4",
    "title": "Metal-Organic Frameworks for Gas Storage",
    "authors": [
      "H. Furukawa",
      "K. E. Cordova",
      "M. O'Keeffe",
      "O. M. Yaghi"
    ],
    "year": 2013,
    "citationCount": 12000,
    "field": "Chemistry",
    "abstract": "Design and synthesis of metal-organic frameworks for gas storage and separation.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-chem5",
    "title": "Electrochemical Energy Storage",
    "authors": [
      "B. Dunn",
      "H. Kamath",
      "J. M. Tarascon"
    ],
    "year": 2011,
    "citationCount": 8000,
    "field": "Chemistry",
    "abstract": "Review of electrochemical energy storage technologies beyond lithium-ion.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-mat1",
    "title": "High-Entropy Alloys: A New Paradigm",
    "authors": [
      "J. W. Yeh",
      "S. K. Chen",
      "S. J. Lin",
      "J. Y. Gan",
      "T. S. Chin",
      "T. T. Shun",
      "C. H. Tsau",
      "S. Y. Chang"
    ],
    "year": 2004,
    "citationCount": 12000,
    "field": "Materials Science",
    "abstract": "High-entropy alloys with multiple principal elements for novel properties.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-mat2",
    "title": "Additive Manufacturing of Metals",
    "authors": [
      "D. Herzog",
      "V. Seyda",
      "E. Wycisk",
      "C. Emmelmann"
    ],
    "year": 2016,
    "citationCount": 5000,
    "field": "Materials Science",
    "abstract": "Review of additive manufacturing processes for metallic components.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-mat3",
    "title": "Metamaterials: Physics and Engineering",
    "authors": [
      "N. I. Zheludev",
      "Y. S. Kivshar"
    ],
    "year": 2012,
    "citationCount": 8000,
    "field": "Materials Science",
    "abstract": "From photonic crystals to metamaterials with negative refractive index.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-mat4",
    "title": "Two-Dimensional Materials Beyond Graphene",
    "authors": [
      "S. Z. Butler",
      "S. M. Hollen",
      "L. Cao",
      "Y. Cui",
      "J. A. Gupta",
      "H. R. Gutierrez",
      "T. F. Heinz"
    ],
    "year": 2013,
    "citationCount": 10000,
    "field": "Materials Science",
    "abstract": "Emerging 2D materials including TMDs, hBN, and phosphorene.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-mat5",
    "title": "Shape Memory Alloys and Their Applications",
    "authors": [
      "J. M. Jani",
      "M. Leary",
      "A. Subic",
      "M. A. Gibson"
    ],
    "year": 2014,
    "citationCount": 4000,
    "field": "Materials Science",
    "abstract": "Review of shape memory alloys, their properties, and engineering applications.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-neuro1",
    "title": "Deep Neural Networks for Brain Mapping",
    "authors": [
      "A. Makropoulos",
      "S. J. Counsell",
      "M. Rueckert"
    ],
    "year": 2018,
    "citationCount": 800,
    "field": "Neuroscience",
    "abstract": "Machine learning approaches for brain image segmentation and analysis.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-neuro2",
    "title": "Optogenetics: Controlling Neurons with Light",
    "authors": [
      "K. Deisseroth"
    ],
    "year": 2011,
    "citationCount": 10000,
    "field": "Neuroscience",
    "abstract": "Optogenetic methods for controlling neuronal activity with light.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-neuro3",
    "title": "The Connectome: Mapping Neural Connections",
    "authors": [
      "O. Sporns",
      "G. Tononi",
      "R. Kotter"
    ],
    "year": 2005,
    "citationCount": 5000,
    "field": "Neuroscience",
    "abstract": "The connectome concept for mapping neural connections in the brain.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-neuro4",
    "title": "Brain-Computer Interfaces: Principles and Practice",
    "authors": [
      "J. R. Wolpaw",
      "N. Birbaumer",
      "D. J. McFarland",
      "G. Pfurtscheller",
      "T. M. Vaughan"
    ],
    "year": 2002,
    "citationCount": 7000,
    "field": "Neuroscience",
    "abstract": "Principles of brain-computer interfaces for communication and control.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-neuro5",
    "title": "Functional MRI of the Human Brain",
    "authors": [
      "S. Ogawa",
      "T. M. Lee",
      "A. R. Kay",
      "D. W. Tank"
    ],
    "year": 1990,
    "citationCount": 25000,
    "field": "Neuroscience",
    "abstract": "Blood oxygenation level dependent contrast for functional brain imaging.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-neuro6",
    "title": "The Organization of the Human Cerebral Cortex Estimated by Intrinsic Functional Connectivity",
    "authors": [
      "B. T. T. Yeo",
      "F. M. Krienen",
      "J. Sepulcre",
      "M. R. Sabuncu",
      "D. Lashkari",
      "M. Hollinshead",
      "J. L. Roffman",
      "J. W. Smoller"
    ],
    "year": 2011,
    "citationCount": 12000,
    "field": "Neuroscience",
    "abstract": "We characterize the organization of the human cerebral cortex using resting-state functional connectivity MRI and identify seven major networks.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-neuro7",
    "title": "Neurogenesis in the Adult Human Hippocampus",
    "authors": [
      "P. S. Eriksson",
      "E. Perfilieva",
      "T. Bj\u00f6rk-Eriksson",
      "A. M. Alborn",
      "C. Nordborg",
      "D. A. Peterson",
      "F. H. Gage"
    ],
    "year": 1998,
    "citationCount": 15000,
    "field": "Neuroscience",
    "abstract": "We provide evidence that new neurons are generated from dividing progenitor cells in the dentate gyrus of the adult human hippocampus.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-neuro8",
    "title": "A Neural Substrate of Prediction and Reward",
    "authors": [
      "W. Schultz",
      "P. Dayan",
      "P. R. Montague"
    ],
    "year": 1997,
    "citationCount": 20000,
    "field": "Neuroscience",
    "abstract": "The mesencephalic dopamine neurons and their striatal targets process information about reward prediction and uncertainty.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-phys1",
    "title": "The Higgs Boson: Discovery and Properties",
    "authors": [
      "G. Aad",
      "T. Abajyan",
      "B. Abbott",
      "J. Abdallah",
      "S. Abdel Khalek",
      "A. A. Abdelalim"
    ],
    "year": 2012,
    "citationCount": 12000,
    "field": "Physics",
    "abstract": "Observation of a new particle consistent with the Higgs boson at the LHC.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-phys2",
    "title": "Gravitational Waves: A New Window on the Universe",
    "authors": [
      "B. P. Abbott",
      "R. Abbott",
      "T. D. Abbott"
    ],
    "year": 2016,
    "citationCount": 8000,
    "field": "Physics",
    "abstract": "First observation of gravitational waves from a binary black hole merger.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-phys3",
    "title": "The Standard Model of Particle Physics",
    "authors": [
      "M. K. Gaillard",
      "P. D. Grannis",
      "F. J. Sciulli"
    ],
    "year": 1999,
    "citationCount": 4000,
    "field": "Physics",
    "abstract": "Review of the Standard Model of particle physics and experimental tests.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-phys4",
    "title": "Neutrino Oscillations and Mass",
    "authors": [
      "Y. Fukuda",
      "T. Hayakawa",
      "E. Ichihara",
      "K. Inoue",
      "K. Ishihara",
      "H. Ishino"
    ],
    "year": 1998,
    "citationCount": 15000,
    "field": "Physics",
    "abstract": "Evidence for neutrino oscillations from Super-Kamiokande atmospheric neutrino data.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-phys5",
    "title": "Quantum Field Theory in Curved Spacetime",
    "authors": [
      "N. D. Birrell",
      "P. C. W. Davies"
    ],
    "year": 1984,
    "citationCount": 5000,
    "field": "Physics",
    "abstract": "Quantum field theory in curved spacetime and Hawking radiation.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-clim1",
    "title": "Climate Change and Extreme Weather Events",
    "authors": [
      "S. Rahmstorf",
      "D. Coumou"
    ],
    "year": 2011,
    "citationCount": 3000,
    "field": "Climate Science",
    "abstract": "Link between climate change and the frequency of extreme weather events.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-clim2",
    "title": "Carbon Capture and Storage Technologies",
    "authors": [
      "B. Metz",
      "O. Davidson",
      "H. De Coninck",
      "M. Loos",
      "L. Meyer"
    ],
    "year": 2005,
    "citationCount": 6000,
    "field": "Climate Science",
    "abstract": "Review of carbon capture and storage for climate change mitigation.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-clim3",
    "title": "Solar Energy Conversion: From Photovoltaics to Fuels",
    "authors": [
      "N. S. Lewis",
      "D. G. Nocera"
    ],
    "year": 2006,
    "citationCount": 10000,
    "field": "Climate Science",
    "abstract": "Solar energy conversion technologies for sustainable energy production.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-clim4",
    "title": "The Global Carbon Cycle: A Test of Our Knowledge",
    "authors": [
      "P. Falkowski",
      "R. J. Scholes",
      "E. Boyle",
      "J. Canadell",
      "D. Canfield",
      "J. Elser",
      "N. Gruber",
      "K. Hibbard"
    ],
    "year": 2000,
    "citationCount": 8000,
    "field": "Climate Science",
    "abstract": "Review of the global carbon cycle and human impacts on atmospheric CO2.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-clim5",
    "title": "Remote Sensing of Environmental Change",
    "authors": [
      "S. L. Ustin",
      "M. O. Smith",
      "S. Jacquemoud",
      "M. M. Verstraete",
      "Y. Govaerts"
    ],
    "year": 1999,
    "citationCount": 2000,
    "field": "Climate Science",
    "abstract": "Hyperspectral remote sensing for monitoring environmental change.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-eng1",
    "title": "Reinforcement Learning for Robot Control",
    "authors": [
      "J. Kober",
      "J. A. Bagnell",
      "J. Peters"
    ],
    "year": 2013,
    "citationCount": 5000,
    "field": "Robotics",
    "abstract": "Reinforcement learning methods for autonomous robot control.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-eng2",
    "title": "Autonomous Vehicle Technology: A Review",
    "authors": [
      "J. M. Anderson",
      "K. Nidhi",
      "K. D. Stanley",
      "P. Sorensen",
      "C. Samaras",
      "O. A. Oluwatola"
    ],
    "year": 2014,
    "citationCount": 4000,
    "field": "Engineering",
    "abstract": "State of the art in autonomous vehicle technology and policy implications.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-eng3",
    "title": "Soft Robotics: A Perspective",
    "authors": [
      "D. Rus",
      "M. T. Tolley"
    ],
    "year": 2015,
    "citationCount": 6000,
    "field": "Robotics",
    "abstract": "Soft robotics: from materials to actuation and control.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-eng4",
    "title": "Sliding Mode Control: Theory and Applications",
    "authors": [
      "V. Utkin",
      "J. Guldner",
      "J. Shi"
    ],
    "year": 1999,
    "citationCount": 8000,
    "field": "Engineering",
    "abstract": "Theory and applications of sliding mode control in nonlinear systems.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-eng5",
    "title": "Distributed Optimization in Networked Systems",
    "authors": [
      "S. Boyd",
      "N. Parikh",
      "E. Chu",
      "B. Peleato",
      "J. Eckstein"
    ],
    "year": 2011,
    "citationCount": 20000,
    "field": "Engineering",
    "abstract": "Distributed optimization algorithms for large-scale networked systems.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-math1",
    "title": "Modular Elliptic Curves and Fermat's Last Theorem",
    "authors": [
      "Andrew Wiles"
    ],
    "year": 1995,
    "citationCount": 8000,
    "field": "Mathematics",
    "abstract": "This paper proves that every semistable elliptic curve over Q is modular, which together with the work of Ribet implies Fermat's Last Theorem.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-math2",
    "title": "The Entropy Formula for the Ricci Flow and its Geometric Applications",
    "authors": [
      "Grisha Perelman"
    ],
    "year": 2002,
    "citationCount": 5000,
    "field": "Mathematics",
    "abstract": "We introduce a monotonic entropy functional for the Ricci flow and use it to prove that no nontrivial Ricci breathers exist on compact manifolds, a key step toward the Poincare conjecture.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-math3",
    "title": "On Formally Undecidable Propositions of Principia Mathematica and Related Systems",
    "authors": [
      "Kurt Godel"
    ],
    "year": 1931,
    "citationCount": 15000,
    "field": "Mathematics",
    "abstract": "We demonstrate that in any consistent formal system powerful enough to describe arithmetic, there exist propositions that cannot be proved or disproved within the system.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-math4",
    "title": "Ueber die Anzahl der Primzahlen unter einer gegebenen Groesse",
    "authors": [
      "Bernhard Riemann"
    ],
    "year": 1859,
    "citationCount": 10000,
    "field": "Mathematics",
    "abstract": "We investigate the distribution of prime numbers and formulate the Riemann hypothesis relating the zeros of the zeta function to prime number distribution.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-math5",
    "title": "Equilibrium Points in N-Person Games",
    "authors": [
      "John F. Nash"
    ],
    "year": 1950,
    "citationCount": 25000,
    "field": "Mathematics",
    "abstract": "We prove the existence of equilibrium points in finite n-person games, establishing the foundation of non-cooperative game theory.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-med1",
    "title": "Safety and Efficacy of the BNT162b2 mRNA Covid-19 Vaccine",
    "authors": [
      "F. P. Polack",
      "S. J. Thomas",
      "N. Kitchin",
      "J. Absalon",
      "A. Gurtman",
      "S. Lockhart",
      "J. L. Perez",
      "G. Perez Marc"
    ],
    "year": 2020,
    "citationCount": 35000,
    "field": "Medicine",
    "abstract": "A two-dose regimen of BNT162b2 conferred 95% protection against Covid-19 in persons 16 years of age or older, with a favorable safety profile.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-med2",
    "title": "CRISPR-Cas9 In Vivo Gene Editing for Transthyretin Amyloidosis",
    "authors": [
      "J. D. Gillmore",
      "E. Gane",
      "J. Taubel",
      "J. Kao",
      "M. Fontana",
      "M. L. Maitland",
      "J. Seitzer",
      "D. O'Connell"
    ],
    "year": 2021,
    "citationCount": 5000,
    "field": "Medicine",
    "abstract": "We report the first in-human trial of CRISPR-Cas9 mediated gene editing, demonstrating safe and durable reduction of serum transthyretin in patients.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-med3",
    "title": "Atezolizumab plus Bevacizumab in Unresectable Hepatocellular Carcinoma",
    "authors": [
      "R. S. Finn",
      "S. Qin",
      "M. Ikeda",
      "P. R. Galle",
      "M. Ducreux",
      "T. Y. Kim",
      "M. Kudo",
      "V. Breder"
    ],
    "year": 2020,
    "citationCount": 8000,
    "field": "Medicine",
    "abstract": "Atezolizumab combined with bevacizumab significantly improved overall survival and progression-free survival in patients with unresectable hepatocellular carcinoma.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-med4",
    "title": "Sipuleucel-T Immunotherapy for Castration-Resistant Prostate Cancer",
    "authors": [
      "P. W. Kantoff",
      "C. S. Higano",
      "N. D. Shore",
      "E. R. Berger",
      "E. J. Small",
      "D. F. Penson",
      "C. H. Redfern",
      "A. C. Ferrari"
    ],
    "year": 2010,
    "citationCount": 6000,
    "field": "Medicine",
    "abstract": "Sipuleucel-T, an autologous cellular immunotherapy, significantly prolonged overall survival among men with metastatic castration-resistant prostate cancer.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-med5",
    "title": "The Sequence of the Human Genome",
    "authors": [
      "J. C. Venter",
      "M. D. Adams",
      "E. W. Myers",
      "P. W. Li",
      "R. J. Mural",
      "G. G. Sutton",
      "H. O. Smith",
      "M. Yandell"
    ],
    "year": 2001,
    "citationCount": 30000,
    "field": "Medicine",
    "abstract": "The whole-genome shotgun sequencing of the human genome reveals 2.91 billion base pairs and approximately 26,000 protein-coding genes.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-econ1",
    "title": "Prospect Theory: An Analysis of Decision under Risk",
    "authors": [
      "Daniel Kahneman",
      "Amos Tversky"
    ],
    "year": 1979,
    "citationCount": 50000,
    "field": "Economics",
    "abstract": "We present a critique of expected utility theory and develop prospect theory as an alternative model of choice under risk, incorporating loss aversion and probability weighting.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-econ2",
    "title": "Efficient Capital Markets: A Review of Theory and Empirical Work",
    "authors": [
      "Eugene F. Fama"
    ],
    "year": 1970,
    "citationCount": 30000,
    "field": "Economics",
    "abstract": "We review the theoretical and empirical literature on efficient capital markets and find that security prices fully reflect available information.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-econ3",
    "title": "Theory of Games and Economic Behavior",
    "authors": [
      "John von Neumann",
      "Oskar Morgenstern"
    ],
    "year": 1944,
    "citationCount": 40000,
    "field": "Economics",
    "abstract": "We establish the mathematical foundations of game theory and its application to economic behavior, introducing the minimax theorem and expected utility theory.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-econ4",
    "title": "A Contribution to the Theory of Economic Growth",
    "authors": [
      "Robert M. Solow"
    ],
    "year": 1956,
    "citationCount": 30000,
    "field": "Economics",
    "abstract": "We present a model of long-run economic growth driven by capital accumulation, labor growth, and technological progress, showing that sustained growth requires technological change.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-econ5",
    "title": "The Market for Lemons: Quality Uncertainty and the Market Mechanism",
    "authors": [
      "George A. Akerlof"
    ],
    "year": 1970,
    "citationCount": 25000,
    "field": "Economics",
    "abstract": "We show that asymmetric information between buyers and sellers can lead to adverse selection, causing markets with low quality goods to dominate or even collapse.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-psych1",
    "title": "Behavioral Study of Obedience",
    "authors": [
      "Stanley Milgram"
    ],
    "year": 1963,
    "citationCount": 15000,
    "field": "Psychology",
    "abstract": "We investigate obedience to authority by measuring the willingness of subjects to administer electric shocks to a learner, revealing that ordinary people can commit destructive acts under authority.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-psych2",
    "title": "Cognitive Consequences of Forced Compliance",
    "authors": [
      "Leon Festinger",
      "James M. Carlsmith"
    ],
    "year": 1959,
    "citationCount": 12000,
    "field": "Psychology",
    "abstract": "We demonstrate that when people are forced to behave in a manner contrary to their beliefs, they experience cognitive dissonance and change their attitudes to reduce discomfort.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-psych3",
    "title": "A Simulation Study of the Psychology of Imprisonment",
    "authors": [
      "Craig Haney",
      "W. Curtis Banks",
      "Philip G. Zimbardo"
    ],
    "year": 1973,
    "citationCount": 10000,
    "field": "Psychology",
    "abstract": "A simulated prison study demonstrating how situational forces can transform ordinary individuals into perpetrators of cruelty or passive victims of abuse.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-psych4",
    "title": "The Magical Number Seven, Plus or Minus Two: Some Limits on Our Capacity for Processing Information",
    "authors": [
      "George A. Miller"
    ],
    "year": 1956,
    "citationCount": 40000,
    "field": "Psychology",
    "abstract": "We examine the limits of human information processing capacity, finding that short-term memory can hold approximately seven chunks of information.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-psych5",
    "title": "Loss Aversion in Riskless Choice: A Reference-Dependent Model",
    "authors": [
      "Amos Tversky",
      "Daniel Kahneman"
    ],
    "year": 1991,
    "citationCount": 15000,
    "field": "Psychology",
    "abstract": "We develop a reference-dependent theory of consumer choice showing that losses loom larger than gains, leading to asymmetric price sensitivity.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-cs1",
    "title": "MapReduce: Simplified Data Processing on Large Clusters",
    "authors": [
      "Jeffrey Dean",
      "Sanjay Ghemawat"
    ],
    "year": 2004,
    "citationCount": 30000,
    "field": "Computer Systems",
    "abstract": "MapReduce is a programming model for processing large datasets on commodity clusters, automatically handling parallelization, fault tolerance, and load balancing.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-cs2",
    "title": "The Google File System",
    "authors": [
      "Sanjay Ghemawat",
      "Howard Gobioff",
      "Shun-Tak Leung"
    ],
    "year": 2003,
    "citationCount": 15000,
    "field": "Computer Systems",
    "abstract": "We present the Google File System, a scalable distributed file system designed for large data-intensive applications running on commodity hardware with fault tolerance.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-cs3",
    "title": "The Case for the Reduced Instruction Set Computer",
    "authors": [
      "David A. Patterson",
      "Carlo H. Sequin"
    ],
    "year": 1982,
    "citationCount": 5000,
    "field": "Computer Systems",
    "abstract": "We argue that a reduced instruction set computer (RISC) with a simpler, more regular instruction set can achieve higher performance than complex instruction set computers.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-cs4",
    "title": "Bitcoin: A Peer-to-Peer Electronic Cash System",
    "authors": [
      "Satoshi Nakamoto"
    ],
    "year": 2008,
    "citationCount": 40000,
    "field": "Computer Systems",
    "abstract": "We propose a peer-to-peer electronic cash system that allows online payments without a trusted intermediary using cryptographic proof instead of third-party verification.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-cs5",
    "title": "The UNIX Time-Sharing System",
    "authors": [
      "Dennis M. Ritchie",
      "Ken Thompson"
    ],
    "year": 1974,
    "citationCount": 10000,
    "field": "Computer Systems",
    "abstract": "We describe the UNIX time-sharing system, its file system, process control, and command interface that influenced modern operating system design.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-ds1",
    "title": "Visualizing Data using t-SNE",
    "authors": [
      "Laurens van der Maaten",
      "Geoffrey Hinton"
    ],
    "year": 2008,
    "citationCount": 40000,
    "field": "Data Science",
    "abstract": "We present t-distributed stochastic neighbor embedding (t-SNE) for visualizing high-dimensional data in low-dimensional maps, particularly suited for visualization of complex datasets.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-ds2",
    "title": "Random Forests",
    "authors": [
      "Leo Breiman"
    ],
    "year": 2001,
    "citationCount": 80000,
    "field": "Data Science",
    "abstract": "Random forests are a combination of tree predictors that aggregate many decision trees, achieving high accuracy and robustness against overfitting through bagging and random feature selection.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-ds3",
    "title": "XGBoost: A Scalable Tree Boosting System",
    "authors": [
      "Tianqi Chen",
      "Carlos Guestrin"
    ],
    "year": 2016,
    "citationCount": 40000,
    "field": "Data Science",
    "abstract": "We present XGBoost, a scalable end-to-end tree boosting system that is widely used for classification and regression tasks, achieving state-of-the-art results on many benchmarks.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-ds4",
    "title": "LIBSVM: A Library for Support Vector Machines",
    "authors": [
      "Chih-Chung Chang",
      "Chih-Jen Lin"
    ],
    "year": 2011,
    "citationCount": 50000,
    "field": "Data Science",
    "abstract": "LIBSVM is a library for support vector machines providing efficient implementations of various SVM formulations for classification, regression, and distribution estimation.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-ds5",
    "title": "The Elements of Statistical Learning: Data Mining, Inference, and Prediction",
    "authors": [
      "Trevor Hastie",
      "Robert Tibshirani",
      "Jerome Friedman"
    ],
    "year": 2009,
    "citationCount": 60000,
    "field": "Data Science",
    "abstract": "A comprehensive overview of statistical learning methods including supervised and unsupervised learning, model selection, and ensemble methods for data science applications.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-nlp-001",
    "title": "Improving Language Understanding by Generative Pre-Training",
    "authors": [
      "Alec Radford",
      "Karthik Narasimhan",
      "Tim Salimans",
      "Ilya Sutskever"
    ],
    "year": 2018,
    "citationCount": 15000,
    "field": "Natural Language Processing",
    "abstract": "We demonstrate that a generative pre-trained language model can be fine-tuned to achieve strong performance on a range of NLP tasks, introducing the GPT framework.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-nlp-002",
    "title": "Language Models are Unsupervised Multitask Learners",
    "authors": [
      "Alec Radford",
      "Jeffrey Wu",
      "Rewon Child",
      "David Luan",
      "Dario Amodei",
      "Ilya Sutskever"
    ],
    "year": 2019,
    "citationCount": 25000,
    "field": "Natural Language Processing",
    "abstract": "We show that language models begin to learn NLP tasks without explicit supervision when scaled up, introducing GPT-2 with 1.5 billion parameters.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-nlp-003",
    "title": "Exploring the Limits of Transfer Learning with a Unified Text-to-Text Transformer",
    "authors": [
      "Colin Raffel",
      "Noam Shazeer",
      "Adam Roberts",
      "Katherine Lee",
      "Sharan Narang",
      "Michael Matena",
      "Yanqi Zhou",
      "Wei Li",
      "Peter J. Liu"
    ],
    "year": 2020,
    "citationCount": 30000,
    "field": "Natural Language Processing",
    "abstract": "We introduce a unified text-to-text transformer framework that achieves state-of-the-art results on multiple NLP benchmarks by treating every task as text generation.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-nlp-004",
    "title": "XLNet: Generalized Autoregressive Pretraining for Language Understanding",
    "authors": [
      "Zhilin Yang",
      "Zihang Dai",
      "Yiming Yang",
      "Jaime Carbonell",
      "Ruslan Salakhutdinov",
      "Quoc V. Le"
    ],
    "year": 2019,
    "citationCount": 12000,
    "field": "Natural Language Processing",
    "abstract": "We propose XLNet, a generalized autoregressive pretraining method that learns bidirectional contexts by maximizing the expected likelihood over all permutations of the factorization order.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-nlp-005",
    "title": "RoBERTa: A Robustly Optimized BERT Pretraining Approach",
    "authors": [
      "Yinhan Liu",
      "Myle Ott",
      "Naman Goyal",
      "Jingfei Du",
      "Mandar Joshi",
      "Danqi Chen",
      "Omer Levy",
      "Mike Lewis",
      "Luke Zettlemoyer",
      "Veselin Stoyanov"
    ],
    "year": 2019,
    "citationCount": 25000,
    "field": "Natural Language Processing",
    "abstract": "We replicate BERT pretraining and systematically measure the impact of key hyperparameters and training data size, revealing that BERT was significantly undertrained.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-nlp-006",
    "title": "ELECTRA: Pre-training Text Encoders as Discriminators Rather Than Generators",
    "authors": [
      "Kevin Clark",
      "Minh-Thang Luong",
      "Quoc V. Le",
      "Christopher D. Manning"
    ],
    "year": 2020,
    "citationCount": 8000,
    "field": "Natural Language Processing",
    "abstract": "We propose a more sample-efficient pretraining task that trains a discriminator to detect replaced tokens, achieving strong results with less compute.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-nlp-007",
    "title": "ALBERT: A Lite BERT for Self-supervised Learning of Language Representations",
    "authors": [
      "Zhenzhong Lan",
      "Mingda Chen",
      "Sebastian Goodman",
      "Kevin Gimpel",
      "Piyush Sharma",
      "Radu Soricut"
    ],
    "year": 2020,
    "citationCount": 10000,
    "field": "Natural Language Processing",
    "abstract": "We present ALBERT with parameter-reduction techniques that lower memory consumption and increase training speed while maintaining state-of-the-art performance.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-nlp-008",
    "title": "BART: Denoising Sequence-to-Sequence Pre-training for Natural Language Generation",
    "authors": [
      "Mike Lewis",
      "Yinhan Liu",
      "Naman Goyal",
      "Marjan Ghazvininejad",
      "Abdelrahman Mohamed",
      "Omer Levy",
      "Veselin Stoyanov",
      "Luke Zettlemoyer"
    ],
    "year": 2019,
    "citationCount": 15000,
    "field": "Natural Language Processing",
    "abstract": "We combine bidirectional and autoregressive transformers in a denoising autoencoder, achieving strong results on text generation tasks.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-nlp-009",
    "title": "PEGASUS: Pre-training with Extracted Gap-sentences for Abstractive Summarization",
    "authors": [
      "Jingqing Zhang",
      "Yao Zhao",
      "Mohammad Saleh",
      "Peter J. Liu"
    ],
    "year": 2020,
    "citationCount": 5000,
    "field": "Natural Language Processing",
    "abstract": "We propose a new self-supervised objective that masks entire sentences to improve abstractive summarization performance.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-nlp-010",
    "title": "Longformer: The Long-Document Transformer",
    "authors": [
      "Iz Beltagy",
      "Matthew E. Peters",
      "Arman Cohan"
    ],
    "year": 2020,
    "citationCount": 7000,
    "field": "Natural Language Processing",
    "abstract": "We introduce a transformer variant with a combination of local and global attention that scales linearly with sequence length for long-document processing.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-nlp-011",
    "title": "Big Bird: Transformers for Longer Sequences",
    "authors": [
      "Manzil Zaheer",
      "Guru Guruganesh",
      "Avinava Dubey",
      "Joshua Ainslie",
      "Chris Alberti",
      "Santiago Ontanon",
      "Philip Pham",
      "Anirudh Ravula",
      "Qifan Wang",
      "Li Yang",
      "Amr Ahmed"
    ],
    "year": 2020,
    "citationCount": 5000,
    "field": "Natural Language Processing",
    "abstract": "We propose a sparse attention mechanism that reduces quadratic complexity to linear, enabling transformers to process sequences up to 4096 tokens.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-nlp-012",
    "title": "Reformer: The Efficient Transformer",
    "authors": [
      "Nikita Kitaev",
      "Lukasz Kaiser",
      "Anselm Levskaya"
    ],
    "year": 2020,
    "citationCount": 4000,
    "field": "Natural Language Processing",
    "abstract": "We introduce locality-sensitive hashing attention and reversible layers to make transformers more memory and time efficient for long sequences.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-nlp-013",
    "title": "Linformer: Self-Attention with Linear Complexity",
    "authors": [
      "Sinong Wang",
      "Belinda Z. Li",
      "Madian Khabsa",
      "Han Fang",
      "Hao Ma"
    ],
    "year": 2020,
    "citationCount": 3000,
    "field": "Natural Language Processing",
    "abstract": "We approximate standard self-attention with a low-rank matrix to achieve linear time and space complexity for transformer models.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-nlp-014",
    "title": "Sentence-BERT: Sentence Embeddings using Siamese BERT-Networks",
    "authors": [
      "Nils Reimers",
      "Iryna Gurevych"
    ],
    "year": 2019,
    "citationCount": 18000,
    "field": "Natural Language Processing",
    "abstract": "We modify BERT using siamese and triplet networks to derive semantically meaningful sentence embeddings that can be compared using cosine similarity.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-nlp-015",
    "title": "DistilBERT, a distilled version of BERT: smaller, faster, cheaper and lighter",
    "authors": [
      "Victor Sanh",
      "Lysandre Debut",
      "Julien Chaumond",
      "Thomas Wolf"
    ],
    "year": 2019,
    "citationCount": 10000,
    "field": "Natural Language Processing",
    "abstract": "We distill BERT into a smaller model that retains 97% of its language understanding while being 40% smaller and 60% faster.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-nlp-016",
    "title": "DeBERTa: Decoding-enhanced BERT with Disentangled Attention",
    "authors": [
      "Pengcheng He",
      "Xiaodong Liu",
      "Jianfeng Gao",
      "Weizhu Chen"
    ],
    "year": 2021,
    "citationCount": 5000,
    "field": "Natural Language Processing",
    "abstract": "We introduce a disentangled attention mechanism with two separate content and position embedding vectors, improving efficiency of BERT pretraining.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-nlp-017",
    "title": "GLU Variants Improve Transformer",
    "authors": [
      "Noam Shazeer"
    ],
    "year": 2020,
    "citationCount": 3000,
    "field": "Natural Language Processing",
    "abstract": "We show that replacing ReLU with gated linear unit variants in the feed-forward layer of transformers improves performance on multiple language tasks.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-nlp-018",
    "title": "Switch Transformers: Scaling to Trillion Parameter Models",
    "authors": [
      "William Fedus",
      "Barret Zoph",
      "Noam Shazeer"
    ],
    "year": 2022,
    "citationCount": 4000,
    "field": "Natural Language Processing",
    "abstract": "We simplify and improve mixture-of-experts routing by using a sparse switch activation that routes each token to a single expert, enabling trillion-parameter models.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-nlp-019",
    "title": "PaLM: Scaling Language Modeling with Pathways",
    "authors": [
      "Aakanksha Chowdhery",
      "Sharan Narang",
      "Jacob Devlin",
      "Maarten Bosma",
      "Gaurav Mishra",
      "Adam Roberts",
      "Paul Barham",
      "Hyung Won Chung"
    ],
    "year": 2022,
    "citationCount": 8000,
    "field": "Natural Language Processing",
    "abstract": "We present a 540-billion parameter language model trained with the Pathways system, demonstrating strong performance on reasoning, translation, and code generation.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-nlp-020",
    "title": "LLaMA: Open and Efficient Foundation Language Models",
    "authors": [
      "Hugo Touvron",
      "Thibaut Lavril",
      "Gautier Izacard",
      "Xavier Martinet",
      "Marie-Anne Lachaux",
      "Timothee Lacroix",
      "Baptiste Roziere",
      "Naman Goyal"
    ],
    "year": 2023,
    "citationCount": 12000,
    "field": "Natural Language Processing",
    "abstract": "We introduce LLaMA, a collection of foundation language models from 7B to 65B parameters, trained on publicly available datasets and outperforming larger models.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-nlp-021",
    "title": "Training Compute-Optimal Large Language Models",
    "authors": [
      "Jordan Hoffmann",
      "Sebastian Borgeaud",
      "Arthur Mensch",
      "Elena Buchatskaya",
      "Trevor Cai",
      "Eliza Rutherford",
      "Diego de Las Casas",
      "Lisa Anne Hendricks"
    ],
    "year": 2022,
    "citationCount": 6000,
    "field": "Natural Language Processing",
    "abstract": "We show that for a given compute budget, the optimal model size and training data size follow a power-law relationship, challenging the approach of scaling only model size.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-nlp-022",
    "title": "Training Language Models to Follow Instructions with Human Feedback",
    "authors": [
      "Long Ouyang",
      "Jeff Wu",
      "Xu Jiang",
      "Diogo Almeida",
      "Carroll L. Wainwright",
      "Pamela Mishkin",
      "Chong Zhang",
      "Sandhini Agarwal"
    ],
    "year": 2022,
    "citationCount": 10000,
    "field": "Natural Language Processing",
    "abstract": "We fine-tune GPT-3 using reinforcement learning from human feedback to align language models with user intent, producing the InstructGPT models.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-nlp-023",
    "title": "Chain-of-Thought Prompting Elicits Reasoning in Large Language Models",
    "authors": [
      "Jason Wei",
      "Xuezhi Wang",
      "Dale Schuurmans",
      "Maarten Bosma",
      "Brian Ichter",
      "Fei Xia",
      "Ed Chi",
      "Quoc V. Le",
      "Denny Zhou"
    ],
    "year": 2022,
    "citationCount": 8000,
    "field": "Natural Language Processing",
    "abstract": "We show that generating intermediate reasoning steps through chain-of-thought prompting significantly improves the reasoning ability of large language models.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-nlp-024",
    "title": "Improving Language Models by Retrieving from Trillions of Tokens",
    "authors": [
      "Sebastian Borgeaud",
      "Arthur Mensch",
      "Jordan Hoffmann",
      "Trevor Cai",
      "Eliza Rutherford",
      "Katie Millican",
      "George van den Driessche",
      "Jean-Baptiste Lespiau"
    ],
    "year": 2022,
    "citationCount": 3000,
    "field": "Natural Language Processing",
    "abstract": "We augment autoregressive language models with a retrieval mechanism that accesses a large text database, improving factual accuracy and perplexity.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-nlp-025",
    "title": "SPECTER: Document-level Representation Learning using Citation-informed Transformers",
    "authors": [
      "Arman Cohan",
      "Sergey Feldman",
      "Iz Beltagy",
      "Doug Downey",
      "Daniel S. Weld"
    ],
    "year": 2020,
    "citationCount": 3000,
    "field": "Natural Language Processing",
    "abstract": "We pretrain a transformer model on a large corpus of scientific documents using a novel citation prediction objective for document-level embeddings.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-nlp-026",
    "title": "GPT-4 Technical Report",
    "authors": [
      "OpenAI"
    ],
    "year": 2023,
    "citationCount": 15000,
    "field": "Natural Language Processing",
    "abstract": "We report the development of GPT-4, a large multimodal model that exhibits human-level performance on various professional and academic benchmarks.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-nlp-027",
    "title": "Llama 2: Open Foundation and Fine-Tuned Chat Models",
    "authors": [
      "Hugo Touvron",
      "Louis Martin",
      "Kevin Stone",
      "Peter Albert",
      "Amjad Almahairi",
      "Yasmine Babaei",
      "Nikolay Bashlykov",
      "Soumya Batra"
    ],
    "year": 2023,
    "citationCount": 8000,
    "field": "Natural Language Processing",
    "abstract": "We develop and release Llama 2, a collection of pretrained and fine-tuned large language models optimized for dialogue with up to 70 billion parameters.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-nlp-028",
    "title": "Mistral 7B",
    "authors": [
      "Albert Q. Jiang",
      "Alexandre Sablayrolles",
      "Arthur Mensch",
      "Chris Bamford",
      "Devendra Singh Chaplot",
      "Diego de las Casas",
      "Florian Bressand",
      "Gianna Lengyel"
    ],
    "year": 2023,
    "citationCount": 4000,
    "field": "Natural Language Processing",
    "abstract": "We introduce Mistral 7B, a 7-billion-parameter language model that outperforms larger models on standard benchmarks through efficient architecture design.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-nlp-029",
    "title": "Mixtral of Experts",
    "authors": [
      "Albert Q. Jiang",
      "Alexandre Sablayrolles",
      "Antoine Roux",
      "Arthur Mensch",
      "Baptiste Roziere",
      "Laurent Bossard",
      "Nicolas Chatillon",
      "Pierre-Emmanuel Jouve"
    ],
    "year": 2024,
    "citationCount": 3000,
    "field": "Natural Language Processing",
    "abstract": "We introduce a sparse mixture-of-experts language model that matches or exceeds larger dense models while being more computationally efficient.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-nlp-030",
    "title": "Gemma: Open Models Based on Gemini Research and Technology",
    "authors": [
      "Gemma Team",
      "Google DeepMind"
    ],
    "year": 2024,
    "citationCount": 2000,
    "field": "Natural Language Processing",
    "abstract": "We introduce Gemma, a family of lightweight open language models built from the same research and technology used to create Gemini models.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-vision-001",
    "title": "Very Deep Convolutional Networks for Large-Scale Image Recognition",
    "authors": [
      "Karen Simonyan",
      "Andrew Zisserman"
    ],
    "year": 2015,
    "citationCount": 110000,
    "field": "Computer Vision",
    "abstract": "We investigate the effect of convolutional network depth on accuracy, showing that using very small 3x3 filters and increasing depth significantly improves performance.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-vision-002",
    "title": "You Only Look Once: Unified, Real-Time Object Detection",
    "authors": [
      "Joseph Redmon",
      "Santosh Divvala",
      "Ross Girshick",
      "Ali Farhadi"
    ],
    "year": 2016,
    "citationCount": 45000,
    "field": "Computer Vision",
    "abstract": "We present a single neural network that predicts bounding boxes and class probabilities directly from full images in one evaluation, enabling real-time object detection.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-vision-003",
    "title": "Mask R-CNN",
    "authors": [
      "Kaiming He",
      "Georgia Gkioxari",
      "Piotr Dollar",
      "Ross Girshick"
    ],
    "year": 2017,
    "citationCount": 40000,
    "field": "Computer Vision",
    "abstract": "We extend Faster R-CNN by adding a branch for predicting segmentation masks on each Region of Interest, achieving instance segmentation alongside object detection.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-vision-004",
    "title": "Faster R-CNN: Towards Real-Time Object Detection with Region Proposal Networks",
    "authors": [
      "Shaoqing Ren",
      "Kaiming He",
      "Ross Girshick",
      "Jian Sun"
    ],
    "year": 2015,
    "citationCount": 55000,
    "field": "Computer Vision",
    "abstract": "We introduce a Region Proposal Network that shares full-image convolutional features with the detection network, enabling nearly cost-free region proposals.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-vision-005",
    "title": "End-to-End Object Detection with Transformers",
    "authors": [
      "Nicolas Carion",
      "Francisco Massa",
      "Gabriel Synnaeve",
      "Nicolas Usunier",
      "Alexander Kirillov",
      "Sergey Zagoruyko"
    ],
    "year": 2020,
    "citationCount": 12000,
    "field": "Computer Vision",
    "abstract": "We introduce DETR, a transformer-based object detection system that treats detection as a direct set prediction problem, eliminating hand-crafted components like NMS.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-vision-006",
    "title": "A Style-Based Generator Architecture for Generative Adversarial Networks",
    "authors": [
      "Tero Karras",
      "Samuli Laine",
      "Timo Aila"
    ],
    "year": 2019,
    "citationCount": 15000,
    "field": "Computer Vision",
    "abstract": "We propose a style-based generator for GANs that automatically learns to separate high-level attributes and stochastic variation in the generated images.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-vision-007",
    "title": "Learning Transferable Visual Models From Natural Language Supervision",
    "authors": [
      "Alec Radford",
      "Jong Wook Kim",
      "Chris Hallacy",
      "Aditya Ramesh",
      "Gabriel Goh",
      "Sandhini Agarwal",
      "Girish Sastry",
      "Amanda Askell"
    ],
    "year": 2021,
    "citationCount": 25000,
    "field": "Computer Vision",
    "abstract": "We train CLIP on 400 million image-text pairs using contrastive learning, achieving zero-shot transfer to many visual classification tasks.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-vision-008",
    "title": "Zero-Shot Text-to-Image Generation",
    "authors": [
      "Aditya Ramesh",
      "Mikhail Pavlov",
      "Gabriel Goh",
      "Scott Gray",
      "Chelsea Voss",
      "Alec Radford",
      "Mark Chen",
      "Ilya Sutskever"
    ],
    "year": 2021,
    "citationCount": 10000,
    "field": "Computer Vision",
    "abstract": "We introduce DALL-E, a decoder-only transformer that generates images from text descriptions using a discrete variational autoencoder and autoregressive modeling.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-vision-009",
    "title": "High-Resolution Image Synthesis with Latent Diffusion Models",
    "authors": [
      "Robin Rombach",
      "Andreas Blattmann",
      "Dominik Lorenz",
      "Patrick Esser",
      "Bjorn Ommer"
    ],
    "year": 2022,
    "citationCount": 15000,
    "field": "Computer Vision",
    "abstract": "We apply diffusion models in a compressed latent space, achieving high-quality text-to-image generation with significantly reduced computational requirements.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-vision-010",
    "title": "U-Net: Convolutional Networks for Biomedical Image Segmentation",
    "authors": [
      "Olaf Ronneberger",
      "Philipp Fischer",
      "Thomas Brox"
    ],
    "year": 2015,
    "citationCount": 70000,
    "field": "Computer Vision",
    "abstract": "We present a network architecture with a contracting path and symmetric expanding path that achieves precise localization for biomedical image segmentation.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-vision-011",
    "title": "Densely Connected Convolutional Networks",
    "authors": [
      "Gao Huang",
      "Zhuang Liu",
      "Laurens van der Maaten",
      "Kilian Q. Weinberger"
    ],
    "year": 2017,
    "citationCount": 40000,
    "field": "Computer Vision",
    "abstract": "We introduce DenseNet, where each layer receives feature maps from all preceding layers, mitigating the vanishing gradient problem and strengthening feature propagation.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-vision-012",
    "title": "MobileNets: Efficient Convolutional Neural Networks for Mobile Vision Applications",
    "authors": [
      "Andrew G. Howard",
      "Menglong Zhu",
      "Bo Chen",
      "Dmitry Kalenichenko",
      "Weijun Wang",
      "Tobias Weyand",
      "Marco Andreetto",
      "Hartwig Adam"
    ],
    "year": 2017,
    "citationCount": 35000,
    "field": "Computer Vision",
    "abstract": "We present a streamlined architecture using depthwise separable convolutions to build lightweight deep neural networks for mobile and embedded vision applications.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-vision-013",
    "title": "Aggregated Residual Transformations for Deep Neural Networks",
    "authors": [
      "Saining Xie",
      "Ross Girshick",
      "Piotr Dollar",
      "Zhuowen Tu",
      "Kaiming He"
    ],
    "year": 2017,
    "citationCount": 20000,
    "field": "Computer Vision",
    "abstract": "We introduce ResNeXt, a residual network that adopts multi-branch architecture based on grouped convolutions, improving accuracy without increasing parameter count.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-vision-014",
    "title": "SSD: Single Shot MultiBox Detector",
    "authors": [
      "Wei Liu",
      "Dragomir Anguelov",
      "Dumitru Erhan",
      "Christian Szegedy",
      "Scott Reed",
      "Cheng-Yang Fu",
      "Alexander C. Berg"
    ],
    "year": 2016,
    "citationCount": 35000,
    "field": "Computer Vision",
    "abstract": "We present a single-shot detector that discretizes the output space of bounding boxes into a set of default boxes over different aspect ratios and scales.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-vision-015",
    "title": "DeepLab: Semantic Image Segmentation with Deep Convolutional Nets, Atrous Convolution, and Fully Connected CRFs",
    "authors": [
      "Liang-Chieh Chen",
      "George Papandreou",
      "Iasonas Kokkinos",
      "Kevin Murphy",
      "Alan L. Yuille"
    ],
    "year": 2017,
    "citationCount": 25000,
    "field": "Computer Vision",
    "abstract": "We combine atrous convolution with fully connected CRFs to control the resolution of feature responses and refine localization for semantic segmentation.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-vision-016",
    "title": "Image-to-Image Translation with Conditional Adversarial Networks",
    "authors": [
      "Phillip Isola",
      "Jun-Yan Zhu",
      "Tinghui Zhou",
      "Alexei A. Efros"
    ],
    "year": 2017,
    "citationCount": 25000,
    "field": "Computer Vision",
    "abstract": "We develop a conditional GAN framework for general-purpose image-to-image translation tasks, learning a mapping from input to output images.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-vision-017",
    "title": "Unpaired Image-to-Image Translation using Cycle-Consistent Adversarial Networks",
    "authors": [
      "Jun-Yan Zhu",
      "Taesung Park",
      "Phillip Isola",
      "Alexei A. Efros"
    ],
    "year": 2017,
    "citationCount": 25000,
    "field": "Computer Vision",
    "abstract": "We introduce CycleGAN for learning to translate between domains without paired examples using cycle-consistency loss.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-vision-018",
    "title": "Masked Autoencoders Are Scalable Vision Learners",
    "authors": [
      "Kaiming He",
      "Xinlei Chen",
      "Saining Xie",
      "Yanghao Li",
      "Piotr Dollar",
      "Ross Girshick"
    ],
    "year": 2022,
    "citationCount": 10000,
    "field": "Computer Vision",
    "abstract": "We show that masked autoencoders with a high masking ratio create a meaningful pretraining task for vision transformers, achieving strong transfer performance.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-vision-019",
    "title": "Swin Transformer: Hierarchical Vision Transformer using Shifted Windows",
    "authors": [
      "Ze Liu",
      "Yutong Lin",
      "Yue Cao",
      "Han Hu",
      "Yixuan Wei",
      "Zheng Zhang",
      "Stephen Lin",
      "Baining Guo"
    ],
    "year": 2021,
    "citationCount": 15000,
    "field": "Computer Vision",
    "abstract": "We present a hierarchical vision transformer based on shifted windows that achieves state-of-the-art performance on image classification and dense prediction tasks.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-vision-020",
    "title": "A ConvNet for the 2020s",
    "authors": [
      "Zhuang Liu",
      "Hanzi Mao",
      "Chao-Yuan Wu",
      "Christoph Feichtenhofer",
      "Trevor Darrell",
      "Saining Xie"
    ],
    "year": 2022,
    "citationCount": 5000,
    "field": "Computer Vision",
    "abstract": "We modernize the standard ConvNet architecture using advanced transformer-inspired design principles, showing that pure ConvNets can match transformer performance.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-vision-021",
    "title": "Segment Anything",
    "authors": [
      "Alexander Kirillov",
      "Eric Mintun",
      "Nikhila Ravi",
      "Hanzi Mao",
      "Chloe Rolland",
      "Laura Gustafson",
      "Tete Xiao",
      "Spencer Whitehead"
    ],
    "year": 2023,
    "citationCount": 10000,
    "field": "Computer Vision",
    "abstract": "We introduce the Segment Anything model and a dataset of 1 billion masks for promptable segmentation, enabling zero-shot generalization to new tasks.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-vision-022",
    "title": "Emerging Properties in Self-Supervised Vision Transformers",
    "authors": [
      "Mathilde Caron",
      "Hugo Touvron",
      "Ishan Misra",
      "Herve Jegou",
      "Julien Mairal",
      "Piotr Bojanowski",
      "Armand Joulin"
    ],
    "year": 2021,
    "citationCount": 8000,
    "field": "Computer Vision",
    "abstract": "We show that self-supervised ViT features explicitly contain scene layout and object boundaries, properties not present in supervised ViTs.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-vision-023",
    "title": "Neural Discrete Representation Learning",
    "authors": [
      "Aaron van den Oord",
      "Oriol Vinyals",
      "Koray Kavukcuoglu"
    ],
    "year": 2017,
    "citationCount": 10000,
    "field": "Computer Vision",
    "abstract": "We introduce the Vector Quantized Variational Autoencoder, which learns a discrete codebook of visual concepts for generating high-quality images.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-vision-024",
    "title": "A Simple Framework for Contrastive Learning of Visual Representations",
    "authors": [
      "Ting Chen",
      "Simon Kornblith",
      "Mohammad Norouzi",
      "Geoffrey Hinton"
    ],
    "year": 2020,
    "citationCount": 15000,
    "field": "Computer Vision",
    "abstract": "We simplify contrastive learning by using a composition of data augmentations and a contrastive loss, achieving strong visual representations without negatives.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-vision-025",
    "title": "Bootstrap Your Own Latent: A New Approach to Self-Supervised Learning",
    "authors": [
      "Jean-Baptiste Grill",
      "Florian Strub",
      "Florent Altche",
      "Corentin Tallec",
      "Pierre Richemond",
      "Elena Buchatskaya",
      "Carl Doersch",
      "Bernardo Avila Pires"
    ],
    "year": 2020,
    "citationCount": 6000,
    "field": "Computer Vision",
    "abstract": "We introduce BYOL, a self-supervised learning method that achieves state-of-the-art results without using negative pairs by predicting the output of a target network.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-graph-001",
    "title": "Semi-Supervised Classification with Graph Convolutional Networks",
    "authors": [
      "Thomas N. Kipf",
      "Max Welling"
    ],
    "year": 2017,
    "citationCount": 35000,
    "field": "Machine Learning",
    "abstract": "We introduce a scalable approach for semi-supervised learning on graph-structured data using a first-order approximation of spectral graph convolutions.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-graph-002",
    "title": "Inductive Representation Learning on Large Graphs",
    "authors": [
      "William L. Hamilton",
      "Rex Ying",
      "Jure Leskovec"
    ],
    "year": 2017,
    "citationCount": 20000,
    "field": "Machine Learning",
    "abstract": "We propose GraphSAGE, a framework for inductive node embedding that generates representations by sampling and aggregating features from local neighborhoods.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-graph-003",
    "title": "How Powerful are Graph Neural Networks?",
    "authors": [
      "Keyulu Xu",
      "Weihua Hu",
      "Jure Leskovec",
      "Stefanie Jegelka"
    ],
    "year": 2019,
    "citationCount": 10000,
    "field": "Machine Learning",
    "abstract": "We characterize the discriminative power of GNNs by connecting them to the Weisfeiler-Lehman graph isomorphism test and propose a maximally powerful GIN.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-graph-004",
    "title": "Neural Message Passing for Quantum Chemistry",
    "authors": [
      "Justin Gilmer",
      "Samuel S. Schoenholz",
      "Patrick F. Riley",
      "Oriol Vinyals",
      "George E. Dahl"
    ],
    "year": 2017,
    "citationCount": 15000,
    "field": "Machine Learning",
    "abstract": "We introduce the Message Passing Neural Network framework for learning on molecular graphs, achieving state-of-the-art results on quantum chemistry benchmarks.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-graph-005",
    "title": "Modeling Relational Data with Graph Convolutional Networks",
    "authors": [
      "Michael Schlichtkrull",
      "Thomas N. Kipf",
      "Peter Bloem",
      "Rianne van den Berg",
      "Ivan Titov",
      "Max Welling"
    ],
    "year": 2018,
    "citationCount": 5000,
    "field": "Machine Learning",
    "abstract": "We extend GCNs to handle directed and labeled graphs for relational data modeling, including link prediction and entity classification tasks.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-graph-006",
    "title": "Link Prediction Based on Graph Neural Networks",
    "authors": [
      "Muhan Zhang",
      "Yixin Chen"
    ],
    "year": 2018,
    "citationCount": 3000,
    "field": "Machine Learning",
    "abstract": "We propose SEAL, a GNN-based framework for link prediction that extracts enclosing subgraphs and learns from their structural patterns.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-graph-007",
    "title": "Node2Vec: Scalable Feature Learning for Networks",
    "authors": [
      "Aditya Grover",
      "Jure Leskovec"
    ],
    "year": 2016,
    "citationCount": 15000,
    "field": "Machine Learning",
    "abstract": "We propose node2vec, a framework for learning continuous feature representations for nodes in networks using biased random walks that balance exploration and exploitation.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-graph-008",
    "title": "DeepWalk: Online Learning of Social Representations",
    "authors": [
      "Bryan Perozzi",
      "Rami Al-Rfou",
      "Steven Skiena"
    ],
    "year": 2014,
    "citationCount": 15000,
    "field": "Machine Learning",
    "abstract": "We introduce DeepWalk, a method for learning latent representations of vertices in a network using local information from truncated random walks.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-graph-009",
    "title": "LINE: Large-scale Information Network Embedding",
    "authors": [
      "Jian Tang",
      "Meng Qu",
      "Mingzhe Wang",
      "Ming Zhang",
      "Jun Yan",
      "Qiaozhu Mei"
    ],
    "year": 2015,
    "citationCount": 10000,
    "field": "Machine Learning",
    "abstract": "We propose LINE, a network embedding method that preserves both first-order and second-order proximity in large-scale information networks.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-graph-010",
    "title": "GraphRNN: Generating Realistic Graphs with Deep Auto-regressive Models",
    "authors": [
      "Jiaxuan You",
      "Rex Ying",
      "Xiang Ren",
      "William L. Hamilton",
      "Jure Leskovec"
    ],
    "year": 2018,
    "citationCount": 3000,
    "field": "Machine Learning",
    "abstract": "We propose a deep autoregressive model for graph generation that captures the complex structure of real-world graphs through sequential vertex and edge generation.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-graph-011",
    "title": "SIGN: Scalable Inception Graph Neural Networks",
    "authors": [
      "Fabrizio Frasca",
      "Emanuele Rossi",
      "Davide Eynard",
      "Ben Chamberlain",
      "Michael Bronstein",
      "Federico Monti"
    ],
    "year": 2020,
    "citationCount": 1000,
    "field": "Machine Learning",
    "abstract": "We propose a scalable GNN architecture that precomputes multi-scale graph convolutions and uses an inception-style aggregation for fast training.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-graph-012",
    "title": "Deep Graph Infomax",
    "authors": [
      "Petar Velickovic",
      "William Fedus",
      "William L. Hamilton",
      "Pietro Lio",
      "Yoshua Bengio",
      "R. Devon Hjelm"
    ],
    "year": 2019,
    "citationCount": 4000,
    "field": "Machine Learning",
    "abstract": "We introduce a general framework for unsupervised learning on graph-structured data based on maximizing mutual information between local and global representations.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-graph-013",
    "title": "Simple and Deep Graph Convolutional Networks",
    "authors": [
      "Ming Chen",
      "Zhewei Wei",
      "Zengfeng Huang",
      "Bolin Ding",
      "Yaliang Li"
    ],
    "year": 2020,
    "citationCount": 2000,
    "field": "Machine Learning",
    "abstract": "We propose GCNII, a deep GCN model that addresses the over-smoothing problem using initial residual and identity mapping connections.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-graph-014",
    "title": "Representation Learning on Graphs with Jumping Knowledge Networks",
    "authors": [
      "Keyulu Xu",
      "Chengtao Li",
      "Yonglong Tian",
      "Tomohiro Sonobe",
      "Ken-ichi Kawarabayashi",
      "Stefanie Jegelka"
    ],
    "year": 2018,
    "citationCount": 3000,
    "field": "Machine Learning",
    "abstract": "We propose Jumping Knowledge Networks that adaptively combine features from different neighborhood ranges for graph representation learning.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-graph-015",
    "title": "Provably Powerful Graph Networks",
    "authors": [
      "Haggai Maron",
      "Heli Ben-Hamu",
      "Hadar Serviansky",
      "Yaron Lipman"
    ],
    "year": 2019,
    "citationCount": 1000,
    "field": "Machine Learning",
    "abstract": "We propose second-order graph neural networks that are provably as powerful as the Weisfeiler-Lehman test for graph isomorphism.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-rl-001",
    "title": "Proximal Policy Optimization Algorithms",
    "authors": [
      "John Schulman",
      "Filip Wolski",
      "Prafulla Dhariwal",
      "Alec Radford",
      "Oleg Klimov"
    ],
    "year": 2017,
    "citationCount": 30000,
    "field": "Reinforcement Learning",
    "abstract": "We propose PPO, a family of policy gradient methods that achieve reliable and stable training by limiting the policy update size with a clipped surrogate objective.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-rl-002",
    "title": "Asynchronous Methods for Deep Reinforcement Learning",
    "authors": [
      "Volodymyr Mnih",
      "Adria Puigdomenech Badia",
      "Mehdi Mirza",
      "Alex Graves",
      "Timothy Lillicrap",
      "Tim Harley",
      "David Silver",
      "Koray Kavukcuoglu"
    ],
    "year": 2016,
    "citationCount": 15000,
    "field": "Reinforcement Learning",
    "abstract": "We introduce asynchronous advantage actor-critic methods that use multiple worker threads to stabilize deep RL training without experience replay.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-rl-003",
    "title": "Soft Actor-Critic: Off-Policy Maximum Entropy Deep Reinforcement Learning with a Stochastic Actor",
    "authors": [
      "Tuomas Haarnoja",
      "Aurick Zhou",
      "Pieter Abbeel",
      "Sergey Levine"
    ],
    "year": 2018,
    "citationCount": 12000,
    "field": "Reinforcement Learning",
    "abstract": "We propose an off-policy actor-critic method that maximizes both expected return and policy entropy, leading to improved exploration and robustness.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-rl-004",
    "title": "Addressing Function Approximation Error in Actor-Critic Methods",
    "authors": [
      "Scott Fujimoto",
      "Herke van Hoof",
      "David Meger"
    ],
    "year": 2018,
    "citationCount": 7000,
    "field": "Reinforcement Learning",
    "abstract": "We introduce TD3, which addresses function approximation error by using clipped double Q-learning and delayed policy updates.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-rl-005",
    "title": "Mastering the Game of Go with Deep Neural Networks and Tree Search",
    "authors": [
      "David Silver",
      "Aja Huang",
      "Chris J. Maddison",
      "Arthur Guez",
      "Laurent Sifre",
      "George van den Driessche",
      "Julian Schrittwieser",
      "Ioannis Antonoglou"
    ],
    "year": 2016,
    "citationCount": 20000,
    "field": "Reinforcement Learning",
    "abstract": "We introduce AlphaGo, the first program to defeat a world champion Go player using deep neural networks combined with Monte Carlo tree search.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-rl-006",
    "title": "Mastering Chess and Shogi by Self-Play with a General Reinforcement Learning Algorithm",
    "authors": [
      "David Silver",
      "Thomas Hubert",
      "Julian Schrittwieser",
      "Ioannis Antonoglou",
      "Matthew Lai",
      "Arthur Guez",
      "Marc Lanctot",
      "Laurent Sifre"
    ],
    "year": 2017,
    "citationCount": 10000,
    "field": "Reinforcement Learning",
    "abstract": "We present AlphaZero, a general reinforcement learning algorithm that masters chess, shogi, and Go through self-play without domain-specific knowledge.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-rl-007",
    "title": "Mastering Atari, Go, Chess and Shogi by Planning with a Learned Model",
    "authors": [
      "Julian Schrittwieser",
      "Ioannis Antonoglou",
      "Thomas Hubert",
      "Karen Simonyan",
      "Laurent Sifre",
      "Simon Schmitt",
      "Arthur Guez",
      "Edward Lockhart"
    ],
    "year": 2020,
    "citationCount": 5000,
    "field": "Reinforcement Learning",
    "abstract": "We introduce MuZero, which achieves state-of-the-art performance in Atari and board games by planning with a learned model without access to game rules.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-rl-008",
    "title": "Dream to Control: Learning Behaviors by Latent Imagination",
    "authors": [
      "Danijar Hafner",
      "Timothy Lillicrap",
      "Jimmy Ba",
      "Mohammad Norouzi"
    ],
    "year": 2020,
    "citationCount": 3000,
    "field": "Reinforcement Learning",
    "abstract": "We introduce Dreamer, a reinforcement learning agent that learns long-horizon behaviors from images purely by planning in a learned latent space.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-rl-009",
    "title": "World Models",
    "authors": [
      "David Ha",
      "Jurgen Schmidhuber"
    ],
    "year": 2018,
    "citationCount": 4000,
    "field": "Reinforcement Learning",
    "abstract": "We propose a world model framework where a variational autoencoder learns a compressed representation and a recurrent neural network predicts future states.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-rl-010",
    "title": "Rainbow: Combining Improvements in Deep Reinforcement Learning",
    "authors": [
      "Matteo Hessel",
      "Joseph Modayil",
      "Hado van Hasselt",
      "Tom Schaul",
      "Georg Ostrovski",
      "Will Dabney",
      "Dan Horgan",
      "Bilal Piot"
    ],
    "year": 2018,
    "citationCount": 5000,
    "field": "Reinforcement Learning",
    "abstract": "We combine six DQN extensions into a single agent called Rainbow, demonstrating significant improvements over prior methods on Atari benchmarks.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-rl-011",
    "title": "IMPALA: Scalable Distributed Deep-RL with Importance Weighted Actor-Learner Architectures",
    "authors": [
      "Lasse Espeholt",
      "Hubert Soyer",
      "Remi Munos",
      "Karen Simonyan",
      "Volodymyr Mnih",
      "Tom Ward",
      "Yotam Doron",
      "Vlad Firoiu"
    ],
    "year": 2018,
    "citationCount": 4000,
    "field": "Reinforcement Learning",
    "abstract": "We introduce a scalable distributed architecture for deep RL that uses thousands of actors and importance-weighted learning for off-policy correction.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-rl-012",
    "title": "Recurrent Experience Replay in Distributed Reinforcement Learning",
    "authors": [
      "Steven Kapturowski",
      "Georg Ostrovski",
      "John Quan",
      "Remi Munos",
      "Will Dabney"
    ],
    "year": 2019,
    "citationCount": 2000,
    "field": "Reinforcement Learning",
    "abstract": "We introduce R2D2, a distributed RL method that combines experience replay with recurrent neural networks for handling partially observable environments.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-rl-013",
    "title": "Conservative Q-Learning for Offline Reinforcement Learning",
    "authors": [
      "Aviral Kumar",
      "Aurick Zhou",
      "George Tucker",
      "Sergey Levine"
    ],
    "year": 2020,
    "citationCount": 3000,
    "field": "Reinforcement Learning",
    "abstract": "We propose CQL, a Q-function regularization method that learns conservative value functions to address overestimation in offline RL.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-rl-014",
    "title": "Decision Transformer: Reinforcement Learning via Sequence Modeling",
    "authors": [
      "Lili Chen",
      "Kevin Lu",
      "Aravind Rajeswaran",
      "Kimin Lee",
      "Aditya Grover",
      "Michael Laskin",
      "Pieter Abbeel",
      "Aravind Srinivas",
      "Igor Mordatch"
    ],
    "year": 2021,
    "citationCount": 3000,
    "field": "Reinforcement Learning",
    "abstract": "We cast RL as a sequence modeling problem using a transformer architecture that outputs actions based on returns-to-go and past states.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-rl-015",
    "title": "V-MPO: On-Policy Maximum a Posteriori Policy Optimization",
    "authors": [
      "H. Francis Song",
      "Abbas Abdolmaleki",
      "Jost Tobias Springenberg",
      "Aidan Clark",
      "Hubert Soyer",
      "Jack W. Rae",
      "Seb Noury",
      "Arun Ahuja"
    ],
    "year": 2020,
    "citationCount": 1000,
    "field": "Reinforcement Learning",
    "abstract": "We propose a maximum a posteriori policy optimization method that handles both discrete and continuous control with stable and efficient training.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-sys-001",
    "title": "Bigtable: A Distributed Storage System for Structured Data",
    "authors": [
      "Fay Chang",
      "Jeffrey Dean",
      "Sanjay Ghemawat",
      "Wilson C. Hsieh",
      "Deborah A. Wallach",
      "Mike Burrows",
      "Tushar Chandra",
      "Andrew Fikes",
      "Robert E. Gruber"
    ],
    "year": 2006,
    "citationCount": 15000,
    "field": "Computer Systems",
    "abstract": "We describe Bigtable, a distributed storage system for managing structured data across thousands of servers designed for scalable and reliable performance.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-sys-002",
    "title": "Spanner: Google's Globally Distributed Database",
    "authors": [
      "James C. Corbett",
      "Jeffrey Dean",
      "Michael Epstein",
      "Andrew Fikes",
      "Christopher Frost",
      "JJ Furman",
      "Sanjay Ghemawat",
      "Andrey Gubarev"
    ],
    "year": 2012,
    "citationCount": 8000,
    "field": "Computer Systems",
    "abstract": "We present Spanner, a scalable globally distributed database that provides externally consistent reads and writes using TrueTime for clock synchronization.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-sys-003",
    "title": "Dynamo: Amazon's Highly Available Key-Value Store",
    "authors": [
      "Giuseppe DeCandia",
      "Deniz Hastorun",
      "Madan Jampani",
      "Gunavardhan Kakulapati",
      "Avinash Lakshman",
      "Alex Pilchin",
      "Swaminathan Sivasubramanian",
      "Peter Vosshall"
    ],
    "year": 2007,
    "citationCount": 10000,
    "field": "Computer Systems",
    "abstract": "We present Dynamo, a highly available key-value storage system that trades consistency for availability using object versioning and quorum replication.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-sys-004",
    "title": "Kafka: a Distributed Messaging System for Log Processing",
    "authors": [
      "Jay Kreps",
      "Neha Narkhede",
      "Jun Rao"
    ],
    "year": 2011,
    "citationCount": 8000,
    "field": "Computer Systems",
    "abstract": "We present Kafka, a distributed messaging system designed for high-throughput log processing that combines messaging and log storage semantics.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-sys-005",
    "title": "Resilient Distributed Datasets: A Fault-Tolerant Abstraction for In-Memory Cluster Computing",
    "authors": [
      "Matei Zaharia",
      "Mosharaf Chowdhury",
      "Tathagata Das",
      "Ankur Dave",
      "Justin Ma",
      "Murphy McCauly",
      "Michael J. Franklin",
      "Scott Shenker",
      "Ion Stoica"
    ],
    "year": 2012,
    "citationCount": 25000,
    "field": "Computer Systems",
    "abstract": "We introduce Resilient Distributed Datasets that enable efficient reuse of intermediate results in cluster computing through a lineage-based fault tolerance mechanism.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-sys-006",
    "title": "Apache Flink: Stream Processing at Scale",
    "authors": [
      "Paris Carbone",
      "Asterios Katsifodimos",
      "Stephan Ewen",
      "Volker Markl",
      "Seif Haridi",
      "Kostas Tzoumas"
    ],
    "year": 2015,
    "citationCount": 4000,
    "field": "Computer Systems",
    "abstract": "We present Apache Flink, a streaming-first data processing system that provides exactly-once semantics and stateful computations at scale.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-sys-007",
    "title": "Ray: A Distributed Framework for Emerging AI Applications",
    "authors": [
      "Philipp Moritz",
      "Robert Nishihara",
      "Stephanie Wang",
      "Alexey Tumanov",
      "Richard Liaw",
      "Eric Liang",
      "Melih Elibol",
      "Zongheng Yang"
    ],
    "year": 2018,
    "citationCount": 5000,
    "field": "Computer Systems",
    "abstract": "We present Ray, a distributed execution framework that supports both task-parallel and actor-based programming models for AI applications.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-sys-008",
    "title": "TensorFlow: A System for Large-Scale Machine Learning",
    "authors": [
      "Martin Abadi",
      "Paul Barham",
      "Jianmin Chen",
      "Zhifeng Chen",
      "Andy Davis",
      "Jeffrey Dean",
      "Matthieu Devin",
      "Sanjay Ghemawat"
    ],
    "year": 2016,
    "citationCount": 30000,
    "field": "Computer Systems",
    "abstract": "We describe TensorFlow, a dataflow graph-based system for large-scale machine learning that runs across heterogeneous hardware with flexible deployment.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-sys-009",
    "title": "PyTorch: An Imperative Style, High-Performance Deep Learning Library",
    "authors": [
      "Adam Paszke",
      "Sam Gross",
      "Francisco Massa",
      "Adam Lerer",
      "James Bradbury",
      "Gregory Chanan",
      "Trevor Killeen",
      "Zeming Lin"
    ],
    "year": 2019,
    "citationCount": 25000,
    "field": "Computer Systems",
    "abstract": "We present PyTorch, a deep learning framework that uses a tape-based autograd system with imperative programming and dynamic computational graphs.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-sys-010",
    "title": "JAX: Composable Transformations of Python+NumPy Programs",
    "authors": [
      "James Bradbury",
      "Roy Frostig",
      "Peter Hawkins",
      "Matthew James Johnson",
      "Chris Leary",
      "Dougal Maclaurin",
      "George Necula",
      "Adam Paszke"
    ],
    "year": 2018,
    "citationCount": 5000,
    "field": "Computer Systems",
    "abstract": "We introduce JAX, a library for high-performance numerical computing with composable function transformations including automatic differentiation and JIT compilation.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-sys-011",
    "title": "Omega: Flexible, Scalable Schedulers for Large Compute Clusters",
    "authors": [
      "Malte Schwarzkopf",
      "Andy Konwinski",
      "Michael Abd-El-Malek",
      "John Wilkes"
    ],
    "year": 2013,
    "citationCount": 2000,
    "field": "Computer Systems",
    "abstract": "We present Omega, a flexible scheduler architecture for large-scale clusters based on shared state and optimistic concurrency.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-sys-012",
    "title": "Large-scale Cluster Management at Google with Borg",
    "authors": [
      "Abhishek Verma",
      "Luis Pedrosa",
      "Madhukar R. Korupolu",
      "David Oppenheimer",
      "Eric Tune",
      "John Wilkes"
    ],
    "year": 2015,
    "citationCount": 5000,
    "field": "Computer Systems",
    "abstract": "We describe Borg, a cluster management system that runs tens of thousands of jobs across many clusters with high resource utilization.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-sys-013",
    "title": "ZooKeeper: Wait-free Coordination for Internet-scale Systems",
    "authors": [
      "Patrick Hunt",
      "Mahadev Konar",
      "Flavio P. Junqueira",
      "Benjamin Reed"
    ],
    "year": 2010,
    "citationCount": 5000,
    "field": "Computer Systems",
    "abstract": "We present ZooKeeper, a highly reliable distributed coordination service for internet-scale systems with wait-free data access.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-sys-014",
    "title": "Thrift: Scalable Cross-Language Services Implementation",
    "authors": [
      "Mark Slee",
      "Aditya Agarwal",
      "Marc Kwiatkowski"
    ],
    "year": 2007,
    "citationCount": 2000,
    "field": "Computer Systems",
    "abstract": "We describe Thrift, a software framework for scalable cross-language service development combining a code generation engine with a high-performance RPC stack.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-sys-015",
    "title": "Scaling Distributed Machine Learning with the Parameter Server",
    "authors": [
      "Mu Li",
      "David G. Andersen",
      "Jun Woo Park",
      "Alexander J. Smola",
      "Amr Ahmed",
      "Vanja Josifovski",
      "James Long",
      "Eugene J. Shekita"
    ],
    "year": 2014,
    "citationCount": 5000,
    "field": "Computer Systems",
    "abstract": "We present the parameter server framework for distributed machine learning that separates communication from computation for scaling to large clusters.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-opt-001",
    "title": "Adam: A Method for Stochastic Optimization",
    "authors": [
      "Diederik P. Kingma",
      "Jimmy Ba"
    ],
    "year": 2015,
    "citationCount": 100000,
    "field": "Machine Learning",
    "abstract": "We introduce Adam, a stochastic optimization method that computes adaptive learning rates using first and second moments of gradients with bias correction.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-opt-002",
    "title": "Batch Normalization: Accelerating Deep Network Training by Reducing Internal Covariate Shift",
    "authors": [
      "Sergey Ioffe",
      "Christian Szegedy"
    ],
    "year": 2015,
    "citationCount": 60000,
    "field": "Machine Learning",
    "abstract": "We propose Batch Normalization, a method that normalizes layer inputs across each mini-batch to reduce internal covariate shift and accelerate neural network training.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-opt-003",
    "title": "Dropout: A Simple Way to Prevent Neural Networks from Overfitting",
    "authors": [
      "Nitish Srivastava",
      "Geoffrey Hinton",
      "Alex Krizhevsky",
      "Ilya Sutskever",
      "Ruslan Salakhutdinov"
    ],
    "year": 2014,
    "citationCount": 50000,
    "field": "Machine Learning",
    "abstract": "We introduce Dropout, a regularization technique that prevents overfitting by randomly dropping units from the neural network during training.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-opt-004",
    "title": "Understanding the Difficulty of Training Deep Feedforward Neural Networks",
    "authors": [
      "Xavier Glorot",
      "Yoshua Bengio"
    ],
    "year": 2010,
    "citationCount": 25000,
    "field": "Machine Learning",
    "abstract": "We analyze activation functions and initialization schemes for deep networks, proposing normalized initialization that preserves variance across layers.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-opt-005",
    "title": "Layer Normalization",
    "authors": [
      "Jimmy Lei Ba",
      "Jamie Ryan Kiros",
      "Geoffrey E. Hinton"
    ],
    "year": 2016,
    "citationCount": 15000,
    "field": "Machine Learning",
    "abstract": "We propose Layer Normalization, which normalizes activations across features for each training sample, enabling stable training of recurrent networks.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-opt-006",
    "title": "On the Difficulty of Training Recurrent Neural Networks",
    "authors": [
      "Razvan Pascanu",
      "Tomas Mikolov",
      "Yoshua Bengio"
    ],
    "year": 2013,
    "citationCount": 10000,
    "field": "Machine Learning",
    "abstract": "We analyze the exploding and vanishing gradient problem in RNNs and propose gradient clipping as an effective solution for stable training.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-opt-007",
    "title": "Parameter-Efficient Transfer Learning for NLP",
    "authors": [
      "Neil Houlsby",
      "Andrei Giurgiu",
      "Stanislaw Jastrzebski",
      "Bruna Morrone",
      "Quentin de Laroussilhe",
      "Andrea Gesmundo",
      "Mona Attariyan",
      "Sylvain Gelly"
    ],
    "year": 2019,
    "citationCount": 5000,
    "field": "Machine Learning",
    "abstract": "We introduce adapter modules that introduce a small number of trainable parameters per task, enabling compact and efficient multi-task transfer learning.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-opt-008",
    "title": "Decoupled Weight Decay Regularization",
    "authors": [
      "Ilya Loshchilov",
      "Frank Hutter"
    ],
    "year": 2019,
    "citationCount": 15000,
    "field": "Machine Learning",
    "abstract": "We propose AdamW, which decouples weight decay regularization from the adaptive gradient updates in Adam, significantly improving generalization.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-opt-009",
    "title": "Training Deep Nets with Sublinear Memory Cost",
    "authors": [
      "Tianqi Chen",
      "Bing Xu",
      "Chiyuan Zhang",
      "Carlos Guestrin"
    ],
    "year": 2016,
    "citationCount": 3000,
    "field": "Machine Learning",
    "abstract": "We propose gradient checkpointing to trade computation for memory by selectively recomputing intermediate activations during backpropagation.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-opt-010",
    "title": "Mixup: Beyond Empirical Risk Minimization",
    "authors": [
      "Hongyi Zhang",
      "Moustapha Cisse",
      "Yann N. Dauphin",
      "David Lopez-Paz"
    ],
    "year": 2018,
    "citationCount": 8000,
    "field": "Machine Learning",
    "abstract": "We introduce mixup, a data augmentation method that trains neural networks on convex combinations of pairs of examples and their labels.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-opt-011",
    "title": "Sharpness-Aware Minimization for Efficiently Improving Generalization",
    "authors": [
      "Pierre Foret",
      "Ariel Kleiner",
      "Hossein Mobahi",
      "Behnam Neyshabur"
    ],
    "year": 2021,
    "citationCount": 3000,
    "field": "Machine Learning",
    "abstract": "We propose SAM, a training procedure that seeks flatter minima by simultaneously minimizing loss and sharpness, leading to better generalization.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-opt-012",
    "title": "Lookahead Optimizer: k Steps Forward, 1 Step Back",
    "authors": [
      "Michael Zhang",
      "James Lucas",
      "Jimmy Ba",
      "Geoffrey E. Hinton"
    ],
    "year": 2019,
    "citationCount": 2000,
    "field": "Machine Learning",
    "abstract": "We introduce Lookahead, an optimizer that maintains two sets of weights and interpolates between a fast and slow weight trajectory for more stable training.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-opt-013",
    "title": "On the Variance of the Adaptive Learning Rate and Beyond",
    "authors": [
      "Liyuan Liu",
      "Haoming Jiang",
      "Pengcheng He",
      "Weizhu Chen",
      "Xiaodong Liu",
      "Jianfeng Gao",
      "Jiawei Han"
    ],
    "year": 2019,
    "citationCount": 2000,
    "field": "Machine Learning",
    "abstract": "We propose RAdam, which rectifies the variance of the adaptive learning rate in Adam to improve training stability and generalization.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-opt-014",
    "title": "CutMix: Regularization Strategy to Train Strong Classifiers with Localizable Features",
    "authors": [
      "Sangdoo Yun",
      "Dongyoon Han",
      "Seong Joon Oh",
      "Sanghyuk Chun",
      "Junsuk Choe",
      "Youngjoon Yoo"
    ],
    "year": 2019,
    "citationCount": 4000,
    "field": "Machine Learning",
    "abstract": "We propose CutMix, a regularization strategy that generates training samples by combining patches from two images while mixing their labels regionally.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-opt-015",
    "title": "Averaging Weights Leads to Wider Optima and Better Generalization",
    "authors": [
      "Pavel Izmailov",
      "Dmitrii Podoprikhin",
      "Timur Garipov",
      "Dmitry Vetrov",
      "Andrew Gordon Wilson"
    ],
    "year": 2018,
    "citationCount": 3000,
    "field": "Machine Learning",
    "abstract": "We propose Stochastic Weight Averaging, a method that averages multiple points along the trajectory of SGD to find wider optima with better generalization.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-sci-001",
    "title": "Biological Structure and Function Emerge from Scaling Unsupervised Learning to 250 Million Protein Sequences",
    "authors": [
      "Alexander Rives",
      "Joshua Meier",
      "Tom Sercu",
      "Siddharth Goyal",
      "Zeming Lin",
      "Jason Liu",
      "Demi Guo",
      "Myle Ott"
    ],
    "year": 2021,
    "citationCount": 4000,
    "field": "Biology",
    "abstract": "We train ESM-1b, a 650M parameter transformer on 250M protein sequences that learns biological properties including structure and function from evolutionary patterns.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-sci-002",
    "title": "Broadly Applicable and Accurate Protein Design by Integrating Structure Prediction Networks and Diffusion Generative Models",
    "authors": [
      "Joseph L. Watson",
      "David Juergens",
      "Nathaniel R. Bennett",
      "Brian L. Trippe",
      "Jason Yim",
      "Helen E. Eisenach",
      "Woody Ahern",
      "Andrew J. Borst"
    ],
    "year": 2023,
    "citationCount": 1000,
    "field": "Biology",
    "abstract": "We introduce RFdiffusion, a diffusion model fine-tuned on protein structure prediction networks for generative protein backbone design.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-sci-003",
    "title": "MolGAN: An Implicit Generative Model for Small Molecular Graphs",
    "authors": [
      "Nicola De Cao",
      "Thomas Kipf"
    ],
    "year": 2018,
    "citationCount": 1500,
    "field": "Chemistry",
    "abstract": "We propose MolGAN, an implicit generative model for small molecular graphs that combines GANs with RL-based reward objectives for molecule generation.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-sci-004",
    "title": "SchNet: A Continuous-filter Convolutional Neural Network for Modeling Quantum Interactions",
    "authors": [
      "Kristof Schutt",
      "Pieter-Jan Kindermans",
      "Huziel Enoe Sauceda",
      "Stefan Chmiela",
      "Alexandre Tkatchenko",
      "Klaus-Robert Muller"
    ],
    "year": 2017,
    "citationCount": 4000,
    "field": "Chemistry",
    "abstract": "We present SchNet, a deep learning architecture for modeling atomistic systems using continuous filter convolutions that respect quantum mechanical symmetries.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-sci-005",
    "title": "Neural Ordinary Differential Equations",
    "authors": [
      "Ricky T. Q. Chen",
      "Yulia Rubanova",
      "Jesse Bettencourt",
      "David Duvenaud"
    ],
    "year": 2018,
    "citationCount": 10000,
    "field": "Machine Learning",
    "abstract": "We introduce a new family of deep neural network models that parameterize the derivative of hidden states using neural networks, enabling continuous-depth models.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-sci-006",
    "title": "Physics-informed Neural Networks: A Deep Learning Framework for Solving Forward and Inverse Problems Involving Nonlinear Partial Differential Equations",
    "authors": [
      "Maziar Raissi",
      "Paris Perdikaris",
      "George E. Karniadakis"
    ],
    "year": 2019,
    "citationCount": 12000,
    "field": "Machine Learning",
    "abstract": "We propose PINNs that encode physical laws as neural network regularizers for solving supervised learning tasks that respect governing PDEs.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-sci-007",
    "title": "Graph Networks as a Universal Machine Learning Framework for Molecules and Crystals",
    "authors": [
      "Chi Chen",
      "Weike Ye",
      "Yunxing Zuo",
      "Chen Zheng",
      "Shyue Ping Ong"
    ],
    "year": 2019,
    "citationCount": 2000,
    "field": "Materials Science",
    "abstract": "We develop MEGNet, a universal graph network framework for predicting molecular and crystal properties with multi-task learning capabilities.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-sci-008",
    "title": "DiffDock: Diffusion Steps, Twists, and Turns for Molecular Docking",
    "authors": [
      "Gabriele Corso",
      "Hannes Stark",
      "Bowen Jing",
      "Regina Barzilay",
      "Tommi Jaakkola"
    ],
    "year": 2022,
    "citationCount": 1000,
    "field": "Biology",
    "abstract": "We propose DiffDock, a diffusion generative model for molecular docking that samples from the distribution of ligand binding poses conditioned on protein structure.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-sci-009",
    "title": "Robust Deep Learning-based Protein Sequence Design using ProteinMPNN",
    "authors": [
      "Justas Dauparas",
      "Ivan Anishchenko",
      "Nathaniel Bennett",
      "Hua Bai",
      "Robert J. Ragotte",
      "Lukas F. Milles",
      "Basile I. M. Wicky",
      "Alexis Courbet"
    ],
    "year": 2022,
    "citationCount": 2000,
    "field": "Biology",
    "abstract": "We introduce ProteinMPNN, a message-passing neural network for protein sequence design that achieves robust inverse folding with high native sequence recovery.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-sci-010",
    "title": "Effective Gene Expression Prediction from Sequence by Integrating Long-range Interactions",
    "authors": [
      "Ziga Avsec",
      "Vikram Agarwal",
      "Daniel Visentin",
      "Joseph R. Ledsam",
      "Agnieszka Grabska-Barwinska",
      "Kyle R. Taylor",
      "Yannis Assael",
      "John Jumper"
    ],
    "year": 2021,
    "citationCount": 2000,
    "field": "Biology",
    "abstract": "We propose Enformer, a transformer-based model that predicts gene expression from DNA sequence by leveraging 200kb of genomic context.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-sci-011",
    "title": "DNABERT: Pre-trained Bidirectional Encoder Representations from Transformers for Genome-scale Understanding",
    "authors": [
      "Yanrong Ji",
      "Zhihan Zhou",
      "Han Liu",
      "Ramana V. Davuluri"
    ],
    "year": 2021,
    "citationCount": 2000,
    "field": "Biology",
    "abstract": "We introduce DNABERT, a pre-trained transformer model for genome-scale DNA sequence analysis that captures regulatory and functional genomic patterns.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-sci-012",
    "title": "Automatic Chemical Design Using a Data-Driven Continuous Representation of Molecules",
    "authors": [
      "Rafael Gomez-Bombarelli",
      "Jennifer N. Wei",
      "David Duvenaud",
      "Jose Miguel Hernandez-Lobato",
      "Benjamin Sanchez-Lengeling",
      "Dennis Sheberla",
      "Jorge Aguilera-Iparraguirre",
      "Timothy D. Hirzel"
    ],
    "year": 2018,
    "citationCount": 3000,
    "field": "Chemistry",
    "abstract": "We develop a variational autoencoder for molecular design that generates novel molecules with desired properties through continuous latent space optimization.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-robot-001",
    "title": "RT-1: Robotics Transformer for Real-World Control at Scale",
    "authors": [
      "Anthony Brohan",
      "Noah Brown",
      "Justice Carbajal",
      "Yevgen Chebotar",
      "Joseph Dabis",
      "Chelsea Finn",
      "Keerthana Gopalakrishnan",
      "Karol Hausman"
    ],
    "year": 2022,
    "citationCount": 1000,
    "field": "Robotics",
    "abstract": "We present RT-1, a large transformer model trained on 130k robot episodes that maps image history and language instructions to tokenized action commands.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-robot-002",
    "title": "RT-2: Vision-Language-Action Models Transfer Web Knowledge to Robotic Control",
    "authors": [
      "Anthony Brohan",
      "Noah Brown",
      "Justice Carbajal",
      "Yevgen Chebotar",
      "Xi Chen",
      "Krzysztof Choromanski",
      "Tianli Ding",
      "Danny Driess"
    ],
    "year": 2023,
    "citationCount": 800,
    "field": "Robotics",
    "abstract": "We propose RT-2, a vision-language-action model that transfers knowledge from web-scale data to robotic control through co-fine-tuning on Internet data and robot data.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-robot-003",
    "title": "PaLM-E: An Embodied Multimodal Language Model",
    "authors": [
      "Danny Driess",
      "Fei Xia",
      "Mehdi S. M. Sajjadi",
      "Corey Lynch",
      "Aakanksha Chowdhery",
      "Brian Ichter",
      "Ayzaan Wahid",
      "Jonathan Tompson"
    ],
    "year": 2023,
    "citationCount": 1000,
    "field": "Robotics",
    "abstract": "We introduce PaLM-E, an embodied language model that integrates real-world sensor data with LLMs for grounded robotic reasoning and task planning.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-robot-004",
    "title": "Do As I Can, Not As I Say: Grounding Language in Robotic Affordances",
    "authors": [
      "Michael Ahn",
      "Anthony Brohan",
      "Noah Brown",
      "Yevgen Chebotar",
      "Omar Cortes",
      "Byron David",
      "Chelsea Finn",
      "Chuyuan Fu"
    ],
    "year": 2022,
    "citationCount": 1500,
    "field": "Robotics",
    "abstract": "We present SayCan, a method that combines language models with learned robotic affordances to ground LLMs in feasible robot actions.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-robot-005",
    "title": "Learning Fine-Grained Bimanual Manipulation with Low-Cost Hardware",
    "authors": [
      "Tony Z. Zhao",
      "Vikash Kumar",
      "Sergey Levine",
      "Chelsea Finn"
    ],
    "year": 2023,
    "citationCount": 500,
    "field": "Robotics",
    "abstract": "We introduce Action Chunking Transformers for learning precise bimanual manipulation policies from human demonstrations using low-cost hardware.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-robot-006",
    "title": "Diffusion Policy: Visuomotor Policy Learning via Action Diffusion",
    "authors": [
      "Cheng Chi",
      "Siyuan Feng",
      "Yilun Du",
      "Zhenjia Xu",
      "Eric Cousineau",
      "Benjamin Burchfiel",
      "Shuran Song"
    ],
    "year": 2023,
    "citationCount": 500,
    "field": "Robotics",
    "abstract": "We formulate robot policy learning as a conditional denoising diffusion process, generating visuomotor action sequences with multimodal action distributions.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-robot-007",
    "title": "R3M: A Universal Visual Representation for Robot Manipulation",
    "authors": [
      "Suraj Nair",
      "Aravind Rajeswaran",
      "Vikash Kumar",
      "Chelsea Finn",
      "Abhinav Gupta"
    ],
    "year": 2022,
    "citationCount": 500,
    "field": "Robotics",
    "abstract": "We learn R3M, a visual representation from human video data using time-contrastive learning and video-language alignment for robot manipulation.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-robot-008",
    "title": "DROID: A Large-Scale In-The-Wild Robot Manipulation Dataset",
    "authors": [
      "Alexander Khazatsky",
      "Karl Pertsch",
      "Suraj Nair",
      "Ashwin Balakrishna",
      "Sudeep Dasari",
      "Siddharth Karamcheti",
      "Sheryl Bergh",
      "Duy Do"
    ],
    "year": 2023,
    "citationCount": 300,
    "field": "Robotics",
    "abstract": "We present DROID, a large-scale dataset of 76k demonstration trajectories across diverse environments for training generalist robot manipulation policies.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-robot-009",
    "title": "TossingBot: Learning to Throw Arbitrary Objects with Residual Physics",
    "authors": [
      "Andy Zeng",
      "Shuran Song",
      "Johnny Lee",
      "Alberto Rodriguez",
      "Thomas Funkhouser"
    ],
    "year": 2019,
    "citationCount": 500,
    "field": "Robotics",
    "abstract": "We present a robotic system that learns to throw arbitrary objects into target bins using residual physics and self-supervised real-world training.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-robot-010",
    "title": "RoboNet: Large-Scale Multi-Robot Learning",
    "authors": [
      "Sudeep Dasari",
      "Frederik Ebert",
      "Stephen Tian",
      "Suraj Nair",
      "Bernadette Bucher",
      "Karl Schmeckpeper",
      "Siddharth Singh",
      "Sergey Levine"
    ],
    "year": 2019,
    "citationCount": 500,
    "field": "Robotics",
    "abstract": "We introduce RoboNet, a large-scale dataset of 15 million video frames from multiple robot platforms for learning generalizable robotic manipulation skills.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-audio-001",
    "title": "WaveNet: A Generative Model for Raw Audio",
    "authors": [
      "Aaron van den Oord",
      "Sander Dieleman",
      "Heiga Zen",
      "Karen Simonyan",
      "Oriol Vinyals",
      "Alex Graves",
      "Nal Kalchbrenner",
      "Andrew Senior"
    ],
    "year": 2016,
    "citationCount": 15000,
    "field": "Audio",
    "abstract": "We introduce WaveNet, a deep generative model for raw audio waveforms based on dilated causal convolutions that produces realistic speech and music.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-audio-002",
    "title": "Tacotron: Towards End-to-End Speech Synthesis",
    "authors": [
      "Yuxuan Wang",
      "RJ Skerry-Ryan",
      "Daisy Stanton",
      "Yonghui Wu",
      "Ron J. Weiss",
      "Navdeep Jaitly",
      "Zongheng Yang",
      "Ying Xiao"
    ],
    "year": 2017,
    "citationCount": 6000,
    "field": "Audio",
    "abstract": "We present Tacotron, an end-to-end text-to-speech model that generates spectrograms directly from character sequences and synthesizes natural speech.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-audio-003",
    "title": "WaveGlow: A Flow-based Generative Network for Speech Synthesis",
    "authors": [
      "Ryan Prenger",
      "Rafael Valle",
      "Bryan Catanzaro"
    ],
    "year": 2019,
    "citationCount": 2000,
    "field": "Audio",
    "abstract": "We propose WaveGlow, a flow-based generative network that combines insights from Glow and WaveNet for fast and high-quality speech synthesis.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-audio-004",
    "title": "HiFi-GAN: Generative Adversarial Networks for Efficient and High Fidelity Speech Synthesis",
    "authors": [
      "Jungil Kong",
      "Jaehyeon Kim",
      "Jaekyoung Bae"
    ],
    "year": 2020,
    "citationCount": 2000,
    "field": "Audio",
    "abstract": "We introduce HiFi-GAN, a GAN-based vocoder that achieves high-fidelity speech synthesis with multi-scale discriminators and periodic activation functions.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-audio-005",
    "title": "Robust Speech Recognition via Large-Scale Weak Supervision",
    "authors": [
      "Alec Radford",
      "Jong Wook Kim",
      "Tao Xu",
      "Greg Brockman",
      "Christine McLeavey",
      "Ilya Sutskever"
    ],
    "year": 2022,
    "citationCount": 5000,
    "field": "Audio",
    "abstract": "We introduce Whisper, a multilingual speech recognition system trained on 680k hours of weakly supervised data that generalizes across diverse conditions.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-audio-006",
    "title": "Jukebox: A Generative Model for Music",
    "authors": [
      "Prafulla Dhariwal",
      "Heewoo Jun",
      "Christine Payne",
      "Jong Wook Kim",
      "Alec Radford",
      "Ilya Sutskever"
    ],
    "year": 2020,
    "citationCount": 3000,
    "field": "Audio",
    "abstract": "We present Jukebox, a neural network that generates music including raw audio with singing in various genres using multi-scale VQ-VAE and autoregressive modeling.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-audio-007",
    "title": "MusicLM: Generating Music From Text",
    "authors": [
      "Andrea Agostinelli",
      "Timo I. Denk",
      "Zalan Borsos",
      "Jesse Engel",
      "Mauro Verzetti",
      "Antoine Caillon",
      "Qingqing Huang",
      "Aren Jansen"
    ],
    "year": 2023,
    "citationCount": 1000,
    "field": "Audio",
    "abstract": "We introduce MusicLM, a hierarchical music generation model that produces high-fidelity music from text descriptions at 24kHz sampling rate.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-audio-008",
    "title": "AST: Audio Spectrogram Transformer",
    "authors": [
      "Yuan Gong",
      "Yu-An Chung",
      "James Glass"
    ],
    "year": 2021,
    "citationCount": 2000,
    "field": "Audio",
    "abstract": "We introduce the Audio Spectrogram Transformer, the first convolution-free audio classification model that achieves state-of-the-art results on multiple benchmarks.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-audio-009",
    "title": "Wav2Vec 2.0: A Framework for Self-Supervised Learning of Speech Representations",
    "authors": [
      "Alexei Baevski",
      "Yuhao Zhou",
      "Abdelrahman Mohamed",
      "Michael Auli"
    ],
    "year": 2020,
    "citationCount": 6000,
    "field": "Audio",
    "abstract": "We propose wav2vec 2.0, a self-supervised speech representation learning framework that masks latent speech features and solves a contrastive task.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-audio-010",
    "title": "Neural Codec Language Models are Zero-Shot Text to Speech Synthesizers",
    "authors": [
      "Chengyi Wang",
      "Sanyuan Chen",
      "Yu Wu",
      "Ziqiang Zhang",
      "Long Zhou",
      "Shujie Liu",
      "Zhuo Chen",
      "Yanqing Liu"
    ],
    "year": 2023,
    "citationCount": 1000,
    "field": "Audio",
    "abstract": "We introduce VALL-E, a neural codec language model for text-to-speech that uses discrete audio codec codes and treats TTS as conditional language modeling.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-mm-001",
    "title": "Flamingo: a Visual Language Model for Few-Shot Learning",
    "authors": [
      "Jean-Baptiste Alayrac",
      "Jeff Donahue",
      "Pauline Luc",
      "Antoine Miech",
      "Iain Barr",
      "Yana Hasson",
      "Karel Lenc",
      "Arthur Mensch"
    ],
    "year": 2022,
    "citationCount": 3000,
    "field": "Multimodal",
    "abstract": "We introduce Flamingo, a family of vision-language models that process interleaved visual and text data and excel at few-shot learning across tasks.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-mm-002",
    "title": "BLIP: Bootstrapping Language-Image Pre-training for Unified Vision-Language Understanding and Generation",
    "authors": [
      "Junnan Li",
      "Dongxu Li",
      "Caiming Xiong",
      "Steven Hoi"
    ],
    "year": 2022,
    "citationCount": 4000,
    "field": "Multimodal",
    "abstract": "We propose BLIP, a unified vision-language framework that bootstraps caption generation from noisy web data for both understanding and generation tasks.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-mm-003",
    "title": "BLIP-2: Bootstrapping Language-Image Pre-training with Frozen Image Encoders and Large Language Models",
    "authors": [
      "Junnan Li",
      "Dongxu Li",
      "Silvio Savarese",
      "Steven Hoi"
    ],
    "year": 2023,
    "citationCount": 2000,
    "field": "Multimodal",
    "abstract": "We introduce BLIP-2, a method that leverages frozen pretrained image encoders and LLMs with a lightweight Querying Transformer bridge for efficient vision-language learning.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-mm-004",
    "title": "Visual Instruction Tuning",
    "authors": [
      "Haotian Liu",
      "Chunyuan Li",
      "Qingyang Wu",
      "Yong Jae Lee"
    ],
    "year": 2023,
    "citationCount": 3000,
    "field": "Multimodal",
    "abstract": "We introduce LLaVA, a large language and vision assistant that connects a vision encoder with an LLM using simple linear projection and visual instruction tuning.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-mm-005",
    "title": "InstructBLIP: Towards General-purpose Vision-Language Models with Instruction Tuning",
    "authors": [
      "Wenliang Dai",
      "Junnan Li",
      "Dongxu Li",
      "Anthony Meng Huat Tiong",
      "Junqi Zhao",
      "Weisheng Wang",
      "Boyang Li",
      "Pascale Fung"
    ],
    "year": 2023,
    "citationCount": 2000,
    "field": "Multimodal",
    "abstract": "We propose InstructBLIP, a vision-language model fine-tuned on 26 instruction datasets using a query-transformer that learns task-conditional visual features.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-mm-006",
    "title": "ImageBind: One Embedding Space To Bind Them All",
    "authors": [
      "Rohit Girdhar",
      "Alaaeldin El-Nouby",
      "Zhuang Liu",
      "Mannat Singh",
      "Kalyan Vasudev Alwala",
      "Armand Joulin",
      "Ishan Misra"
    ],
    "year": 2023,
    "citationCount": 1500,
    "field": "Multimodal",
    "abstract": "We introduce ImageBind, an embedding approach that binds data from six modalities without requiring paired data across all modalities.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-mm-007",
    "title": "A Generalist Agent",
    "authors": [
      "Scott Reed",
      "Konrad Zolna",
      "Emilio Parisotto",
      "Sergio Gomez Colmenarejo",
      "Alexander Novikov",
      "Gabriel Barth-Maron",
      "Mai Gimenez",
      "Yury Sulsky"
    ],
    "year": 2022,
    "citationCount": 2000,
    "field": "Multimodal",
    "abstract": "We present Gato, a generalist agent trained on 604 diverse tasks across Atari, control, text, and vision domains using a single transformer with shared parameters.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-mm-008",
    "title": "Perceiver IO: A General Architecture for Structured Inputs and Outputs",
    "authors": [
      "Andrew Jaegle",
      "Sebastian Borgeaud",
      "Jean-Baptiste Alayrac",
      "Carl Doersch",
      "Catalin Ionescu",
      "David Ding",
      "Petko Georgiev",
      "Will Kay"
    ],
    "year": 2022,
    "citationCount": 1500,
    "field": "Multimodal",
    "abstract": "We introduce Perceiver IO, a general architecture for diverse input and output domains that uses a small set of latent units with cross-attention.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-mm-009",
    "title": "Scaling Up Visual and Vision-Language Representation Learning With Noisy Text Supervision",
    "authors": [
      "Chao Jia",
      "Yinfei Yang",
      "Ye Xia",
      "Yi-Ting Chen",
      "Zarana Parekh",
      "Hieu Pham",
      "Quoc V. Le",
      "Yunhsuan Sung"
    ],
    "year": 2021,
    "citationCount": 4000,
    "field": "Multimodal",
    "abstract": "We present ALIGN, a method that trains vision-language models on 1.8 billion noisy image-text pairs using contrastive learning at scale.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-mm-010",
    "title": "CoCa: Contrastive Captioners are Image-Text Foundation Models",
    "authors": [
      "Jiahui Yu",
      "Zirui Wang",
      "Vijay Vasudevan",
      "Legg Yeung",
      "Mojtaba Seyedhosseini",
      "Yongxi Wu"
    ],
    "year": 2022,
    "citationCount": 1500,
    "field": "Multimodal",
    "abstract": "We propose CoCa, a unified vision-language model that combines contrastive and captioning losses in a single encoder-decoder architecture.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-mm-011",
    "title": "ViLT: Vision-and-Language Transformer Without Convolution or Region Supervision",
    "authors": [
      "Wonjae Kim",
      "Bokyung Son",
      "Ildoo Kim"
    ],
    "year": 2021,
    "citationCount": 2000,
    "field": "Multimodal",
    "abstract": "We propose ViLT, a minimal vision-language model that processes image patches through a transformer without explicit region supervision or convolutional backbones.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-mm-012",
    "title": "OFA: Unifying Architectures, Tasks, and Modalities Through a Simple Sequence-to-Sequence Learning Framework",
    "authors": [
      "Peng Wang",
      "An Yang",
      "Rui Men",
      "Junyang Lin",
      "Shuai Bai",
      "Zhikang Li",
      "Jianxin Ma",
      "Chang Zhou"
    ],
    "year": 2022,
    "citationCount": 1500,
    "field": "Multimodal",
    "abstract": "We present OFA, a unified sequence-to-sequence framework for multimodal tasks including image generation, captioning, VQA, and text understanding.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-mm-013",
    "title": "VideoMAE: Masked Autoencoders are Data-Efficient Learners for Self-Supervised Video Pre-Training",
    "authors": [
      "Zhan Tong",
      "Yibing Song",
      "Jue Wang",
      "Limin Wang"
    ],
    "year": 2022,
    "citationCount": 2000,
    "field": "Multimodal",
    "abstract": "We extend masked autoencoders to video with an extremely high masking ratio, achieving strong performance on video understanding tasks.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-mm-014",
    "title": "InternVideo: General Video Foundation Models",
    "authors": [
      "Yi Wang",
      "Kunchang Li",
      "Yizhuo Li",
      "Yinan He",
      "Bingkun Huang",
      "Zhiyu Zhao",
      "Hongjie Zhang",
      "Jilan Xu"
    ],
    "year": 2022,
    "citationCount": 1000,
    "field": "Multimodal",
    "abstract": "We present InternVideo, a video foundation model that combines masked video modeling and cross-modal contrastive learning on diverse video data.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-mm-015",
    "title": "VATT: Transformers for Multimodal Self-Supervised Learning from Raw Video, Audio and Text",
    "authors": [
      "Hassan Akbari",
      "Liangzhe Yuan",
      "Rui Qian",
      "Wei-Hong Chuang",
      "Shih-Fu Chang",
      "Yin Cui",
      "Boqing Gong"
    ],
    "year": 2021,
    "citationCount": 1500,
    "field": "Multimodal",
    "abstract": "We introduce VATT, a transformer-based multimodal model that learns from raw video, audio, and text using a contrastive loss in a shared embedding space.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-mm-016",
    "title": "MERLOT Reserve: Multimodal Neural Script Knowledge",
    "authors": [
      "Rowan Zellers",
      "Jiasen Lu",
      "Ximing Lu",
      "Youngjae Yu",
      "Yanchao Zhao",
      "Mohammadreza Salehi",
      "Jack Hessel",
      "Yejin Choi"
    ],
    "year": 2022,
    "citationCount": 500,
    "field": "Multimodal",
    "abstract": "We introduce MERLOT Reserve, a model that learns joint video-language representations by solving a time-ordered narrative understanding task.",
    "relevanceScore": 1.0,
    "doi": null
  },
  {
    "id": "fb-mm-017",
    "title": "NUWA: Visual Synthesis Pre-training for Neural Visual Creation",
    "authors": [
      "Chenfei Wu",
      "Jian Liang",
      "Lei Ji",
      "Fan Yang",
      "Yuejian Fang",
      "Daxin Jiang",
      "Natalie Duan"
    ],
    "year": 2022,
    "citationCount": 800,
    "field": "Multimodal",
    "abstract": "We present NUWA, a unified multimodal pre-trained model for text-to-image and text-to-video generation using a 3D transformer architecture.",
    "relevanceScore": 1.0,
    "doi": null
  }
]

export const syntheticEdges: SyntheticEdge[] = [
  {
    "source": "fb-nlp-001",
    "target": "fb-ml1",
    "label": "builds_on"
  },
  {
    "source": "fb-nlp-002",
    "target": "fb-nlp-001",
    "label": "builds_on"
  },
  {
    "source": "fb-nlp-003",
    "target": "fb-ml1",
    "label": "builds_on"
  },
  {
    "source": "fb-nlp-004",
    "target": "fb-ml1",
    "label": "builds_on"
  },
  {
    "source": "fb-nlp-005",
    "target": "fb-ml2",
    "label": "builds_on"
  },
  {
    "source": "fb-nlp-006",
    "target": "fb-ml2",
    "label": "builds_on"
  },
  {
    "source": "fb-nlp-007",
    "target": "fb-ml2",
    "label": "builds_on"
  },
  {
    "source": "fb-nlp-008",
    "target": "fb-ml2",
    "label": "builds_on"
  },
  {
    "source": "fb-nlp-009",
    "target": "fb-ml1",
    "label": "builds_on"
  },
  {
    "source": "fb-nlp-010",
    "target": "fb-ml1",
    "label": "builds_on"
  },
  {
    "source": "fb-nlp-011",
    "target": "fb-nlp-010",
    "label": "builds_on"
  },
  {
    "source": "fb-nlp-012",
    "target": "fb-ml1",
    "label": "builds_on"
  },
  {
    "source": "fb-nlp-013",
    "target": "fb-ml1",
    "label": "builds_on"
  },
  {
    "source": "fb-nlp-014",
    "target": "fb-ml2",
    "label": "builds_on"
  },
  {
    "source": "fb-nlp-015",
    "target": "fb-ml2",
    "label": "builds_on"
  },
  {
    "source": "fb-nlp-016",
    "target": "fb-ml2",
    "label": "builds_on"
  },
  {
    "source": "fb-nlp-017",
    "target": "fb-ml1",
    "label": "builds_on"
  },
  {
    "source": "fb-nlp-018",
    "target": "fb-ml1",
    "label": "builds_on"
  },
  {
    "source": "fb-nlp-019",
    "target": "fb-ml1",
    "label": "builds_on"
  },
  {
    "source": "fb-nlp-020",
    "target": "fb-ml1",
    "label": "builds_on"
  },
  {
    "source": "fb-nlp-021",
    "target": "fb-ml5",
    "label": "builds_on"
  },
  {
    "source": "fb-nlp-022",
    "target": "fb-ml5",
    "label": "builds_on"
  },
  {
    "source": "fb-nlp-023",
    "target": "fb-ml5",
    "label": "builds_on"
  },
  {
    "source": "fb-nlp-024",
    "target": "fb-ml5",
    "label": "builds_on"
  },
  {
    "source": "fb-nlp-025",
    "target": "fb-ml2",
    "label": "builds_on"
  },
  {
    "source": "fb-nlp-026",
    "target": "fb-nlp-002",
    "label": "builds_on"
  },
  {
    "source": "fb-nlp-027",
    "target": "fb-nlp-020",
    "label": "builds_on"
  },
  {
    "source": "fb-nlp-028",
    "target": "fb-nlp-020",
    "label": "builds_on"
  },
  {
    "source": "fb-nlp-029",
    "target": "fb-nlp-028",
    "label": "builds_on"
  },
  {
    "source": "fb-nlp-030",
    "target": "fb-ml1",
    "label": "builds_on"
  },
  {
    "source": "fb-nlp-022",
    "target": "fb-rl-001",
    "label": "uses"
  },
  {
    "source": "fb-nlp-023",
    "target": "fb-ml5",
    "label": "builds_on"
  },
  {
    "source": "fb-nlp-008",
    "target": "fb-ml1",
    "label": "builds_on"
  },
  {
    "source": "fb-nlp-002",
    "target": "fb-ml1",
    "label": "builds_on"
  },
  {
    "source": "fb-vision-001",
    "target": "fb-ml3",
    "label": "influenced_by"
  },
  {
    "source": "fb-vision-002",
    "target": "fb-vision-001",
    "label": "builds_on"
  },
  {
    "source": "fb-vision-003",
    "target": "fb-vision-004",
    "label": "builds_on"
  },
  {
    "source": "fb-vision-004",
    "target": "fb-ml3",
    "label": "uses"
  },
  {
    "source": "fb-vision-005",
    "target": "fb-ml1",
    "label": "builds_on"
  },
  {
    "source": "fb-vision-005",
    "target": "fb-vision-004",
    "label": "builds_on"
  },
  {
    "source": "fb-vision-006",
    "target": "fb-ml4",
    "label": "builds_on"
  },
  {
    "source": "fb-vision-007",
    "target": "fb-ml1",
    "label": "builds_on"
  },
  {
    "source": "fb-vision-007",
    "target": "fb-ml3",
    "label": "uses"
  },
  {
    "source": "fb-vision-008",
    "target": "fb-ml1",
    "label": "builds_on"
  },
  {
    "source": "fb-vision-008",
    "target": "fb-vision-023",
    "label": "builds_on"
  },
  {
    "source": "fb-vision-009",
    "target": "fb-ml6",
    "label": "builds_on"
  },
  {
    "source": "fb-vision-009",
    "target": "fb-vision-010",
    "label": "uses"
  },
  {
    "source": "fb-vision-011",
    "target": "fb-ml3",
    "label": "builds_on"
  },
  {
    "source": "fb-vision-012",
    "target": "fb-ml3",
    "label": "builds_on"
  },
  {
    "source": "fb-vision-013",
    "target": "fb-ml3",
    "label": "builds_on"
  },
  {
    "source": "fb-vision-014",
    "target": "fb-vision-001",
    "label": "builds_on"
  },
  {
    "source": "fb-vision-015",
    "target": "fb-ml3",
    "label": "uses"
  },
  {
    "source": "fb-vision-016",
    "target": "fb-ml4",
    "label": "builds_on"
  },
  {
    "source": "fb-vision-017",
    "target": "fb-vision-016",
    "label": "builds_on"
  },
  {
    "source": "fb-vision-018",
    "target": "fb-ml1",
    "label": "builds_on"
  },
  {
    "source": "fb-vision-019",
    "target": "fb-ml7",
    "label": "builds_on"
  },
  {
    "source": "fb-vision-020",
    "target": "fb-ml3",
    "label": "builds_on"
  },
  {
    "source": "fb-vision-020",
    "target": "fb-ml7",
    "label": "builds_on"
  },
  {
    "source": "fb-vision-021",
    "target": "fb-ml7",
    "label": "uses"
  },
  {
    "source": "fb-vision-022",
    "target": "fb-ml7",
    "label": "builds_on"
  },
  {
    "source": "fb-vision-023",
    "target": "fb-ml10",
    "label": "builds_on"
  },
  {
    "source": "fb-vision-024",
    "target": "fb-ml3",
    "label": "uses"
  },
  {
    "source": "fb-vision-025",
    "target": "fb-ml3",
    "label": "uses"
  },
  {
    "source": "fb-vision-002",
    "target": "fb-ml3",
    "label": "influenced_by"
  },
  {
    "source": "fb-vision-003",
    "target": "fb-ml3",
    "label": "uses"
  },
  {
    "source": "fb-vision-014",
    "target": "fb-ml15",
    "label": "influenced_by"
  },
  {
    "source": "fb-ml9",
    "target": "fb-graph-001",
    "label": "builds_on"
  },
  {
    "source": "fb-graph-002",
    "target": "fb-graph-001",
    "label": "builds_on"
  },
  {
    "source": "fb-graph-003",
    "target": "fb-graph-001",
    "label": "builds_on"
  },
  {
    "source": "fb-graph-004",
    "target": "fb-graph-001",
    "label": "builds_on"
  },
  {
    "source": "fb-graph-005",
    "target": "fb-graph-001",
    "label": "builds_on"
  },
  {
    "source": "fb-graph-006",
    "target": "fb-graph-001",
    "label": "uses"
  },
  {
    "source": "fb-graph-007",
    "target": "fb-graph-008",
    "label": "builds_on"
  },
  {
    "source": "fb-graph-009",
    "target": "fb-graph-008",
    "label": "builds_on"
  },
  {
    "source": "fb-graph-010",
    "target": "fb-graph-001",
    "label": "uses"
  },
  {
    "source": "fb-graph-011",
    "target": "fb-graph-002",
    "label": "builds_on"
  },
  {
    "source": "fb-graph-012",
    "target": "fb-graph-001",
    "label": "builds_on"
  },
  {
    "source": "fb-graph-013",
    "target": "fb-graph-001",
    "label": "builds_on"
  },
  {
    "source": "fb-graph-014",
    "target": "fb-graph-001",
    "label": "builds_on"
  },
  {
    "source": "fb-graph-015",
    "target": "fb-graph-003",
    "label": "builds_on"
  },
  {
    "source": "fb-graph-007",
    "target": "fb-graph-008",
    "label": "builds_on"
  },
  {
    "source": "fb-graph-012",
    "target": "fb-ml9",
    "label": "influenced_by"
  },
  {
    "source": "fb-graph-004",
    "target": "fb-sci-004",
    "label": "uses"
  },
  {
    "source": "fb-rl-001",
    "target": "fb-ml11",
    "label": "builds_on"
  },
  {
    "source": "fb-rl-002",
    "target": "fb-ml11",
    "label": "builds_on"
  },
  {
    "source": "fb-rl-003",
    "target": "fb-rl-001",
    "label": "builds_on"
  },
  {
    "source": "fb-rl-004",
    "target": "fb-rl-001",
    "label": "builds_on"
  },
  {
    "source": "fb-rl-005",
    "target": "fb-ml11",
    "label": "builds_on"
  },
  {
    "source": "fb-rl-006",
    "target": "fb-rl-005",
    "label": "builds_on"
  },
  {
    "source": "fb-rl-007",
    "target": "fb-rl-006",
    "label": "builds_on"
  },
  {
    "source": "fb-rl-008",
    "target": "fb-rl-009",
    "label": "builds_on"
  },
  {
    "source": "fb-rl-009",
    "target": "fb-rl-002",
    "label": "influenced_by"
  },
  {
    "source": "fb-rl-010",
    "target": "fb-ml11",
    "label": "builds_on"
  },
  {
    "source": "fb-rl-011",
    "target": "fb-rl-002",
    "label": "builds_on"
  },
  {
    "source": "fb-rl-012",
    "target": "fb-ml11",
    "label": "builds_on"
  },
  {
    "source": "fb-rl-013",
    "target": "fb-rl-003",
    "label": "builds_on"
  },
  {
    "source": "fb-rl-014",
    "target": "fb-ml1",
    "label": "builds_on"
  },
  {
    "source": "fb-rl-014",
    "target": "fb-rl-001",
    "label": "influenced_by"
  },
  {
    "source": "fb-rl-015",
    "target": "fb-rl-001",
    "label": "builds_on"
  },
  {
    "source": "fb-rl-008",
    "target": "fb-ml6",
    "label": "uses"
  },
  {
    "source": "fb-rl-005",
    "target": "fb-vision-001",
    "label": "uses"
  },
  {
    "source": "fb-sys-001",
    "target": "fb-cs2",
    "label": "builds_on"
  },
  {
    "source": "fb-sys-002",
    "target": "fb-sys-001",
    "label": "builds_on"
  },
  {
    "source": "fb-sys-005",
    "target": "fb-cs1",
    "label": "builds_on"
  },
  {
    "source": "fb-sys-006",
    "target": "fb-sys-005",
    "label": "influenced_by"
  },
  {
    "source": "fb-sys-007",
    "target": "fb-cs1",
    "label": "influenced_by"
  },
  {
    "source": "fb-sys-008",
    "target": "fb-ml1",
    "label": "supports"
  },
  {
    "source": "fb-sys-009",
    "target": "fb-sys-008",
    "label": "influenced_by"
  },
  {
    "source": "fb-sys-010",
    "target": "fb-sys-008",
    "label": "influenced_by"
  },
  {
    "source": "fb-sys-011",
    "target": "fb-sys-012",
    "label": "builds_on"
  },
  {
    "source": "fb-sys-012",
    "target": "fb-cs2",
    "label": "relates"
  },
  {
    "source": "fb-sys-013",
    "target": "fb-cs2",
    "label": "relates"
  },
  {
    "source": "fb-sys-004",
    "target": "fb-cs1",
    "label": "relates"
  },
  {
    "source": "fb-sys-003",
    "target": "fb-cs2",
    "label": "relates"
  },
  {
    "source": "fb-sys-014",
    "target": "fb-cs1",
    "label": "relates"
  },
  {
    "source": "fb-sys-015",
    "target": "fb-cs1",
    "label": "builds_on"
  },
  {
    "source": "fb-sys-008",
    "target": "fb-cs1",
    "label": "uses"
  },
  {
    "source": "fb-opt-001",
    "target": "fb-opt-006",
    "label": "builds_on"
  },
  {
    "source": "fb-opt-002",
    "target": "fb-opt-004",
    "label": "builds_on"
  },
  {
    "source": "fb-opt-003",
    "target": "fb-opt-004",
    "label": "builds_on"
  },
  {
    "source": "fb-opt-005",
    "target": "fb-opt-002",
    "label": "builds_on"
  },
  {
    "source": "fb-opt-007",
    "target": "fb-ml2",
    "label": "builds_on"
  },
  {
    "source": "fb-opt-008",
    "target": "fb-opt-001",
    "label": "builds_on"
  },
  {
    "source": "fb-opt-009",
    "target": "fb-opt-006",
    "label": "builds_on"
  },
  {
    "source": "fb-opt-010",
    "target": "fb-opt-003",
    "label": "builds_on"
  },
  {
    "source": "fb-opt-011",
    "target": "fb-opt-001",
    "label": "builds_on"
  },
  {
    "source": "fb-opt-012",
    "target": "fb-opt-001",
    "label": "builds_on"
  },
  {
    "source": "fb-opt-013",
    "target": "fb-opt-001",
    "label": "builds_on"
  },
  {
    "source": "fb-opt-014",
    "target": "fb-opt-010",
    "label": "builds_on"
  },
  {
    "source": "fb-opt-015",
    "target": "fb-opt-001",
    "label": "builds_on"
  },
  {
    "source": "fb-opt-002",
    "target": "fb-ml3",
    "label": "uses"
  },
  {
    "source": "fb-opt-002",
    "target": "fb-ml15",
    "label": "uses"
  },
  {
    "source": "fb-sci-001",
    "target": "fb-bio3",
    "label": "builds_on"
  },
  {
    "source": "fb-sci-002",
    "target": "fb-sci-001",
    "label": "builds_on"
  },
  {
    "source": "fb-sci-002",
    "target": "fb-ml6",
    "label": "builds_on"
  },
  {
    "source": "fb-sci-003",
    "target": "fb-graph-004",
    "label": "uses"
  },
  {
    "source": "fb-sci-003",
    "target": "fb-ml4",
    "label": "uses"
  },
  {
    "source": "fb-sci-004",
    "target": "fb-graph-004",
    "label": "builds_on"
  },
  {
    "source": "fb-sci-005",
    "target": "fb-ml10",
    "label": "builds_on"
  },
  {
    "source": "fb-sci-006",
    "target": "fb-sci-005",
    "label": "builds_on"
  },
  {
    "source": "fb-sci-007",
    "target": "fb-graph-001",
    "label": "uses"
  },
  {
    "source": "fb-sci-008",
    "target": "fb-sci-002",
    "label": "builds_on"
  },
  {
    "source": "fb-sci-008",
    "target": "fb-ml6",
    "label": "uses"
  },
  {
    "source": "fb-sci-009",
    "target": "fb-graph-004",
    "label": "uses"
  },
  {
    "source": "fb-sci-009",
    "target": "fb-bio3",
    "label": "builds_on"
  },
  {
    "source": "fb-sci-010",
    "target": "fb-ml1",
    "label": "builds_on"
  },
  {
    "source": "fb-sci-010",
    "target": "fb-bio6",
    "label": "uses"
  },
  {
    "source": "fb-sci-011",
    "target": "fb-ml2",
    "label": "builds_on"
  },
  {
    "source": "fb-sci-012",
    "target": "fb-ml10",
    "label": "builds_on"
  },
  {
    "source": "fb-robot-001",
    "target": "fb-ml1",
    "label": "builds_on"
  },
  {
    "source": "fb-robot-002",
    "target": "fb-robot-001",
    "label": "builds_on"
  },
  {
    "source": "fb-robot-003",
    "target": "fb-nlp-019",
    "label": "builds_on"
  },
  {
    "source": "fb-robot-003",
    "target": "fb-vision-007",
    "label": "uses"
  },
  {
    "source": "fb-robot-004",
    "target": "fb-ml5",
    "label": "builds_on"
  },
  {
    "source": "fb-robot-004",
    "target": "fb-rl-001",
    "label": "uses"
  },
  {
    "source": "fb-robot-005",
    "target": "fb-ml1",
    "label": "builds_on"
  },
  {
    "source": "fb-robot-006",
    "target": "fb-ml6",
    "label": "builds_on"
  },
  {
    "source": "fb-robot-007",
    "target": "fb-vision-007",
    "label": "builds_on"
  },
  {
    "source": "fb-robot-008",
    "target": "fb-robot-010",
    "label": "builds_on"
  },
  {
    "source": "fb-robot-009",
    "target": "fb-ml3",
    "label": "uses"
  },
  {
    "source": "fb-robot-010",
    "target": "fb-ml3",
    "label": "uses"
  },
  {
    "source": "fb-audio-001",
    "target": "fb-ml3",
    "label": "uses"
  },
  {
    "source": "fb-audio-002",
    "target": "fb-audio-001",
    "label": "builds_on"
  },
  {
    "source": "fb-audio-003",
    "target": "fb-audio-001",
    "label": "builds_on"
  },
  {
    "source": "fb-audio-004",
    "target": "fb-ml4",
    "label": "builds_on"
  },
  {
    "source": "fb-audio-004",
    "target": "fb-audio-001",
    "label": "builds_on"
  },
  {
    "source": "fb-audio-005",
    "target": "fb-ml1",
    "label": "builds_on"
  },
  {
    "source": "fb-audio-006",
    "target": "fb-vision-023",
    "label": "uses"
  },
  {
    "source": "fb-audio-006",
    "target": "fb-ml1",
    "label": "builds_on"
  },
  {
    "source": "fb-audio-007",
    "target": "fb-ml1",
    "label": "builds_on"
  },
  {
    "source": "fb-audio-008",
    "target": "fb-ml7",
    "label": "builds_on"
  },
  {
    "source": "fb-audio-009",
    "target": "fb-ml2",
    "label": "builds_on"
  },
  {
    "source": "fb-audio-010",
    "target": "fb-audio-005",
    "label": "builds_on"
  },
  {
    "source": "fb-mm-001",
    "target": "fb-vision-007",
    "label": "builds_on"
  },
  {
    "source": "fb-mm-001",
    "target": "fb-ml1",
    "label": "builds_on"
  },
  {
    "source": "fb-mm-002",
    "target": "fb-vision-007",
    "label": "builds_on"
  },
  {
    "source": "fb-mm-002",
    "target": "fb-ml2",
    "label": "builds_on"
  },
  {
    "source": "fb-mm-003",
    "target": "fb-mm-002",
    "label": "builds_on"
  },
  {
    "source": "fb-mm-004",
    "target": "fb-vision-007",
    "label": "builds_on"
  },
  {
    "source": "fb-mm-004",
    "target": "fb-nlp-020",
    "label": "uses"
  },
  {
    "source": "fb-mm-005",
    "target": "fb-mm-003",
    "label": "builds_on"
  },
  {
    "source": "fb-mm-006",
    "target": "fb-vision-007",
    "label": "builds_on"
  },
  {
    "source": "fb-mm-007",
    "target": "fb-ml1",
    "label": "builds_on"
  },
  {
    "source": "fb-mm-007",
    "target": "fb-vision-007",
    "label": "uses"
  },
  {
    "source": "fb-mm-008",
    "target": "fb-ml1",
    "label": "builds_on"
  },
  {
    "source": "fb-mm-009",
    "target": "fb-vision-007",
    "label": "builds_on"
  },
  {
    "source": "fb-mm-010",
    "target": "fb-vision-007",
    "label": "builds_on"
  },
  {
    "source": "fb-mm-011",
    "target": "fb-ml7",
    "label": "builds_on"
  },
  {
    "source": "fb-mm-012",
    "target": "fb-ml1",
    "label": "builds_on"
  },
  {
    "source": "fb-mm-012",
    "target": "fb-vision-007",
    "label": "builds_on"
  },
  {
    "source": "fb-mm-013",
    "target": "fb-vision-018",
    "label": "builds_on"
  },
  {
    "source": "fb-mm-014",
    "target": "fb-mm-013",
    "label": "builds_on"
  },
  {
    "source": "fb-mm-015",
    "target": "fb-ml1",
    "label": "builds_on"
  },
  {
    "source": "fb-mm-016",
    "target": "fb-ml2",
    "label": "builds_on"
  },
  {
    "source": "fb-mm-017",
    "target": "fb-ml1",
    "label": "builds_on"
  },
  {
    "source": "fb-mm-017",
    "target": "fb-vision-023",
    "label": "uses"
  },
  {
    "source": "fb-vision-007",
    "target": "fb-nlp-001",
    "label": "builds_on"
  },
  {
    "source": "fb-vision-008",
    "target": "fb-nlp-001",
    "label": "builds_on"
  },
  {
    "source": "fb-vision-005",
    "target": "fb-nlp-003",
    "label": "builds_on"
  },
  {
    "source": "fb-vision-019",
    "target": "fb-ml7",
    "label": "builds_on"
  },
  {
    "source": "fb-vision-019",
    "target": "fb-ml2",
    "label": "influenced_by"
  },
  {
    "source": "fb-vision-020",
    "target": "fb-ml7",
    "label": "builds_on"
  },
  {
    "source": "fb-mm-004",
    "target": "fb-nlp-020",
    "label": "uses"
  },
  {
    "source": "fb-mm-002",
    "target": "fb-vision-024",
    "label": "uses"
  },
  {
    "source": "fb-vision-009",
    "target": "fb-vision-023",
    "label": "uses"
  },
  {
    "source": "fb-rl-005",
    "target": "fb-vision-001",
    "label": "uses"
  },
  {
    "source": "fb-rl-005",
    "target": "fb-ml3",
    "label": "uses"
  },
  {
    "source": "fb-rl-014",
    "target": "fb-vision-007",
    "label": "influenced_by"
  },
  {
    "source": "fb-rl-014",
    "target": "fb-ml7",
    "label": "builds_on"
  },
  {
    "source": "fb-graph-004",
    "target": "fb-sci-004",
    "label": "applied_to"
  },
  {
    "source": "fb-graph-001",
    "target": "fb-sci-007",
    "label": "applied_to"
  },
  {
    "source": "fb-sci-007",
    "target": "fb-graph-001",
    "label": "uses"
  },
  {
    "source": "fb-sci-003",
    "target": "fb-graph-001",
    "label": "uses"
  },
  {
    "source": "fb-ml2",
    "target": "fb-opt-001",
    "label": "uses"
  },
  {
    "source": "fb-ml5",
    "target": "fb-opt-001",
    "label": "uses"
  },
  {
    "source": "fb-ml7",
    "target": "fb-opt-001",
    "label": "uses"
  },
  {
    "source": "fb-ml3",
    "target": "fb-opt-002",
    "label": "uses"
  },
  {
    "source": "fb-ml2",
    "target": "fb-opt-003",
    "label": "uses"
  },
  {
    "source": "fb-ml7",
    "target": "fb-opt-005",
    "label": "uses"
  },
  {
    "source": "fb-nlp-003",
    "target": "fb-opt-001",
    "label": "uses"
  },
  {
    "source": "fb-vision-009",
    "target": "fb-opt-001",
    "label": "uses"
  },
  {
    "source": "fb-graph-001",
    "target": "fb-opt-001",
    "label": "uses"
  },
  {
    "source": "fb-rl-001",
    "target": "fb-opt-001",
    "label": "uses"
  },
  {
    "source": "fb-sys-009",
    "target": "fb-opt-001",
    "label": "uses"
  },
  {
    "source": "fb-nlp-020",
    "target": "fb-opt-008",
    "label": "uses"
  },
  {
    "source": "fb-ml5",
    "target": "fb-opt-003",
    "label": "uses"
  },
  {
    "source": "fb-ml3",
    "target": "fb-opt-001",
    "label": "uses"
  },
  {
    "source": "fb-ml9",
    "target": "fb-opt-001",
    "label": "uses"
  },
  {
    "source": "fb-nlp-001",
    "target": "fb-opt-001",
    "label": "uses"
  },
  {
    "source": "fb-audio-008",
    "target": "fb-ml7",
    "label": "builds_on"
  },
  {
    "source": "fb-audio-009",
    "target": "fb-ml2",
    "label": "builds_on"
  },
  {
    "source": "fb-mm-015",
    "target": "fb-audio-001",
    "label": "relates"
  },
  {
    "source": "fb-sys-008",
    "target": "fb-ml3",
    "label": "supports"
  },
  {
    "source": "fb-sys-009",
    "target": "fb-ml3",
    "label": "supports"
  },
  {
    "source": "fb-sys-008",
    "target": "fb-ml2",
    "label": "supports"
  },
  {
    "source": "fb-sys-009",
    "target": "fb-opt-001",
    "label": "implements"
  },
  {
    "source": "fb-sci-005",
    "target": "fb-ml10",
    "label": "builds_on"
  },
  {
    "source": "fb-sci-006",
    "target": "fb-sci-005",
    "label": "builds_on"
  },
  {
    "source": "fb-bio3",
    "target": "fb-graph-004",
    "label": "uses"
  },
  {
    "source": "fb-sci-004",
    "target": "fb-graph-004",
    "label": "builds_on"
  },
  {
    "source": "fb-sci-010",
    "target": "fb-ml1",
    "label": "builds_on"
  },
  {
    "source": "fb-sci-011",
    "target": "fb-ml2",
    "label": "builds_on"
  },
  {
    "source": "fb-robot-001",
    "target": "fb-rl-001",
    "label": "influenced_by"
  },
  {
    "source": "fb-robot-005",
    "target": "fb-rl-001",
    "label": "influenced_by"
  },
  {
    "source": "fb-audio-005",
    "target": "fb-ml5",
    "label": "influenced_by"
  },
  {
    "source": "fb-audio-002",
    "target": "fb-nlp-001",
    "label": "builds_on"
  },
  {
    "source": "fb-mm-006",
    "target": "fb-audio-005",
    "label": "builds_on"
  },
  {
    "source": "fb-mm-015",
    "target": "fb-audio-009",
    "label": "builds_on"
  },
  {
    "source": "fb-nlp-002",
    "target": "fb-ml1",
    "label": "builds_on"
  },
  {
    "source": "fb-nlp-026",
    "target": "fb-nlp-022",
    "label": "builds_on"
  },
  {
    "source": "fb-nlp-027",
    "target": "fb-nlp-020",
    "label": "builds_on"
  },
  {
    "source": "fb-nlp-004",
    "target": "fb-ml2",
    "label": "builds_on"
  },
  {
    "source": "fb-nlp-005",
    "target": "fb-ml2",
    "label": "builds_on"
  },
  {
    "source": "fb-vision-011",
    "target": "fb-vision-013",
    "label": "relates"
  },
  {
    "source": "fb-vision-012",
    "target": "fb-vision-011",
    "label": "builds_on"
  },
  {
    "source": "fb-vision-015",
    "target": "fb-vision-010",
    "label": "builds_on"
  },
  {
    "source": "fb-graph-003",
    "target": "fb-graph-002",
    "label": "builds_on"
  },
  {
    "source": "fb-graph-014",
    "target": "fb-graph-013",
    "label": "relates"
  },
  {
    "source": "fb-rl-004",
    "target": "fb-rl-003",
    "label": "builds_on"
  },
  {
    "source": "fb-rl-010",
    "target": "fb-rl-001",
    "label": "builds_on"
  },
  {
    "source": "fb-rl-011",
    "target": "fb-rl-001",
    "label": "builds_on"
  },
  {
    "source": "fb-audio-003",
    "target": "fb-audio-001",
    "label": "builds_on"
  },
  {
    "source": "fb-audio-004",
    "target": "fb-audio-001",
    "label": "builds_on"
  },
  {
    "source": "fb-graph-008",
    "target": "fb-ml2",
    "label": "influenced_by"
  },
  {
    "source": "fb-graph-007",
    "target": "fb-ml2",
    "label": "influenced_by"
  },
  {
    "source": "fb-ml4",
    "target": "fb-vision-006",
    "label": "builds_on"
  },
  {
    "source": "fb-ml4",
    "target": "fb-vision-016",
    "label": "builds_on"
  },
  {
    "source": "fb-vision-017",
    "target": "fb-vision-016",
    "label": "builds_on"
  },
  {
    "source": "fb-ml4",
    "target": "fb-sci-003",
    "label": "builds_on"
  },
  {
    "source": "fb-opt-005",
    "target": "fb-ml1",
    "label": "uses"
  },
  {
    "source": "fb-opt-005",
    "target": "fb-nlp-001",
    "label": "uses"
  },
  {
    "source": "fb-opt-003",
    "target": "fb-ml3",
    "label": "uses"
  },
  {
    "source": "fb-opt-004",
    "target": "fb-ml3",
    "label": "influenced_by"
  },
  {
    "source": "fb-opt-006",
    "target": "fb-nlp-001",
    "label": "uses"
  },
  {
    "source": "fb-ml6",
    "target": "fb-vision-009",
    "label": "builds_on"
  },
  {
    "source": "fb-ml6",
    "target": "fb-sci-002",
    "label": "builds_on"
  },
  {
    "source": "fb-vision-009",
    "target": "fb-vision-010",
    "label": "uses"
  },
  {
    "source": "fb-vision-009",
    "target": "fb-vision-023",
    "label": "uses"
  },
  {
    "source": "fb-ml7",
    "target": "fb-ml1",
    "label": "builds_on"
  },
  {
    "source": "fb-vision-019",
    "target": "fb-ml7",
    "label": "builds_on"
  },
  {
    "source": "fb-vision-005",
    "target": "fb-ml1",
    "label": "builds_on"
  },
  {
    "source": "fb-audio-008",
    "target": "fb-ml7",
    "label": "builds_on"
  },
  {
    "source": "fb-mm-008",
    "target": "fb-ml1",
    "label": "builds_on"
  },
  {
    "source": "fb-sys-005",
    "target": "fb-ds3",
    "label": "supports"
  },
  {
    "source": "fb-sys-005",
    "target": "fb-ds2",
    "label": "supports"
  },
  {
    "source": "fb-cs1",
    "target": "fb-ds3",
    "label": "supports"
  },
  {
    "source": "fb-cs1",
    "target": "fb-ds1",
    "label": "supports"
  },
  {
    "source": "fb-sys-008",
    "target": "fb-opt-001",
    "label": "implements"
  },
  {
    "source": "fb-sys-009",
    "target": "fb-opt-001",
    "label": "implements"
  },
  {
    "source": "fb-ml2",
    "target": "fb-nlp-005",
    "label": "cites"
  },
  {
    "source": "fb-ml2",
    "target": "fb-nlp-014",
    "label": "cites"
  },
  {
    "source": "fb-ml5",
    "target": "fb-nlp-022",
    "label": "cites"
  },
  {
    "source": "fb-ml5",
    "target": "fb-nlp-023",
    "label": "cites"
  },
  {
    "source": "fb-ml1",
    "target": "fb-nlp-003",
    "label": "cites"
  },
  {
    "source": "fb-ml3",
    "target": "fb-vision-011",
    "label": "cites"
  },
  {
    "source": "fb-ml3",
    "target": "fb-vision-013",
    "label": "cites"
  },
  {
    "source": "fb-ml4",
    "target": "fb-vision-006",
    "label": "cites"
  },
  {
    "source": "fb-ml6",
    "target": "fb-vision-009",
    "label": "cites"
  },
  {
    "source": "fb-ml10",
    "target": "fb-vision-023",
    "label": "cites"
  },
  {
    "source": "fb-ml11",
    "target": "fb-rl-001",
    "label": "cites"
  },
  {
    "source": "fb-ml11",
    "target": "fb-rl-010",
    "label": "cites"
  }
]
