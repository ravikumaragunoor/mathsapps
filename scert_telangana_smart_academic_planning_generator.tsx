import React, { useState, useMemo } from 'react';
import {
  BookOpen, Calendar, CheckCircle2, FileText, Layers,
  Library, Printer, Download, Settings, User, Plus,
  Sparkles, AlertTriangle, ExternalLink, Lightbulb,
  Trash2, Edit3, Check, ChevronRight, GraduationCap
} from 'lucide-react';

// ============================================================
// DEFAULT TEACHER PROFILE
// ============================================================
const DEFAULT_PROFILE = {
  name: 'RAVI KUMAR AGUNOOR',
  designation: 'TGT MATHEMATICS',
  subject: 'Mathematics',
  schoolName: 'TGMS-PEBBAIR',
  academicYear: '2026–2027',
  phone: '8333966609',
  state: 'Telangana'
};

// ============================================================
// SCERT TELANGANA SYLLABUS & YEAR PLAN DATA (VI – X)
// Classes VI, VII, VIII match UNNATHI YEAR PLAN VI TO VIII 2026-27.pdf
// ============================================================
const CHAPTER_DATA = {
  VI: [
    { unitNo: 1, name: 'KNOWING OUR NUMBERS', month: 'JUNE', officialPeriods: 11, tlm: 'Place value charts, number cards' },
    { unitNo: 2, name: 'WHOLE NUMBERS', month: 'JULY', officialPeriods: 15, tlm: 'NUMBER LINE CHART & DIGITAL CLASS' },
    { unitNo: 3, name: 'PLAYING WITH NUMBERS', month: 'JULY & AUGUST', officialPeriods: 23, tlm: 'WORK SHEETS ON LCM, HCF; DIVISIBILITY RULES CHARTS' },
    { unitNo: 4, name: 'BASIC GEOMETRICAL IDEAS', month: 'AUGUST', officialPeriods: 15, tlm: 'DIGITAL CLASS, Geometry Kit' },
    { unitNo: 5, name: 'MEASURES OF LINES AND ANGLES', month: 'SEPTEMBER', officialPeriods: 9, tlm: 'ANGLE-CHARTS BY CARDBOARD; GEOMETRICAL BOX' },
    { unitNo: 6, name: 'INTEGERS', month: 'SEPTEMBER', officialPeriods: 11, tlm: 'DIGITAL CLASS - NUMBER LINE' },
    { unitNo: 7, name: 'FRACTIONS & DECIMALS', month: 'OCTOBER', officialPeriods: 25, tlm: 'FRACTIONS - PICTORIAL REPRESENTATIONS' },
    { unitNo: 8, name: 'DATA HANDLING', month: 'OCTOBER & NOVEMBER', officialPeriods: 7, tlm: 'GRAPH PAPERS & GEOMETRICAL BOX' },
    { unitNo: 9, name: 'INTRODUCTION TO ALGEBRA', month: 'NOVEMBER', officialPeriods: 13, tlm: 'MATCH STICKS - BUILDING BLOCKS' },
    { unitNo: 10, name: 'PERIMETER AND AREA', month: 'NOVEMBER & DECEMBER', officialPeriods: 11, tlm: 'RULER, THREAD, GRAPH & TAPE' },
    { unitNo: 11, name: 'RATIO AND PROPORTION', month: 'DECEMBER', officialPeriods: 11, tlm: 'CHARTS' },
    { unitNo: 12, name: 'SYMMETRY', month: 'JANUARY', officialPeriods: 7, tlm: 'SYMMETRIC FIGURES' },
    { unitNo: 13, name: 'PRACTICAL GEOMETRY', month: 'FEBRUARY', officialPeriods: 15, tlm: 'GEOMETRICAL BOX & CONSTRUCTIONS ON DIGITAL BOARD' },
    { unitNo: 14, name: 'UNDERSTANDING 2D & 3D SHAPES', month: 'FEBRUARY', officialPeriods: 9, tlm: 'NET DIAGRAMS, 3D OBJECTS & 2D OBJECTS' }
  ],
  VII: [
    { unitNo: 1, name: 'INTEGERS', month: 'JUNE & JULY', officialPeriods: 19, tlm: 'CHARTS, NUMBER LINE' },
    { unitNo: 2, name: 'FRACTIONS DECIMALS AND RATIONAL NUMBERS', month: 'JULY', officialPeriods: 17, tlm: 'FRACTIONS DISPLAY OF MAGNETIC CHARTS' },
    { unitNo: 3, name: 'SIMPLE EQUATIONS', month: 'JULY', officialPeriods: 14, tlm: 'SOLVING CHART' },
    { unitNo: 4, name: 'LINES AND ANGLES', month: 'AUGUST', officialPeriods: 14, tlm: 'GEOMETRY BOX & DIGITAL CLASS' },
    { unitNo: 5, name: 'TRIANGLES AND ITS PROPERTIES', month: 'AUGUST', officialPeriods: 11, tlm: 'GROUP ACTIVITY PROOF OF PROPERTIES' },
    { unitNo: 6, name: 'RATIO & APPLICATIONS', month: 'SEPTEMBER', officialPeriods: 14, tlm: 'WORK SHEETS' },
    { unitNo: 7, name: 'DATA HANDLING', month: 'SEPTEMBER', officialPeriods: 13, tlm: 'GRAPH PAPERS, GEOMETRY BOX' },
    { unitNo: 8, name: 'CONGRUENCY OF TRIANGLES', month: 'OCTOBER', officialPeriods: 7, tlm: 'CHARTS ON DIFFERENT TYPES OF CONGRUENCY' },
    { unitNo: 9, name: 'CONSTRUCTION OF TRIANGLES', month: 'NOVEMBER', officialPeriods: 12, tlm: 'GEOMETRY BOX AND DIGITAL CLASS ON CONSTRUCTIONS' },
    { unitNo: 10, name: 'ALGEBRAIC EXPRESSIONS', month: 'NOVEMBER', officialPeriods: 12, tlm: 'MATCH STICKS & DIGITAL CLASS' },
    { unitNo: 11, name: 'EXPONENTS', month: 'DECEMBER', officialPeriods: 11, tlm: 'WORK SHEETS - EXPONENTIAL NOTATIONS' },
    { unitNo: 12, name: 'QUADRILATERALS', month: 'DECEMBER', officialPeriods: 12, tlm: 'PROPERTIES OF QUADRILATERALS CHARTS & FLOW CHARTS' },
    { unitNo: 13, name: 'AREA & PERIMETER', month: 'JANUARY', officialPeriods: 15, tlm: 'GRAPHS, CHARTS, SHAPES OF POLYGONS' },
    { unitNo: 14, name: 'UNDERSTANDING 3D & 2D SHAPES', month: 'FEBRUARY', officialPeriods: 7, tlm: 'NET DIAGRAMS, 3D OBJECTS & BUILDING BLOCKS' },
    { unitNo: 15, name: 'SYMMETRY', month: 'FEBRUARY', officialPeriods: 11, tlm: 'SYMMETRIC FIGURES, ALPHABETS' }
  ],
  VIII: [
    { unitNo: 1, name: 'RATIONAL NUMBERS', month: 'JUNE', officialPeriods: 21, tlm: 'NUMBER LINE' },
    { unitNo: 2, name: 'LINEAR EQUATIONS IN ONE VARIABLE', month: 'JULY', officialPeriods: 13, tlm: 'WORK SHEETS ON SOLVING EQUATIONS' },
    { unitNo: 3, name: 'CONSTRUCTION OF QUADRILATERALS', month: 'JULY', officialPeriods: 13, tlm: 'GEOMETRICAL BOX & DIGITAL CLASS CONSTRUCTIONS' },
    { unitNo: 4, name: 'EXPONENTS AND POWERS', month: 'AUGUST', officialPeriods: 11, tlm: 'CHARTS ON LAWS OF EXPONENTS' },
    { unitNo: 5, name: 'COMPARING QUANTITIES USING PROPORTIONS', month: 'AUGUST', officialPeriods: 21, tlm: 'WORKSHEETS & COMMERCIAL BILLS' },
    { unitNo: 6, name: 'SQUARE ROOTS AND CUBE ROOTS', month: 'SEPTEMBER', officialPeriods: 20, tlm: 'CHARTS ON SQUARES & CUBES' },
    { unitNo: 7, name: 'FREQUENCY DISTRIBUTION TABLES AND GRAPHS', month: 'SEPTEMBER', officialPeriods: 16, tlm: 'GRAPHS & DIGITAL CLASS' },
    { unitNo: 8, name: 'EXPLORING GEOMETRICAL FIGURES', month: 'OCTOBER', officialPeriods: 9, tlm: 'SYMMETRIC FIGURES & TESSELLATIONS' },
    { unitNo: 9, name: 'AREA OF PLANE FIGURES', month: 'NOVEMBER', officialPeriods: 19, tlm: 'SURVEY & PLANE FIGURE CUTOUTS' },
    { unitNo: 10, name: 'DIRECT AND INVERSE PROPORTIONS', month: 'NOVEMBER', officialPeriods: 12, tlm: 'CHARTS ON INVERSE & DIRECT PROPORTIONS' },
    { unitNo: 11, name: 'ALGEBRAIC EXPRESSIONS', month: 'DECEMBER', officialPeriods: 14, tlm: 'GEOMETRICAL PROOFS OF IDENTITIES' },
    { unitNo: 12, name: 'FACTORIZATION', month: 'DECEMBER', officialPeriods: 12, tlm: 'CHARTS & WORK SHEETS' },
    { unitNo: 13, name: 'VISUALIZING 3D AND 2D SHAPES', month: 'JANUARY', officialPeriods: 9, tlm: 'NET DIAGRAMS & BUILDING BLOCKS' },
    { unitNo: 14, name: 'SURFACE AREA AND VOLUME CUBE-CUBOID', month: 'JANUARY & FEBRUARY', officialPeriods: 10, tlm: 'NET DIAGRAMS & 3D OBJECTS' },
    { unitNo: 15, name: 'PLAYING WITH NUMBERS', month: 'FEBRUARY', officialPeriods: 23, tlm: 'INTERESTING PATTERNS ON NUMBERS' }
  ],
  IX: [
    { unitNo: 1, name: 'REAL NUMBERS', month: 'JUNE', officialPeriods: 18, tlm: 'Number line, charts' },
    { unitNo: 2, name: 'POLYNOMIALS AND FACTORISATION', month: 'JULY', officialPeriods: 20, tlm: 'Algebra tiles, worksheets' },
    { unitNo: 3, name: 'THE ELEMENTS OF GEOMETRY', month: 'JULY', officialPeriods: 8, tlm: 'Geometry kit, charts' },
    { unitNo: 4, name: 'LINES AND ANGLES', month: 'AUGUST', officialPeriods: 16, tlm: 'Protractor, GeoGebra' },
    { unitNo: 5, name: 'CO-ORDINATE GEOMETRY', month: 'AUGUST', officialPeriods: 10, tlm: 'Graph board' },
    { unitNo: 6, name: 'LINEAR EQUATIONS IN TWO VARIABLES', month: 'SEPTEMBER', officialPeriods: 14, tlm: 'Graph papers' },
    { unitNo: 7, name: 'TRIANGLES', month: 'OCTOBER', officialPeriods: 16, tlm: 'Congruence cutouts' },
    { unitNo: 8, name: 'QUADRILATERALS', month: 'NOVEMBER', officialPeriods: 14, tlm: 'Cardboard models' },
    { unitNo: 9, name: 'STATISTICS', month: 'NOVEMBER', officialPeriods: 12, tlm: 'Data charts' },
    { unitNo: 10, name: 'SURFACE AREAS AND VOLUMES', month: 'DECEMBER', officialPeriods: 18, tlm: '3D solids' },
    { unitNo: 11, name: 'AREAS', month: 'JANUARY', officialPeriods: 10, tlm: 'Cutouts, grid sheet' },
    { unitNo: 12, name: 'CIRCLES', month: 'JANUARY', officialPeriods: 14, tlm: 'Circular discs, GeoGebra' },
    { unitNo: 13, name: 'GEOMETRICAL CONSTRUCTIONS', month: 'FEBRUARY', officialPeriods: 10, tlm: 'Geometry box' },
    { unitNo: 14, name: 'PROBABILITY', month: 'FEBRUARY', officialPeriods: 10, tlm: 'Coins, dice, cards' }
  ],
  X: [
    { unitNo: 1, name: 'REAL NUMBERS', month: 'JUNE', officialPeriods: 18, tlm: 'Charts, digital board' },
    { unitNo: 2, name: 'SETS', month: 'JUNE', officialPeriods: 14, tlm: 'Venn diagram charts' },
    { unitNo: 3, name: 'POLYNOMIALS', month: 'JULY', officialPeriods: 16, tlm: 'Graph sheets' },
    { unitNo: 4, name: 'PAIR OF LINEAR EQUATIONS IN TWO VARIABLES', month: 'JULY', officialPeriods: 18, tlm: 'Graph board, GeoGebra' },
    { unitNo: 5, name: 'QUADRATIC EQUATIONS', month: 'AUGUST', officialPeriods: 18, tlm: 'Worksheets, formula chart' },
    { unitNo: 6, name: 'PROGRESSIONS', month: 'AUGUST', officialPeriods: 14, tlm: 'Pattern cards' },
    { unitNo: 7, name: 'COORDINATE GEOMETRY', month: 'SEPTEMBER', officialPeriods: 16, tlm: 'Graph board' },
    { unitNo: 8, name: 'SIMILAR TRIANGLES', month: 'OCTOBER', officialPeriods: 18, tlm: 'Geometric models' },
    { unitNo: 9, name: 'TANGENTS AND SECANTS TO A CIRCLE', month: 'NOVEMBER', officialPeriods: 14, tlm: 'Circle kit' },
    { unitNo: 10, name: 'MENSURATION', month: 'NOVEMBER', officialPeriods: 18, tlm: '3D solids & nets' },
    { unitNo: 11, name: 'TRIGONOMETRY', month: 'DECEMBER', officialPeriods: 20, tlm: 'Clinometer, ratio chart' },
    { unitNo: 12, name: 'APPLICATIONS OF TRIGONOMETRY', month: 'DECEMBER', officialPeriods: 10, tlm: 'Height & distance charts' },
    { unitNo: 13, name: 'PROBABILITY', month: 'JANUARY', officialPeriods: 12, tlm: 'Dice, coins, cards' },
    { unitNo: 14, name: 'STATISTICS', month: 'JANUARY', officialPeriods: 16, tlm: 'Ogive & bar graph charts' }
  ]
};

// ============================================================
// TEXTBOOK-EXACT SUB-TOPICS FROM UPLOADED VI–X TEXTBOOKS PDF
// ============================================================
const TEXTBOOK_SUBTOPICS = {
  VI: {
    1: [
      '1.1 Introduction',
      '1.2 Estimating and Comparing Numbers',
      '1.3 Estimation and Rounding off Numbers',
      '1.4 Revision of Place Value',
      '1.5 Introduction to Large Numbers (Indian System & Commas)',
      '1.6 International System of Numeration',
      '1.7 Large Numbers Used in Daily Life Situations'
    ],
    2: [
      '2.1 Introduction & Natural Numbers',
      '2.2 Whole Numbers',
      '2.3 Representation of Whole Numbers on Number Line',
      '2.4 Properties of Whole Numbers (Closure, Commutative, Associative, Distributive, Identity)',
      '2.5 Patterns in Whole Numbers (Elementary Shapes & Mental Shortcuts)'
    ],
    3: [
      '3.1 Introduction & Divisibility Rule',
      '3.2 Divisibility Rules for 2, 3, 6, 9, 5 and 10',
      '3.3 Factors',
      '3.4 Prime and Composite Numbers, Co-primes & Twin Primes',
      '3.5 Prime Factorization (Division & Factor Tree Methods)',
      '3.6 Common Factors & Highest Common Factor (HCF)',
      '3.7 Common Multiples & Least Common Multiple (LCM)',
      '3.8 Relationship between LCM and HCF',
      '3.9 Divisibility Rules for 4, 8 and 11'
    ],
    4: [
      '4.1 Introduction',
      '4.2 Point',
      '4.3 A Line Segment',
      '4.4 A Line',
      '4.5 A Ray',
      '4.6 Curve (Open, Closed, Simple & Polygons)',
      '4.7 Angle (Vertex, Arms, Interior & Exterior)',
      '4.8 Triangle',
      '4.9 Quadrilateral',
      '4.10 Circle (Radius, Diameter, Chord, Arc, Sector, Segment)'
    ],
    5: [
      '5.1 Introduction',
      '5.2 Measure of a Line Segment (Observation, Tracing, Ruler & Divider)',
      '5.3 Measure of an Angle & The Protractor (Types of Angles)',
      '5.4 Intersecting Lines, Perpendicular Lines and Parallel Lines'
    ],
    6: [
      '6.1 Introduction',
      '6.2 How Negative Numbers Arise',
      '6.3 Some Examples of Negative Numbers',
      '6.4 Representation of Integers on a Number Line',
      '6.5 Ordering of Integers',
      '6.6 Addition and Subtraction of Integers (Number Line & Additive Inverse)'
    ],
    7: [
      '7.1 Introduction & 7.2 A Fraction (Proper, Improper, Mixed)',
      '7.3 Numerator and Denominator',
      '7.4 Fractional Numbers on the Number Line',
      '7.5 Equivalent Fractions & 7.6 Standard Form',
      '7.7 Like/Unlike Fractions & 7.8 Ordering of Fractions',
      '7.9 Addition & 7.10 Subtraction of Fractions',
      '7.11 Decimals & Place Value in Decimal Numbers',
      '7.12 Addition and Subtraction of Decimal Fractions'
    ],
    8: [
      '8.1 Introduction',
      '8.2 Collection and Recording of Data',
      '8.3 Organisation of Data (Tally Marks & Frequency Table)',
      '8.4.1 Pictographs (Scaling & Interpretation)',
      '8.4.2 Bar Graph (Vertical & Horizontal Construction)'
    ],
    9: [
      '9.1 Introduction',
      '9.2 Patterns – Making Rules',
      '9.3 Variable & 9.4 More Patterns',
      '9.5 Expressions with Variables',
      '9.6 Rules from Geometry/Mensuration & 9.7 Rules from Arithmetic',
      '9.8 Simple Equations (LHS, RHS & Trial and Error Method)'
    ],
    10: [
      '10.1 Introduction & 10.2 Perimeter',
      '10.2.1 Perimeter of a Rectangle',
      '10.2.2 Perimeter of Regular Shapes (Square, Equilateral Triangle, Polygons)',
      '10.3 Area (Counting Squares on Grid Paper)',
      '10.3.1 Area of a Rectangle',
      '10.3.2 Area of a Square'
    ],
    11: [
      '11.1 Introduction (Comparison by Division)',
      '11.2 Comparing Quantities with Different Units',
      '11.3 Ratio in Different Situations & 11.4 Equivalent Ratios',
      '11.5 Division of a Given Quantity in a Given Ratio',
      '11.6 Proportion (a : b :: c : d)',
      '11.7 Unitary Method'
    ],
    12: [
      '12.1 Introduction (Mirror Images & Reflections)',
      '12.2 Line Symmetry (Vertical, Horizontal, Diagonal & Alphabets)',
      '12.3 Multiple Lines of Symmetry (Kite, Rectangle, Square, Regular Polygons)'
    ],
    13: [
      '13.1 Introduction & 13.2 Construction of a Line Segment',
      '13.3 Construction of a Circle',
      '13.4 Perpendiculars (On the line, Perpendicular Bisector, External Point)',
      '13.5 Drawing Angles Using Protractor',
      '13.6 Constructing a Copy of an Angle & 13.7 Angle Bisector',
      '13.8 Constructing Special Angles (60°, 120°, 30°, 90°, 45°)'
    ],
    14: [
      '14.1 Introduction & 14.2 3D Shapes (Cuboid, Cube, Cylinder, Cone, Sphere)',
      '14.2.6 Prism & 14.2.7 Pyramid (Faces, Edges, Vertices)',
      '14.3 Polygons (Triangle to Octagon)',
      '14.3.1 Regular Polygons'
    ]
  },
  VII: {
    1: [
      '1.0 Introduction & Review of Integers on Number Line',
      '1.1.1 Addition & 1.1.2 Subtraction of Integers',
      '1.1.3 Multiplication of Integers (Sign Rules & Patterns)',
      '1.1.4 Division of Integers',
      '1.2 Properties of Integers (Closure, Commutative, Associative, Distributive, Identity)',
      '1.3 Word Problems Using Negative Integers'
    ],
    2: [
      '2.0 Introduction & Comparison of Fractions',
      '2.1 Multiplication of Fractions (Whole × Fraction, Fraction × Fraction)',
      '2.2 Division of Fractions & Reciprocal',
      '2.3 Decimal Numbers, Place Value & Unit Conversion',
      '2.4 Multiplication & Division of Decimal Numbers (by 10, 100, 1000, Whole, Decimal)',
      '2.5 Introduction to Rational Numbers (p/q form, Number Line, Comparison)',
      '2.5.5 Addition & 2.5.6 Subtraction of Rational Numbers'
    ],
    3: [
      '3.0 Introduction & Revision of Simple Equations',
      '3.1 Equation – Weighing Balance Principle',
      '3.2 Solving Equations by Transposing Terms',
      '3.3 Using Simple Equations for Solving Day-to-Day Problems'
    ],
    4: [
      '4.0 Introduction & Review of Basic Angles',
      '4.1.1 Complementary & 4.1.2 Supplementary Angles',
      '4.1.3 Adjacent Angles & Linear Pair',
      '4.1.4 Vertically Opposite Angles',
      '4.2 Transversal & Angles Made by a Transversal',
      '4.2.2 Transversal on Parallel Lines (Corresponding, Alternate, Co-interior)'
    ],
    5: [
      '5.0 Introduction & 5.1 Classification of Triangles',
      '5.2 Relationship between the Sides of a Triangle (Inequality Property)',
      '5.3 Altitudes & 5.4 Medians (Centroid) of a Triangle',
      '5.5.1 Angle-Sum Property of a Triangle (180°)',
      '5.5.2 Exterior Angle Property of a Triangle'
    ],
    6: [
      '6.0 Introduction & 6.1 Ratio',
      '6.2 Proportion (Product of Means = Product of Extremes)',
      '6.3 Rate & 6.4 Unitary Method',
      '6.5 Direct Proportion',
      '6.6 Percentages (Conversion & Change Percent)',
      '6.7.1 Profit & Loss, 6.7.2 Discount & 6.7.3 Simple Interest'
    ],
    7: [
      '7.0 Introduction & 7.1 Organising Data',
      '7.2 Representative Values & 7.3 Arithmetic Mean (Average)',
      '7.4 Mode (Bimodal & No Mode)',
      '7.5 Median (Odd & Even Observations)',
      '7.6.1 Bar Graph & 7.6.2 Double Bar Graph',
      '7.6.3 Pie Charts (Interpretation & Construction)'
    ],
    8: [
      '8.0 Introduction & 8.1 Congruency of Line Segments',
      '8.2 Congruency of Triangles (Corresponding Parts / CPCT)',
      '8.3.1 SSS Criterion for Congruency',
      '8.3.2 SAS Criterion for Congruency',
      '8.3.3 ASA Criterion for Congruency',
      '8.3.4 RHS Criterion for Congruency'
    ],
    9: [
      '9.0 Introduction & Independent Measurements',
      '9.1 Construction with Three Sides (SSS) & Triangle Inequality',
      '9.2 Two Sides & Included Angle (SAS)',
      '9.3 Two Angles & Included Side (ASA)',
      '9.4 Right-Angled Triangle (RHS)',
      '9.5 Two Sides & Non-Included Angle (SSA Ambiguous Case)',
      'Comprehensive Mixed Constructions & Looking Back'
    ],
    10: [
      '10.0 Introduction & 10.1 Algebraic/Numeric, Like & Unlike Terms',
      '10.2 Coefficient & 10.3 Types of Expressions (Monomial to Multinomial)',
      '10.4 Degree of Monomials, Constants & Algebraic Expressions',
      '10.5 Addition & Subtraction of Like Terms',
      '10.6 Simplification & 10.7 Standard Form',
      '10.8 Value of an Expression',
      '10.9 Addition & Subtraction of Algebraic Expressions (Column & Row Methods)'
    ],
    11: [
      '11.0 Introduction & 11.1 Exponential Form (Base, Exponent, Square, Cube)',
      '11.2 Exponential Form through Prime Factorization',
      '11.3.1–11.3.3 Product, Power & Product-of-Powers Laws',
      '11.3.4 Negative Exponents, Zero Exponent & Division Laws',
      '11.3.5 Terms with Negative Base',
      '11.3.6 Expressing Large Numbers in Standard Form (Scientific Notation)'
    ],
    12: [
      '12.0 Quadrilateral (Sides, Angles, Vertices, Diagonals)',
      '12.1 Interior-Exterior & 12.2 Convex vs Concave Quadrilaterals',
      '12.3 Angle-Sum Property of a Quadrilateral (360°)',
      '12.4.1 Trapezium & 12.4.2 Kite',
      '12.4.3 Parallelogram & Its Properties',
      '12.4.4 Rhombus, 12.4.5 Rectangle & 12.4.6 Square'
    ],
    13: [
      '13.0 Introduction & Review (Rectangle, Square)',
      '13.1 Area of a Parallelogram (A = bh)',
      '13.2 Area of a Triangle (A = ½bh)',
      '13.3 Area of a Rhombus (A = ½ d₁d₂)',
      '13.4 Circumference of a Circle (C = 2πr = πd)',
      '13.5 Rectangular Paths & Crossroads'
    ],
    14: [
      '14.0 Introduction & Review of 3D Shapes (F, E, V)',
      '14.1 Nets of 3-D Shapes (Cube, Cuboid, Cone, Cylinder)',
      '14.2.1 Oblique Sketches & 14.2.2 Isometric Sketches',
      '14.3 Visualising Solid Objects (Slicing / Cross-sections & Shadow Play)'
    ],
    15: [
      '15.0 Introduction & 15.1 Line Symmetry',
      '15.1.1 Lines of Symmetry for Regular Polygons',
      '15.2 Rotational Symmetry (Angle & Order of Rotation)',
      '15.3 Combining Line Symmetry and Rotational Symmetry'
    ]
  },
  VIII: {
    1: [
      '1.0 Introduction & 1.1 Operations on Rational Numbers (×, ÷, Reciprocal)',
      '1.2 Properties of Rational Numbers (Closure, Commutative, Associative, Identity, Inverse)',
      '1.3 Distributivity of Multiplication over Addition/Subtraction',
      '1.4 Representation of Rational Numbers on Number Line',
      '1.5 Rational Numbers between Two Rational Numbers (Density)',
      '1.6 Decimal Representation (Terminating & Non-Terminating Recurring)',
      '1.7 Conversion of Decimal Form into p/q Form'
    ],
    2: [
      '2.0 Introduction & 2.1 Linear Equations',
      '2.2 Simple Equations / Linear Equations in One Variable',
      '2.3 Solving Equations with Variable on One Side & Applications',
      '2.4 Solving Equations with Variables on Both Sides & Applications',
      '2.5 Reducing Equations to Linear Form (Cross Multiplication)'
    ],
    3: [
      '3.0 Introduction & 3.1 Quadrilaterals and their Properties',
      '3.2.1 Construction: Four Sides & One Angle (SSSSA)',
      '3.2.2 Construction: Four Sides & One Diagonal (SSSSD)',
      '3.2.3 Construction: Three Sides & Two Diagonals (SSSDD)',
      '3.2.4 Construction: Two Adjacent Sides & Three Angles (SASAA)',
      '3.2.5 Construction: Three Sides & Two Included Angles (SASAS)',
      '3.2.6 Special Quadrilaterals (Rhombus & Square with Diagonals)'
    ],
    4: [
      '4.0 Introduction & 4.1 Powers with Negative Exponents',
      '4.2 Laws of Exponents for Integral Powers',
      '4.3 Expressing Large & Very Small Numbers in Standard Form',
      '4.4 Comparing Very Large and Very Small Numbers'
    ],
    5: [
      '5.0 Introduction & Compound Ratio',
      '5.1 Finding Increase or Decrease Percent',
      '5.2 Finding Discounts & Successive Discounts',
      '5.3 Estimation in Percentages',
      '5.4 Profit and Loss (Overhead Expenses)',
      '5.5 Sales Tax / VAT & 5.6 Goods and Services Tax (GST)',
      '5.7–5.10 Compound Interest (Annual, Half-Yearly, Quarterly & Applications)'
    ],
    6: [
      '6.0 Introduction & 6.1 Properties of Square Numbers',
      '6.2 Interesting Patterns in Squares & 6.3 Pythagorean Triplets',
      '6.4–6.6 Square Roots (Repeated Subtraction & Prime Factorization)',
      '6.7–6.9 Square Root by Division Method (Integers, Decimals, Estimation)',
      '6.10–6.12 Cubic Numbers, Patterns & Prime Factors',
      '6.13–6.15 Cube Roots (Prime Factorization & Estimation)'
    ],
    7: [
      '7.0 Introduction & 7.1 Arithmetic Mean (Deviation Method), Median, Mode',
      '7.2 Organisation of Grouped Data (Limits, Boundaries, Class Mark)',
      '7.3 Cumulative Frequency (GCF & LCF)',
      '7.4–7.5.1 Bar Graph & Histogram (Equal & Varying Widths)',
      '7.5.2 Frequency Polygon & 7.5.3 Frequency Curve',
      '7.5.4 Cumulative Frequency Curve (Ogive)'
    ],
    8: [
      '8.0 Introduction & 8.1.1 Congruency of Shapes (Flip, Rotate, Slide)',
      '8.1.2–8.1.3 Similar Shapes & Applications',
      '8.2 Dilations (Scale Factor & Construction)',
      '8.3 Symmetry (Reflection, Rotational, Point Symmetry & Tessellations)'
    ],
    9: [
      '9.0 Introduction & 9.1 Area of a Trapezium',
      '9.2 Area of a Quadrilateral (Triangulation)',
      '9.3 Area of a Rhombus',
      '9.4 Surveying the Field (Field Book Method)',
      '9.5 Area of a Polygon',
      '9.6 Area of a Circle & 9.7 Area of a Circular Path (Ring)',
      '9.8 Length of an Arc & 9.9 Area of a Sector'
    ],
    10: [
      '10.0 Introduction & 10.1 Direct Proportion (x/y = k)',
      '10.2 Inverse Proportion (xy = k)',
      '10.3 Compound Proportion (Mixed Direct & Inverse)'
    ],
    11: [
      '11.0–11.2 Review: Terms, Like/Unlike Terms, Addition & Subtraction',
      '11.3–11.4 Multiplying Monomials',
      '11.5 Multiplying Binomial/Trinomial by a Monomial',
      '11.6 Multiplying Binomial by Binomial/Trinomial',
      '11.7–11.9 Identities & Applications',
      '11.10 Geometrical Verification of Identities'
    ],
    12: [
      '12.0–12.2 Introduction & Factors of Algebraic Expressions',
      '12.3 Method of Common Factors & 12.4 Grouping Terms',
      '12.5 Factorisation Using Identities',
      '12.6 Factors of the Form x² + (a + b)x + ab',
      '12.7–12.10 Division of Algebraic Expressions & Error Analysis'
    ],
    13: [
      '13.0 Introduction & 13.1 3-D Objects Made with Cubes',
      '13.2 Isometric Dot Sheet & Front/Side/Top Views',
      '13.3–13.5 Polyhedra, Non-Polyhedra, Regular Polyhedra, Prism & Pyramid',
      '13.6 Euler’s Relation (F + V = E + 2)',
      '13.7 Net Diagrams & Platonic Solids'
    ],
    14: [
      '14.0 Introduction & 14.1 Cuboid (TSA & LSA)',
      '14.2 Cube (TSA & LSA)',
      '14.3.1 Volume of a Cuboid & 14.3.2 Volume of a Cube',
      'Volume & Capacity Word Problems (m³, cm³, Litres)'
    ],
    15: [
      '15.0 Introduction & 15.1.1–15.1.3 Place Value, Expanded Form & Factors',
      '15.1.4–15.1.11 Logic Behind Divisibility Rules (10, 5, 2, 3, 9, 6, 4, 8, 7, 11)',
      '15.2 Some More Divisibility Rules',
      '15.3–15.4 Number Puzzles (2-Digit & 3-Digit Reversing)',
      '15.5 Puzzles with Missing Digits (Cryptarithms)',
      '15.6–15.8 Remainders, Consecutive Numbers Sum & Applications'
    ]
  },
  IX: {
    1: [
      '1.1 Introduction & Review of Rational Numbers (p/q, Mean Method, Decimal Expansion)',
      '1.2 Irrational Numbers & Representing √2, √3, √5 on Number Line',
      '1.3 Real Numbers (R = Q ∪ Q′)',
      '1.4 Representing Real Numbers via Successive Magnification',
      '1.5 Operations on Real Numbers & 1.5.1 Rationalising the Denominator',
      '1.5.2 Laws of Exponents for Real Numbers & Surds'
    ],
    2: [
      '2.1 Introduction & 2.2 Polynomials in One Variable',
      '2.3 Degree of a Polynomial & Types (Linear, Quadratic, Cubic)',
      '2.4 Zeroes of a Polynomial',
      '2.5 Dividing Polynomials & Remainder Theorem',
      '2.6 Factor Theorem & Factorising Quadratic/Cubic Polynomials',
      '2.7 Algebraic Identities (V, VI, VII, VIII) & Factorisation'
    ],
    3: [
      '3.1 Introduction & 3.2 History (Sulabha Suthras, Boudhayana, Thales, Euclid)',
      '3.3 Euclid’s Definitions, Common Notions & Axioms',
      '3.3.1 Euclid’s Five Postulates',
      '3.3.2 Equivalent Versions of Fifth Postulate (Play Fair’s Axiom)',
      'Non-Euclidean Geometry'
    ],
    4: [
      '4.1 Introduction & 4.2 Basic Terms (Intersecting, Parallel, Concurrent)',
      '4.3 Pairs of Angles (Complementary, Supplementary, Conjugate, Linear Pair, Vertically Opposite)',
      '4.4 Transversal & Parallel Lines (Axioms, Theorems 4.2–4.5)',
      '4.5 Angle Sum Property of a Triangle (180°) & Exterior Angle Theorem'
    ],
    5: [
      '5.1 Introduction (Position & References)',
      '5.2 Cartesian System (Axes, Origin, Quadrants, Abscissa, Ordinate)',
      '5.3 Plotting a Point in the Cartesian Plane & Ordered Pairs'
    ],
    6: [
      '6.1 Introduction & 6.2 Linear Equations in Two Variables (ax + by + c = 0)',
      '6.3 Solution of a Linear Equation in Two Variables',
      '6.4 Graph of a Linear Equation in Two Variables',
      '6.5 Equations of Lines Parallel to X-axis and Y-axis (x = k, y = k)'
    ],
    7: [
      '7.1 Introduction & 7.2 Criteria for Congruence of Triangles',
      '7.3 SAS Axiom & ASA/AAS Congruence Theorems (7.1)',
      '7.4 Properties of Isosceles Triangles (Theorems 7.2 & 7.3)',
      '7.5 SSS (7.4) and RHS (7.5) Congruence Rules',
      '7.6 Inequalities in a Triangle (Theorems 7.6–7.8)'
    ],
    8: [
      '8.1 Introduction & 8.2 Angle Sum Property of a Quadrilateral (360°)',
      '8.3 Different Types of Quadrilaterals',
      '8.4–8.5 Parallelogram Properties & Diagonals (Theorems 8.1–8.6 & Corollaries)',
      '8.6 Midpoint Theorem of a Triangle & Converse (Theorems 8.7 & 8.8)'
    ],
    9: [
      '9.1 Introduction & 9.2 Collection of Data (Primary & Secondary)',
      '9.3 Presentation of Data (Raw, Ungrouped, Grouped, Inclusive/Exclusive)',
      '9.4 Measures of Central Tendency (Mean, Deviation Method, Median, Mode)',
      '9.5 Deviation in Values of Central Tendency'
    ],
    10: [
      '10.1 Introduction & 10.2 Cuboid, Cube, Right Prism & Pyramid',
      '10.3 Right Circular Cylinder (CSA, TSA, Volume)',
      '10.4 Right Circular Cone (Slant Height, CSA, TSA, Volume)',
      '10.5 Sphere & Hemisphere (Surface Area & Volume)'
    ],
    11: [
      '11.1 Introduction & 11.2 Area of Planar Regions',
      '11.3 Area of a Rectangle',
      '11.4 Figures on the Same Base and Between the Same Parallels',
      '11.5 Parallelograms on the Same Base (Theorem 11.1)',
      '11.6 Triangles on the Same Base (Theorem 11.2 & Corollary)'
    ],
    12: [
      '12.1 Introduction & Parts of a Circle',
      '12.2 Angle Subtended by a Chord (Theorems 12.1 & 12.2)',
      '12.3 Perpendicular from Centre to Chord & Three Non-Collinear Points',
      '12.4 Angle Subtended by an Arc & Angles in Same Segment (12.4, 12.5)',
      '12.5 Cyclic Quadrilaterals (Theorems 12.6 & 12.7)'
    ],
    13: [
      '13.1 Introduction & 13.2 Basic Constructions with Proofs (Bisectors, 60°)',
      '13.3.1 Triangle: Base, Base Angle & Sum of Other Two Sides',
      '13.3.2 Triangle: Base, Base Angle & Difference of Other Two Sides',
      '13.3.3 Triangle: Perimeter & Two Base Angles',
      '13.3.4 Segment of a Circle for Given Chord & Angle'
    ],
    14: [
      '14.1 Introduction (Certain, More Likely, Equally Likely, Impossible)',
      '14.2.1–14.2.3 Random Experiments, Outcomes, Trials & Events',
      '14.2.4 Linking Chance to Probability (Formula & Experiments)',
      '14.3 Uses of Probability in Real Life'
    ]
  },
  X: {
    1: [
      '1.1 Introduction & Euclid’s Division Algorithm (HCF)',
      '1.2 The Fundamental Theorem of Arithmetic (Prime Factorisation, LCM & HCF)',
      '1.2.1–1.2.2 Terminating & Non-Terminating Recurring Decimals (2ⁿ5ᵐ)',
      '1.3 Irrational Numbers (Proofs of √2, √3, √5, 5−√3, √2+√3)',
      '1.4 Exponentials Revision & Introduction to Logarithms',
      'Properties of Logarithms (Product, Quotient, Power Rules)'
    ],
    2: [
      '2.1 Introduction & 2.2 Set (Roster Form & Set Builder Form)',
      '2.3 Empty Set (Null/Void Set)',
      '2.4 Universal Set & 2.4.1 Subsets',
      '2.5 Venn Diagrams',
      '2.6 Basic Operations on Sets (Union, Intersection, Disjoint, Difference)',
      '2.7 Equal Sets & 2.8–2.9 Finite/Infinite Sets & Cardinality'
    ],
    3: [
      '3.1 Introduction & 3.2 Polynomials (Degree, Value, Zeroes)',
      '3.3 Working with Polynomials (Linear Zero)',
      '3.4 Geometrical Meaning of Zeroes (Linear, Quadratic Parabolas, Cubic Graphs)',
      '3.5–3.6 Relationship between Zeroes and Coefficients (Quadratic & Cubic)',
      '3.7 Division Algorithm for Polynomials'
    ],
    4: [
      '4.1 Introduction & Model Method',
      '4.2.1 Graphical Method of Solving Pair of Linear Equations',
      '4.2.3 Relation Between Coefficients and Nature of System of Equations',
      '4.3.1 Algebraic Method: Substitution Method',
      '4.3.2 Algebraic Method: Elimination Method',
      '4.4 Equations Reducible to a Pair of Linear Equations'
    ],
    5: [
      '5.1 Introduction & 5.2 Standard Form of Quadratic Equations',
      '5.3 Solution by Factorisation (Splitting Middle Term)',
      '5.4 Solution by Completing the Square & Quadratic Formula',
      '5.5 Nature of Roots (Discriminant b² − 4ac)'
    ],
    6: [
      '6.1 Introduction & Patterns in Nature',
      '6.2 Arithmetic Progressions (Common Difference & General Form)',
      '6.3 nth Term of an A.P. (aₙ = a + (n−1)d)',
      '6.4 Sum of First n Terms of an A.P. (Sₙ Formulas)',
      '6.5 Geometric Progressions (Common Ratio & General Form)',
      '6.6 nth Term of a G.P. (aₙ = arⁿ⁻¹)'
    ],
    7: [
      '7.1 Introduction & 7.2–7.3 Distance on Axes / Parallel Lines',
      '7.4 Distance Between Any Two Points (Distance Formula)',
      '7.5 Section Formula (Internal Division & Midpoint)',
      '7.6 Trisectional Points & 7.7 Centroid of a Triangle',
      '7.8 Area of a Triangle, Collinearity & Heron’s Formula',
      '7.9 Slope of a Straight Line (m = tan θ = (y₂−y₁)/(x₂−x₁))'
    ],
    8: [
      '8.1 Introduction & 8.2 Similar Figures (Scale Factor)',
      '8.3.1 Basic Proportionality Theorem (Thales Theorem) & Converse',
      'Construction: Division of a Line Segment in Given Ratio',
      '8.4 Criteria for Similarity (AAA/AA, SSS, SAS) & Triangle Construction',
      '8.5 Areas of Similar Triangles (Theorem 8.6)',
      '8.6 Baudhayana / Pythagoras Theorem & Converse (Theorems 8.7–8.9)'
    ],
    9: [
      '9.1 Introduction & Relative Positions of a Line and a Circle',
      '9.2 Tangents of a Circle (Theorem 9.1, Construction & Length)',
      '9.3 Number of Tangents from a Point (Theorem 9.2 & Construction from External Point)',
      '9.4 Segment of a Circle & Area of Minor/Major Segments'
    ],
    10: [
      '10.1 Introduction & Review of Solid Shapes (CSA, TSA, Volume)',
      '10.2 Surface Area of Combination of Solids',
      '10.3 Volume of Combination of Solids',
      '10.4 Conversion of Solid from One Shape to Another'
    ],
    11: [
      '11.1 Introduction & Naming Sides of a Right Triangle',
      '11.2 Defining Trigonometric Ratios (sin, cos, tan, cosec, sec, cot)',
      '11.3 Trigonometric Ratios of 0°, 30°, 45°, 60° and 90°',
      '11.4 Trigonometric Ratios of Complementary Angles',
      '11.5 Trigonometric Identities (sin²A+cos²A=1, 1+tan²A=sec²A, 1+cot²A=cosec²A)'
    ],
    12: [
      '12.1 Introduction (Line of Sight, Angle of Elevation & Depression)',
      '12.2 Drawing Figures to Solve Heights & Distances Problems',
      '12.3 Problems Involving Two Right-Angled Triangles'
    ],
    13: [
      '13.1 Introduction (Experimental vs Theoretical Probability)',
      '13.2 Theoretical / Classical Probability Approach',
      '13.3 Mutually Exclusive, Elementary, Complementary, Impossible & Sure Events',
      '13.4 Deck of Cards and Probability',
      '13.5–13.6 Daily Life & Geometric Applications of Probability'
    ],
    14: [
      '14.1 Introduction & 14.2 Mean of Grouped Data (Direct, Assumed Mean, Step-Deviation)',
      '14.3 Mode of Grouped Data (Modal Class Formula)',
      '14.4 Median of Grouped Data (Cumulative Frequency & Formula)',
      '14.5 Choosing Appropriate Measure of Central Tendency',
      '14.6 Graphical Representation of Cumulative Frequency (Less than & More than Ogives)'
    ]
  }
};

// ============================================================
// TEXTBOOK-SPECIFIC LEARNING OUTCOMES (VI – X)
// ============================================================
function getChapterLearningOutcomes(selectedClass, chapter) {
  const n = chapter.name.toUpperCase();
  const specific = {
    // Class VI
    'KNOWING OUR NUMBERS': `• Compares and orders 4- and 5-digit numbers and forms the greatest/smallest numbers from given digits.\n• Rounds off numbers to the nearest tens, hundreds, and thousands for quick estimation.\n• Reads, writes, and expands large numbers up to crores using commas in the Indian System of Numeration.\n• Compares the Indian System with the International System (millions and billions) using place-value charts.\n• Converts metric units of length (mm, cm, m, km), weight (mg, g, kg), and capacity (ml, l, kl).\n• Solves daily-life word problems involving large numbers and multiple operations.`,
    'WHOLE NUMBERS': `• Distinguishes natural numbers (N) from whole numbers (W) and identifies successor and predecessor.\n• Represents whole numbers on the number line and performs addition, subtraction, and multiplication on it.\n• Explains why division by zero is not defined through repeated subtraction.\n• Verifies closure, commutative, associative, distributive, additive identity (0), and multiplicative identity (1) properties.\n• Uses properties of whole numbers to rearrange and simplify calculations mentally.\n• Recognises and extends dot-shape patterns (line, rectangle, square, triangle) and number patterns.`,
    'PLAYING WITH NUMBERS': `• Applies divisibility rules for 2, 3, 5, 6, 9, 10 and discovers the logic behind rules for 4, 8, and 11.\n• Finds all factors of a number and distinguishes prime, composite, co-prime, and twin prime numbers.\n• Expresses composite numbers as products of primes using division and factor tree methods.\n• Computes HCF (by prime factorization & Euclid's continued division) and LCM (prime factorization & division).\n• Verifies and applies the relation LCM × HCF = Product of the two numbers.\n• Solves daily-life word problems using HCF and LCM.`,
    'BASIC GEOMETRICAL IDEAS': `• Identifies points, line segments, lines, and rays in everyday surroundings and uses correct notation.\n• Distinguishes open curves, closed curves, simple curves, and polygons.\n• Identifies interior, boundary, and exterior regions of angles, triangles, quadrilaterals, and circles.\n• Names vertices, arms, sides, adjacent/opposite sides, angles, and diagonals of triangles and quadrilaterals.\n• Identifies centre, radius, diameter, chord, arc, sector, segment, and semicircle of a circle.\n• Explains why diameter is twice the radius.`,
    'MEASURES OF LINES AND ANGLES': `• Compares line segments by observation, tracing, ruler, and divider to avoid angular viewing error.\n• Measures line segments accurately in centimetres and millimetres (1 cm = 10 mm).\n• Classifies angles as zero (0°), acute, right (90°), obtuse, straight (180°), reflex, and complete (360°).\n• Uses a protractor accurately (inner/outer scale) to measure clockwise and anti-clockwise angles.\n• Differentiates intersecting, perpendicular (⊥), and parallel (||) lines with real-life examples.`,
    'INTEGERS': `• Explains how negative numbers arise in daily life (temperature, depth below sea level, debit/credit).\n• Represents positive, negative integers, and zero on horizontal and vertical number lines.\n• Compares and orders integers using < and > symbols.\n• Performs addition and subtraction of integers on the number line and with bottle-cap/sign models.\n• Identifies the additive inverse of any integer and simplifies multi-term integer expressions.`,
    'FRACTIONS & DECIMALS': `• Represents proper, improper, and mixed fractions pictorially and on the number line.\n• Converts between improper and mixed fractions and simplifies fractions to standard form.\n• Identifies equivalent, like, and unlike fractions and compares/orders them accurately.\n• Adds and subtracts like, unlike, and mixed fractions in word problems.\n• Reads decimal place values (tenths, hundredths, thousandths) and converts units (paise/rupees, cm/m).\n• Compares, orders, adds, and subtracts decimal numbers fluently.`,
    'DATA HANDLING': `• Defines data and records raw data systematically using tally marks in a frequency distribution table.\n• Interprets pictographs and chooses an appropriate scale (GCD of frequencies) to draw pictographs.\n• Constructs vertical and horizontal bar graphs with uniform width, equal spacing, and suitable scale.\n• Extracts information and answers analytical questions from frequency tables, pictographs, and bar graphs.`,
    'INTRODUCTION TO ALGEBRA': `• Observes matchstick and geometric patterns to formulate general rules using variables.\n• Translates verbal daily-life statements into algebraic expressions and vice versa.\n• Writes general algebraic rules for geometry (perimeter/area) and arithmetic (nth term, 2n, 2n+1).\n• Identifies an equation, its LHS and RHS, and distinguishes equations from inequalities.\n• Finds the solution (root) of simple linear equations using the Trial and Error method.`,
    'PERIMETER AND AREA': `• Defines perimeter and calculates the perimeter of closed figures, rectangles 2(l+b), and regular polygons.\n• Solves daily-life fencing and wire-cost problems and finds missing dimensions from perimeter.\n• Estimates the area of irregular plane figures by counting squares on graph paper.\n• Derives and applies area formulas for rectangles (l×b) and squares (side²).\n• Compares areas of different rectangles having the same perimeter and solves tiling/lawn word problems.`,
    'RATIO AND PROPORTION': `• Compares quantities by division (ratio) after converting them to the same units.\n• Expresses ratios in simplest form (a : b) and identifies antecedent, consequent, and equivalent ratios.\n• Divides a given quantity in a given ratio in practical word problems.\n• Defines proportion as equality of two ratios (a : b :: c : d) and verifies proportional pairs.\n• Uses the unitary method to find the value of one unit and then the required number of units.`,
    'SYMMETRY': `• Identifies mirror reflections and line symmetry in everyday objects, nature, and alphabets.\n• Draws vertical, horizontal, and diagonal lines of symmetry for given 2D shapes.\n• Completes symmetric figures across a given dotted line of symmetry.\n• Finds the number of lines of symmetry for kites, rectangles, squares, triangles, rhombuses, hexagons, and circles.`,
    'PRACTICAL GEOMETRY': `• Constructs a line segment of given length using a ruler and compasses.\n• Constructs a circle of given radius/diameter and concentric circles.\n• Constructs the perpendicular bisector of a line segment and perpendicular from an external point.\n• Draws angles using a protractor and constructs a copy of an unknown angle with a compass.\n• Constructs the angle bisector and special angles (60°, 120°, 30°, 90°, 45°, 75°, 15°, 105°) using ruler and compasses.`,
    'UNDERSTANDING 2D & 3D SHAPES': `• Differentiates 2D plane shapes from 3D solid shapes in daily life.\n• Identifies and counts faces, edges, and vertices of cuboids, cubes, prisms, and pyramids.\n• Classifies rolling and sliding solids (cylinder, cone, sphere, hemisphere) by curved/plane surfaces.\n• Identifies polygons from 3 to 8 sides (triangle to octagon) and distinguishes regular from irregular polygons.`,
    // Class VII
    'FRACTIONS DECIMALS AND RATIONAL NUMBERS': `• Classifies proper, improper, and mixed fractions and performs all four operations accurately.\n• Represents decimals in place-value expanded form and converts between smaller and larger metric units.\n• Multiplies and divides decimals by 10, 100, 1000, whole numbers, and other decimals.\n• Defines rational numbers in p/q form (q ≠ 0) and distinguishes them from fractions and integers.\n• Represents rational numbers on the number line and justifies the density property between any two rationals.\n• Solves multi-step daily-life word problems connecting fractions, decimals, and rational numbers.`,
    'SIMPLE EQUATIONS': `• Distinguishes between algebraic expressions, equations, variables, constants, LHS, and RHS.\n• Uses the weighing-balance principle to maintain equality while operating on both sides.\n• Applies transposition rules (+ ↔ −, × ↔ ÷) accurately to solve linear equations in one variable.\n• Translates real-life statements (age, numbers, money, perimeter) into simple equations.\n• Solves equations step by step and verifies solutions by substituting back (LHS = RHS).\n• Evaluates the reasonableness of solutions in practical everyday situations.`,
    'LINES AND ANGLES': `• Identifies and constructs acute, right, obtuse, straight, complementary, and supplementary angles.\n• Differentiates adjacent angles, linear pairs, and vertically opposite angles with neat diagrams.\n• Identifies corresponding, alternate interior/exterior, and co-interior angles formed by a transversal.\n• Uses angle relationships to calculate unknown angles when a transversal intersects parallel lines.\n• Tests and justifies whether two given lines are parallel using transversal angle properties.\n• Observes parallel and intersecting lines in everyday architecture, roads, and surroundings.`,
    'TRIANGLES AND ITS PROPERTIES': `• Classifies triangles systematically based on sides (equilateral, isosceles, scalene) and angles (acute, right, obtuse).\n• Distinguishes between an altitude (perpendicular height) and a median (vertex to midpoint) of a triangle.\n• Applies the Triangle Inequality Property (sum of 2 sides > 3rd side) to test triangle feasibility.\n• Verifies and proves the Angle Sum Property (180°) through paper-folding and parallel-line reasoning.\n• Applies the Exterior Angle Property (exterior ∠ = sum of two opposite interior ∠s) to find unknown angles.\n• Justifies geometric deductions clearly using proper triangle notation and symbols.`,
    'RATIO & APPLICATIONS': `• Solves problems on ratio, proportion (product of means = product of extremes), rate, and unitary method.\n• Recognises and solves direct proportion problems in daily life.\n• Converts fractions and decimals to percentages and calculates percentage increase/decrease.\n• Solves profit, loss, discount, and marked price problems.\n• Calculates simple interest, principal, rate, time, and total amount using I = PTR/100.`,
    'CONGRUENCY OF TRIANGLES': `• Explains congruence through superposition and writes correct vertex correspondence (≅).\n• Identifies corresponding parts of congruent triangles (CPCT).\n• Applies SSS, SAS, ASA, and RHS criteria to test congruence of pairs of triangles.\n• Explains why AAA does not guarantee congruence.`,
    'CONSTRUCTION OF TRIANGLES': `• Understands the five independent measurement conditions (SSS, SAS, ASA, RHS, SSA) for constructing triangles.\n• Explains the Triangle Inequality Property and Angle Sum Property with counter-examples.\n• Constructs triangles accurately using ruler, compass, and protractor with labeled rough sketches.\n• Distinguishes between valid, impossible, unique, and ambiguous (2-triangle) constructions.\n• Solves textbook exercises (9.1 to 9.5) and justifies every step of construction logically.\n• Verifies constructed figures by measuring remaining sides and angles accurately.`,
    'ALGEBRAIC EXPRESSIONS': `• Identifies algebraic/numeric terms, like/unlike terms, and numerical/literal coefficients.\n• Classifies monomials, binomials, trinomials, and multinomials.\n• Finds the degree of monomials, constants (0), and algebraic expressions.\n• Simplifies expressions, writes them in standard form, and evaluates them for given variable values.\n• Adds and subtracts algebraic expressions using both vertical (column) and horizontal (row) methods.`,
    'EXPONENTS': `• Writes repeated multiplication in exponential form (base and exponent) and uses prime factorization.\n• Derives and applies laws of exponents (aᵐ·aⁿ, (aᵐ)ⁿ, aᵐ·bᵐ, aᵐ/aⁿ, a⁰=1, a⁻ⁿ=1/aⁿ).\n• Evaluates terms with negative bases and negative exponents.\n• Expresses very large numbers in standard form (scientific notation).`,
    'QUADRILATERALS': `• Identifies sides, vertices, angles, diagonals, adjacent/opposite parts of a quadrilateral.\n• Differentiates convex and concave quadrilaterals and verifies angle sum = 360°.\n• Classifies trapezium, kite, parallelogram, rhombus, rectangle, and square by their properties.\n• Applies diagonal, side, and angle properties to solve problems.`,
    'AREA & PERIMETER': `• Derives and applies area formulas for parallelogram (bh), triangle (½bh), and rhombus (½ d₁d₂).\n• Calculates circumference of a circle (C = 2πr = πd) and solves wheel-rotation problems.\n• Finds the area of rectangular paths running around fields and crossroads inside parks.`,
    'UNDERSTANDING 3D & 2D SHAPES': `• Identifies and matches 2D nets of cubes, cuboids, cones, and cylinders.\n• Draws oblique sketches and isometric sketches of cubes and cuboids on dot paper.\n• Visualises combined solids, cross-sections (horizontal/vertical cuts), and shadows.`,
    // Class VIII
    'RATIONAL NUMBERS': `• Performs all four operations on rational numbers and finds additive/multiplicative inverses.\n• Verifies closure, commutative, associative, identity, inverse, and distributive properties in Q.\n• Represents rational numbers on the number line and inserts rational numbers between any two (density).\n• Converts between p/q form and terminating / non-terminating recurring decimals.`,
    'LINEAR EQUATIONS IN ONE VARIABLE': `• Distinguishes linear equations in one variable from other equations.\n• Solves equations with variables on one side, both sides, and fractional forms using cross multiplication.\n• Formulates and solves real-life word problems on ages, numbers, coins, discounts, speed, and work.`,
    'CONSTRUCTION OF QUADRILATERALS': `• Explains why 5 independent measurements are needed to construct a unique quadrilateral.\n• Constructs quadrilaterals for SSSSA, SSSSD, SSSDD, SASAA, and SASAS conditions with rough sketches.\n• Uses properties of parallelograms, rectangles, squares, and rhombuses (diagonals) for construction.`,
    'EXPONENTS AND POWERS': `• Defines negative exponents (a⁻ᵐ = 1/aᵐ) and expands decimal numbers using powers of 10.\n• Applies all laws of exponents to integral powers and solves exponential equations.\n• Expresses very large and very small numbers in standard form and compares them.`,
    'COMPARING QUANTITIES USING PROPORTIONS': `• Computes compound ratio and solves percentage increase/decrease problems.\n• Calculates successive discounts, marked price, profit/loss with overhead expenses, VAT, and GST.\n• Derives and applies compound interest formula for annual, half-yearly, and quarterly compounding.\n• Applies compound interest formula to population growth, bacteria count, and depreciation.`,
    'SQUARE ROOTS AND CUBE ROOTS': `• Identifies properties of square numbers, unit-digit patterns, and Pythagorean triplets.\n• Computes square roots by repeated subtraction, prime factorization, and long division (integers & decimals).\n• Estimates square roots of non-perfect squares and cube roots of perfect cubes.\n• Finds cube roots using prime factorization and solves word problems.`,
    'FREQUENCY DISTRIBUTION TABLES AND GRAPHS': `• Calculates arithmetic mean (direct & deviation method), median, and mode.\n• Organises raw data into inclusive/exclusive grouped frequency tables with boundaries and class marks.\n• Prepares less than and greater than cumulative frequency tables.\n• Constructs and interprets histograms (equal & varying widths), frequency polygons, curves, and ogives.`,
    'EXPLORING GEOMETRICAL FIGURES': `• Identifies congruent shapes under flip, rotation, and translation transformations.\n• Tests similarity of polygons and triangles using corresponding angles and side ratios.\n• Constructs dilations of given figures for a specified scale factor.\n• Identifies line, rotational, and point symmetry and designs tessellations.`,
    'AREA OF PLANE FIGURES': `• Derives and applies area formulas for trapezium, general quadrilateral (triangulation), and rhombus.\n• Calculates field areas from a surveyor’s field book by splitting into triangles and trapeziums.\n• Finds areas of composite polygons, circles, concentric rings, arcs, and sectors.`,
    'DIRECT AND INVERSE PROPORTIONS': `• Distinguishes direct proportion (x/y = k) from inverse proportion (xy = k).\n• Solves daily-life problems on cost, shadow length, speed-time, pipes, and work.\n• Applies compound proportion to multi-variable word problems.`,
    'FACTORIZATION': `• Finds common factors of monomials, binomials, and algebraic expressions using prime factorization.\n• Applies the method of grouping terms strategically to factorize four-term polynomials.\n• Uses algebraic identities (a+b)², (a−b)², and (a²−b²) to factorize expressions efficiently.\n• Splits the middle term accurately to factorize quadratic trinomials of the form x² + px + q.\n• Divides monomials and polynomials by simplifying common factors without skipping steps.\n• Identifies and corrects common algebraic factorization errors through logical verification.`,
    'VISUALIZING 3D AND 2D SHAPES': `• Draws 3D objects made of unit cubes on isometric dot sheets and sketches front, side, and top views.\n• Classifies polyhedra vs non-polyhedra, regular vs non-regular polyhedra, prisms, and pyramids.\n• Verifies Euler’s formula (F + V = E + 2) for 3D polyhedra.\n• Recognises net diagrams of cubes, cuboids, pyramids, and Platonic solids.`,
    'SURFACE AREA AND VOLUME CUBE-CUBOID': `• Derives and applies TSA and LSA formulas for cuboids and cubes.\n• Computes volumes of cuboids (lbh) and cubes (a³) and converts between cm³, m³, and litres.\n• Solves real-life problems on packing boxes, painting, bricks, water tanks, and wooden waste.`,
    // Class IX
    'REAL NUMBERS': selectedClass === 'X'
      ? `• Applies Euclid’s Division Algorithm to compute HCF and prove number properties.\n• Uses the Fundamental Theorem of Arithmetic for prime factorisation, LCM, and HCF.\n• Predicts terminating vs non-terminating recurring decimals using 2ⁿ5ᵐ form.\n• Proves irrationality of √2, √3, √5, and combinations by contradiction.\n• Converts between exponential and logarithmic forms and applies product, quotient, and power laws.`
      : `• Reviews rational numbers, inserts rationals by mean method, and identifies terminating/recurring decimals.\n• Locates irrational numbers (√2, √3, √5) on the number line using Pythagoras theorem.\n• Represents real numbers on the number line via successive magnification.\n• Performs operations on surds, rationalises denominators, and applies real-exponent laws.`,
    'POLYNOMIALS AND FACTORISATION': `• Distinguishes polynomials in one variable from algebraic expressions and finds degree & coefficients.\n• Classifies linear, quadratic, cubic, monomial, binomial, and trinomial polynomials.\n• Finds zeroes of polynomials and verifies them.\n• Applies Remainder Theorem and Factor Theorem to factorise quadratic and cubic polynomials.\n• Uses identities (x+y+z)², (x±y)³, and x³+y³+z³−3xyz for expansion and factorisation.`,
    'THE ELEMENTS OF GEOMETRY': `• Traces the historical development of geometry (Sulabha Suthras, Boudhayana, Thales, Euclid).\n• Distinguishes undefined terms, definitions, axioms, postulates, conjectures, and theorems.\n• States Euclid’s five postulates and Play Fair’s axiom.\n• Uses Euclid’s axioms to prove basic geometric propositions and explores non-Euclidean geometry.`,
    'CO-ORDINATE GEOMETRY': `• Describes the Cartesian plane, X/Y axes, origin (0,0), quadrants, abscissa, and ordinate.\n• Identifies signs of coordinates in each quadrant and points on the axes (y=0, x=0).\n• Plots ordered pairs (x, y) accurately and distinguishes (x, y) from (y, x).`,
    'LINEAR EQUATIONS IN TWO VARIABLES': `• Expresses real-life statements as linear equations ax + by + c = 0.\n• Finds multiple solutions (ordered pairs) for a linear equation in two variables.\n• Plots the straight-line graph of a linear equation and reads solutions from it.\n• Writes equations of lines parallel to X-axis (y=k) and Y-axis (x=k).`,
    'TRIANGLES': `• Applies SAS, ASA, AAS, SSS, and RHS congruence criteria with formal logical proofs.\n• Proves properties of isosceles triangles (angles opposite equal sides are equal and converse).\n• Applies triangle inequalities relating unequal sides and angles.`,
    'STATISTICS': selectedClass === 'X'
      ? `• Computes arithmetic mean of grouped data using direct, assumed mean, and step-deviation methods.\n• Calculates mode of grouped data using the modal class formula.\n• Prepares less than/more than cumulative frequency tables and calculates median.\n• Draws both ogive curves and determines the median graphically.`
      : `• Distinguishes primary vs secondary data and constructs ungrouped/grouped frequency tables.\n• Calculates mean (direct & deviation), median, and mode for raw and ungrouped weighted data.\n• Explains how adding/multiplying every observation by a constant affects mean, median, and mode.`,
    'SURFACE AREAS AND VOLUMES': `• Derives and applies CSA, TSA, and volume of right prisms, pyramids, cylinders, cones, spheres, and hemispheres.\n• Solves practical problems on tents, rollers, wells, domes, and melting/recasting.`,
    'AREAS': `• States and proves that parallelograms on the same base and between the same parallels have equal area.\n• Proves that triangles on the same base and between the same parallels have equal area.\n• Applies area theorems to solve geometric proof and calculation problems.`,
    'CIRCLES': `• Defines chord, arc, sector, segment, concentric circles, and cyclic quadrilaterals.\n• Proves equal chords subtend equal angles at the centre and perpendicular from centre bisects the chord.\n• Constructs the circumcircle through three non-collinear points.\n• Proves angle at centre is double the angle on remaining arc and opposite angles of cyclic quadrilateral sum to 180°.`,
    'GEOMETRICAL CONSTRUCTIONS': `• Constructs and logically justifies perpendicular bisector, angle bisector, and 60° angle.\n• Constructs triangles given base, base angle, and sum/difference of other two sides.\n• Constructs triangles given perimeter and two base angles.\n• Constructs a circle segment containing a given chord and inscribed angle.`,
    'PROBABILITY': selectedClass === 'X'
      ? `• Distinguishes experimental and theoretical (classical) probability.\n• Identifies sample space, equally likely, mutually exclusive, elementary, and complementary events.\n• Computes probability for coins, dice, well-shuffled deck of 52 cards, and marbles.\n• Solves daily-life and geometric-area probability problems.`
      : `• Classifies events as certain, more likely, equally likely, less likely, or impossible.\n• Performs random experiments (coins, dice, spinners) and computes empirical probability.\n• Uses P(A) = favourable outcomes / total outcomes and verifies 0 ≤ P(E) ≤ 1.`,
    // Class X
    'SETS': `• Defines well-defined sets and writes them in roster and set-builder forms using ∈ and ∉.\n• Classifies empty, finite, infinite, universal, equal sets, and subsets.\n• Represents set relationships using Venn diagrams.\n• Performs union (∪), intersection (∩), and difference (−) operations and finds cardinality.`,
    'POLYNOMIALS': `• Identifies degree, value, and zeroes of linear, quadratic, and cubic polynomials.\n• Interprets zeroes geometrically as x-intercepts of lines, parabolas, and cubic curves.\n• Verifies relationships between zeroes and coefficients of quadratic and cubic polynomials.\n• Applies the division algorithm to divide polynomials and find remaining zeroes.`,
    'PAIR OF LINEAR EQUATIONS IN TWO VARIABLES': `• Solves pairs of linear equations graphically and identifies intersecting, parallel, and coincident lines.\n• Uses coefficient ratios (a₁/a₂, b₁/b₂, c₁/c₂) to predict consistency and number of solutions.\n• Solves pairs of linear equations algebraically by substitution and elimination methods.\n• Reduces non-linear equations (in 1/x, 1/y) to linear form and solves word problems.`,
    'QUADRATIC EQUATIONS': `• Identifies standard form ax² + bx + c = 0 (a ≠ 0) and models real-life situations.\n• Solves quadratic equations by factorisation, completing the square, and the quadratic formula.\n• Uses the discriminant (b² − 4ac) to determine the nature of roots (distinct, equal, no real roots).`,
    'PROGRESSIONS': `• Identifies arithmetic progressions (A.P.) and finds first term and common difference.\n• Applies aₙ = a + (n−1)d and Sₙ = (n/2)[2a + (n−1)d] to solve numerical and daily-life problems.\n• Identifies geometric progressions (G.P.), finds common ratio, and computes nth term aₙ = arⁿ⁻¹.`,
    'COORDINATE GEOMETRY': `• Derives and applies the distance formula to classify triangles, quadrilaterals, and collinear points.\n• Uses section formula for internal division, midpoint, trisectional points, and centroid of a triangle.\n• Calculates area of triangles using coordinate formula and Heron’s formula.\n• Computes the slope (m = tan θ) of a line joining two points.`,
    'SIMILAR TRIANGLES': `• Distinguishes congruence from similarity and uses scale factors.\n• Proves and applies Basic Proportionality Theorem (Thales Theorem) and its converse.\n• Applies AAA/AA, SSS, and SAS similarity criteria and constructs similar triangles.\n• Proves area ratio theorem and Baudhayana / Pythagoras Theorem with converse.`,
    'TANGENTS AND SECANTS TO A CIRCLE': `• Distinguishes secant and tangent and proves tangent ⊥ radius at point of contact.\n• Proves lengths of tangents from an external point are equal.\n• Constructs a tangent at a point on a circle and a pair of tangents from an external point.\n• Calculates areas of minor and major segments of a circle.`,
    'MENSURATION': `• Calculates CSA, TSA, and volume of combinations of cubes, cuboids, cylinders, cones, spheres, and hemispheres.\n• Solves problems involving conversion/melting and recasting of one solid shape into another.`,
    'TRIGONOMETRY': `• Defines the six trigonometric ratios with respect to an acute angle in a right triangle.\n• Determines exact values of trigonometric ratios for 0°, 30°, 45°, 60°, and 90°.\n• Applies complementary angle identities and fundamental Pythagorean identities to prove equations.`,
    'APPLICATIONS OF TRIGONOMETRY': `• Defines line of sight, angle of elevation, and angle of depression.\n• Draws accurate right-triangle diagrams from word problems.\n• Solves height and distance problems involving one or two right triangles (30°, 45°, 60°).`
  };

  if (specific[n]) return specific[n];

  return `• Connects prior knowledge from earlier classes to define and explain the core ideas of ${chapter.name}.\n• Identifies key terms, mathematical symbols, notations, and patterns introduced in ${chapter.name}.\n• Explains properties, rules, and relationships in ${chapter.name} using concrete examples and visual models.\n• Executes step-by-step procedures, calculations, or constructions accurately without skipping intermediate steps.\n• Solves textbook exercise problems and real-life word problems involving ${chapter.name}.\n• Justifies mathematical statements, checks solutions logically, and presents work neatly with diagrams/tables.`;
}

function getChapterPrerequisites(selectedClass, chapter) {
  const n = chapter.name.toUpperCase();
  if (selectedClass === 'VIII' && n === 'PLAYING WITH NUMBERS') {
    return ['PLACE VALUE (EXPANDED)', 'DIVISIBILITY RULES (2,3,5,10)', 'FACTORS & MULTIPLES', 'PRIME & COMPOSITE', 'ODD & EVEN PATTERNS', 'ALGEBRAIC NOTATION', 'REVERSING DIGITS', 'LOGICAL PUZZLES'];
  }
  const specific = {
    'INTEGERS': ['DIGITS & PLACE VALUE', 'NATURAL NUMBERS', 'WHOLE NUMBERS & ZERO', 'NUMBER LINE READING', 'ASCENDING / DESCENDING', 'COMPARING NUMBERS (<, >)', 'ADDITION & SUBTRACTION', 'MULTIPLICATION & DIVISION'],
    'FRACTIONS DECIMALS AND RATIONAL NUMBERS': ['NATURAL & WHOLE NUMBERS', 'INTEGERS & NUMBER LINE', 'TYPES OF FRACTIONS', 'EQUIVALENT FRACTIONS', 'DECIMAL PLACE VALUE', 'METRIC UNIT CONVERSION', 'BASIC 4 OPERATIONS', 'LCM & HCF'],
    'SIMPLE EQUATIONS': ['VARIABLES & CONSTANTS', 'ALGEBRAIC EXPRESSIONS', 'LIKE & UNLIKE TERMS', 'EQUALITY (=) SYMBOL', 'LHS & RHS MEANING', 'INTEGER SIGN RULES', 'INVERSE OPERATIONS', 'TRIAL & ERROR METHOD'],
    'LINES AND ANGLES': ['POINT, LINE & RAY', 'LINE SEGMENTS', 'TYPES OF ANGLES', 'PROTRACTOR MEASURING', 'PARALLEL LINES', 'INTERSECTING LINES', 'PERPENDICULAR LINES', 'RIGHT ANGLE (90°)'],
    'TRIANGLES AND ITS PROPERTIES': ['LINE SEGMENTS & VERTICES', 'TYPES OF ANGLES', 'PARALLEL & TRANSVERSAL', 'INTERIOR & EXTERIOR', 'LINEAR PAIR (180°)', 'ANGLE MEASURING', 'LENGTH COMPARISON', 'TRIANGLE NOTATION (△)'],
    'CONSTRUCTION OF TRIANGLES': ['LINE SEGMENTS & RAYS', 'TYPES OF ANGLES', 'PROTRACTOR READING', 'COMPASS ARC DRAWING', 'TRIANGLE ELEMENTS', 'CONGRUENCE (SSS/SAS/ASA/RHS)', 'TRIANGLE INEQUALITY', 'ANGLE SUM = 180°'],
    'RATIO & APPLICATIONS': ['FRACTIONS & SIMPLIFICATION', 'DIVISION OF QUANTITIES', 'UNITARY METHOD', 'DECIMAL CONVERSION', 'PERCENTAGE MEANING', 'MULTIPLICATION TABLES', 'PROPORTION BASICS', 'MONEY & INTEREST TERMS'],
    'DATA HANDLING': ['COUNTING & TALLY MARKS', 'ADDITION & DIVISION', 'AVERAGE CONCEPT', 'ASCENDING / DESCENDING', 'BAR GRAPH READING', 'SCALING ON AXIS', 'PICTOGRAPHS', 'DATA INTERPRETATION'],
    'CONGRUENCY OF TRIANGLES': ['TRIANGLE ELEMENTS', 'MEASURING SEGMENTS', 'MEASURING ANGLES', 'OVERLAPPING SHAPES', 'CORRESPONDING PARTS', 'RIGHT ANGLES (90°)', 'ISOSCELES TRIANGLES', 'SYMBOL NOTATION (≅)'],
    'ALGEBRAIC EXPRESSIONS': ['CONSTANTS & VARIABLES', 'ARITHMETIC OPERATIONS', 'POWERS & EXPONENTS', 'SIMPLE EQUATIONS', 'DISTRIBUTIVE LAW', 'INTEGER SIGN RULES', 'NUMBER PATTERNS', 'GROUPING BRACKETS'],
    'EXPONENTS': ['REPEATED MULTIPLICATION', 'PRIME FACTORIZATION', 'PLACE VALUE (10, 100)', 'INTEGER SIGN RULES', 'SQUARES & CUBES BASICS', 'FRACTION MULTIPLICATION', 'FACTOR TREES', 'EXPANDED NOTATION'],
    'QUADRILATERALS': ['TRIANGLES & POLYGONS', 'ANGLE SUM OF TRIANGLE', 'PARALLEL & PERPENDICULAR', 'ADJACENT & OPPOSITE', 'DIAGONAL MEANING', 'TYPES OF ANGLES', 'MEASURING SIDES', 'SYMMETRY BASICS'],
    'AREA & PERIMETER': ['LENGTH & BREADTH UNITS', 'RECTANGLE & SQUARE', 'UNIT CONVERSION (cm/m)', 'MULTIPLICATION & ADDITION', 'GRAPH GRID COUNTING', 'TRIANGLE BASE & HEIGHT', 'PARALLELOGRAM SHAPE', 'CIRCLE RADIUS & π'],
    'LINEAR EQUATIONS IN ONE VARIABLE': ['VARIABLES & CONSTANTS', 'ALGEBRAIC EXPRESSIONS', 'BALANCE PRINCIPLE', 'TRANSPOSING RULES', 'FRACTION OPERATIONS', 'INTEGER SIGN RULES', 'BODMAS / BRACKETS', 'WORD-TO-MATH TRANSLATION'],
    'CONSTRUCTION OF QUADRILATERALS': ['TRIANGLE CONSTRUCTIONS', 'QUADRILATERAL PROPERTIES', 'DIAGONAL CONCEPTS', 'RULER & COMPASS SKILLS', 'PROTRACTOR PRECISION', 'PARALLEL LINE DRAWING', 'ANGLE SUM = 360°', 'ROUGH SKETCHING'],
    'FACTORIZATION': ['PRIME FACTORIZATION', 'HCF / COMMON FACTORS', 'DISTRIBUTIVE PROPERTY', 'ALGEBRAIC MULTIPLICATION', 'ALGEBRAIC IDENTITIES', 'INTEGER SIGN RULES', 'LIKE & UNLIKE TERMS', 'SPLITTING NUMBERS'],
    'KNOWING OUR NUMBERS': ['DIGITS (0–9)', 'COUNTING NUMBERS', 'PLACE VALUE (ONES–THOUSANDS)', 'COMPARING NUMBERS', 'ASCENDING / DESCENDING', 'ESTIMATION & ROUNDING', 'ROMAN SYMBOLS BASICS', 'ADDITION & SUBTRACTION'],
    'WHOLE NUMBERS': ['NATURAL NUMBERS', 'ZERO CONCEPT', 'NUMBER LINE READING', 'SUCCESSOR & PREDECESSOR', 'BASIC 4 OPERATIONS', 'NUMBER PATTERNS', 'MENTAL ADDITION', 'SHAPES WITH DOTS'],
    'PLAYING WITH NUMBERS': ['MULTIPLICATION TABLES', 'DIVISION & REMAINDER', 'ODD & EVEN NUMBERS', 'FACTORS MEANING', 'MULTIPLES MEANING', 'SKIP COUNTING', 'MENTAL ARITHMETIC', 'EQUAL GROUPING'],
    'BASIC GEOMETRICAL IDEAS': ['DOTS & MARKS', 'STRAIGHT & CURVED LINES', 'FLAT SURFACES', 'EVERYDAY SHAPES', 'OPEN & CLOSED FIGURES', 'DRAWING WITH RULER', 'COUNTING SIDES/CORNERS', 'SPATIAL AWARENESS'],
    'MEASURES OF LINES AND ANGLES': ['LINE SEGMENTS & RAYS', 'RULER GRADUATIONS (cm/mm)', 'SHARP & BLUNT CORNERS', 'CLOCK HANDS ROTATION', 'DIRECTIONS (N, S, E, W)', 'COMPARING LENGTHS', 'ESTIMATING SIZES', 'TRACING SHAPES'],
    'FRACTIONS & DECIMALS': ['EQUAL SHARING', 'WHOLE & PARTS', 'BASIC DIVISION', 'PLACE VALUE (TENS/ONES)', 'MONEY (RUPEES & PAISE)', 'LENGTH (cm & m)', 'WEIGHT (g & kg)', 'NUMBER LINE BASICS'],
    'INTRODUCTION TO ALGEBRA': ['ARITHMETIC OPERATIONS', 'MATCHSTICK PATTERNS', 'MISSING NUMBER BOXES', 'PERIMETER FORMULAS', 'COMMUTATIVE PROPERTY', 'SIMPLE WORD PROBLEMS', 'NUMBER SEQUENCES', 'SYMBOLS (+, −, ×, ÷)'],
    'PERIMETER AND AREA': ['LENGTH & BREADTH', 'BOUNDARY CONCEPT', 'MEASURING WITH RULER', 'COUNTING SQUARES', 'SQUARE & RECTANGLE', 'ADDITION & MULTIPLICATION', 'UNIT CONVERSION (cm/m)', 'CLOSED FIGURES'],
    'RATIO AND PROPORTION': ['COMPARING QUANTITIES', 'FRACTION SIMPLIFICATION', 'DIVISION & HCF', 'MULTIPLICATION TABLES', 'UNITARY METHOD BASICS', 'EQUIVALENT FRACTIONS', 'MEASURING UNITS', 'WORD PROBLEM READING'],
    'SYMMETRY': ['FOLDING PAPER HALVES', 'MIRROR REFLECTIONS', 'ALPHABET SHAPES', 'BASIC 2D SHAPES', 'MATCHING CORNERS', 'RULER DRAWING', 'NATURE PATTERNS', 'VISUAL BALANCE'],
    'PRACTICAL GEOMETRY': ['RULER & COMPASS GRIP', 'LINE SEGMENT DRAWING', 'TYPES OF ANGLES', 'PROTRACTOR READING', 'CIRCLE RADIUS/DIAMETER', 'PERPENDICULAR CONCEPT', 'PENCIL PRECISION', 'FOLLOWING STEPS'],
    'UNDERSTANDING 2D & 3D SHAPES': ['FLAT VS SOLID OBJECTS', 'SQUARE, CIRCLE, TRIANGLE', 'BOX, BALL, CONE EXAMPLES', 'COUNTING CORNERS/EDGES', 'SHADOW OBSERVATION', 'PAPER FOLDING', 'SPATIAL VISUALIZATION', 'EVERYDAY PACKAGING'],
    'RATIONAL NUMBERS': ['NATURAL, WHOLE & INTEGERS', 'FRACTIONS & EQUIVALENCE', 'NUMBER LINE REPRESENTATION', 'LCM & HCF', 'BASIC 4 OPERATIONS', 'SIGN RULES (+, −)', 'RECIPROCAL CONCEPT', 'DISTRIBUTIVE LAW'],
    'EXPONENTS AND POWERS': ['REPEATED MULTIPLICATION', 'PRIME FACTORIZATION', 'LAWS OF EXPONENTS (VII)', 'PLACE VALUE (POWERS OF 10)', 'NEGATIVE NUMBERS', 'RECIPROCAL / FRACTIONS', 'LARGE NUMBER READING', 'DECIMAL SHIFTING'],
    'COMPARING QUANTITIES USING PROPORTIONS': ['RATIO & PROPORTION', 'FRACTION TO PERCENTAGE', 'DECIMAL CONVERSION', 'UNITARY METHOD', 'PROFIT & LOSS BASICS', 'SIMPLE INTEREST FORMULA', 'DISCOUNT CONCEPT', 'COMMERCIAL BILLS'],
    'SQUARE ROOTS AND CUBE ROOTS': ['MULTIPLICATION TABLES', 'PRIME FACTORIZATION', 'EXPONENTS (SQUARES/CUBES)', 'EVEN & ODD NUMBERS', 'LONG DIVISION METHOD', 'PLACE VALUE PAIRING', 'AREA OF SQUARE', 'VOLUME OF CUBE'],
    'FREQUENCY DISTRIBUTION TABLES AND GRAPHS': ['TALLY MARKS & COUNTING', 'MEAN, MEDIAN, MODE', 'BAR GRAPHS', 'RANGE OF DATA', 'SCALING ON AXES', 'CLASS INTERVALS BASICS', 'PERCENTAGE & ANGLES', 'DATA INTERPRETATION'],
    'EXPLORING GEOMETRICAL FIGURES': ['CONGRUENCY OF TRIANGLES', 'SIMILAR SHAPES BASICS', 'REFLECTION & ROTATION', 'LINE SYMMETRY', 'PARALLEL & TRANSVERSAL', 'GRAPH GRID PLOTTING', 'RATIO & PROPORTION', 'ANGLE PROPERTIES'],
    'AREA OF PLANE FIGURES': ['AREA OF SQUARE/RECTANGLE', 'AREA OF TRIANGLE', 'AREA OF PARALLELOGRAM', 'CIRCLE AREA & π', 'PYTHAGORAS THEOREM', 'UNIT CONVERSION', 'DECOMPOSING SHAPES', 'DECIMAL MULTIPLICATION'],
    'DIRECT AND INVERSE PROPORTIONS': ['RATIO & EQUIVALENCE', 'UNITARY METHOD', 'MULTIPLICATION & DIVISION', 'FRACTION SIMPLIFICATION', 'SPEED-DISTANCE-TIME', 'TABULAR PATTERNS', 'REAL-LIFE SCALING', 'CHECKING REASONABLENESS'],
    'VISUALIZING 3D AND 2D SHAPES': ['FACES, EDGES, VERTICES', 'NET DIAGRAMS', 'SYMMETRY & POLYGONS', 'TOP/FRONT/SIDE VIEWS', 'SHAPES OF PRISMS/PYRAMIDS', 'SPATIAL IMAGINATION', 'COUNTING BLOCKS', 'DRAWING ON DOT PAPER'],
    'SURFACE AREA AND VOLUME CUBE-CUBOID': ['AREA OF RECTANGLE/SQUARE', 'PERIMETER & DIMENSIONS', 'UNIT CONVERSION (cm/m/L)', 'NETS OF CUBE & CUBOID', 'MULTIPLICATION OF 3 NUMBERS', 'SQUARE & CUBE UNITS', 'FACES & EDGES COUNT', 'WORD PROBLEM SOLVING'],
    'REAL NUMBERS': ['RATIONAL & IRRATIONAL', 'NUMBER LINE & DENSITY', 'SQUARE ROOTS', 'PRIME FACTORIZATION', 'DECIMAL EXPANSIONS', 'LAWS OF EXPONENTS', 'EUCLID DIVISION BASICS', 'HCF & LCM'],
    'POLYNOMIALS AND FACTORISATION': ['ALGEBRAIC EXPRESSIONS', 'EXPONENTS & DEGREE', 'LIKE & UNLIKE TERMS', 'ALGEBRAIC IDENTITIES', 'FACTORIZATION (VIII)', 'SUBSTITUTION VALUES', 'LONG DIVISION', 'INTEGER SIGN RULES'],
    'THE ELEMENTS OF GEOMETRY': ['POINT, LINE & PLANE', 'PARALLEL & INTERSECTING', 'ANGLE DEFINITIONS', 'CIRCLE & RADIUS', 'AXIOMATIC THINKING', 'RIGHT ANGLES (90°)', 'LINE SEGMENTS', 'LOGICAL DEDUCTION'],
    'CO-ORDINATE GEOMETRY': ['NUMBER LINE (X & Y)', 'INTEGERS (+ AND −)', 'PERPENDICULAR LINES', 'GRAPH GRID READING', 'QUADRANT DIRECTIONS', 'PLOTTING POINTS', 'ORDER OF PAIRS', 'DISTANCE ESTIMATION'],
    'COORDINATE GEOMETRY': ['CARTESIAN PLANE (X, Y)', 'PLOTTING ORDERED PAIRS', 'PYTHAGORAS THEOREM', 'SECTION / RATIO BASICS', 'MIDPOINT CONCEPT', 'AREA OF TRIANGLE', 'HERON’S FORMULA BASICS', 'SLOPE INTUITION'],
    'LINEAR EQUATIONS IN TWO VARIABLES': ['LINEAR EQUATION (1 VAR)', 'TRANSPOSING RULES', 'COORDINATE PLANE', 'PLOTTING ORDERED PAIRS', 'TABLE OF VALUES', 'SUBSTITUTION METHOD', 'INTEGER OPERATIONS', 'GRAPH SCALING'],
    'PAIR OF LINEAR EQUATIONS IN TWO VARIABLES': ['LINEAR EQN IN 2 VARIABLES', 'GRAPHING STRAIGHT LINES', 'SUBSTITUTION OF VALUES', 'LCM & ELIMINATION', 'RATIO COMPARISON', 'COORDINATE PLANE', 'WORD PROBLEM FORMING', 'FRACTION SIMPLIFICATION'],
    'SETS': ['GROUPING & CLASSIFICATION', 'NUMBER SYSTEMS (N, W, Z, Q)', 'PRIME & EVEN NUMBERS', 'FACTORS & MULTIPLES', 'VENN-LIKE DIAGRAMS', 'LISTING ELEMENTS', 'SYMBOLS (<, >, ≤, ≥)', 'LOGICAL STATEMENTS'],
    'POLYNOMIALS': ['POLYNOMIALS (CLASS IX)', 'DEGREE & ZEROES', 'FACTORIZATION (SPLITTING)', 'REMAINDER & FACTOR THM', 'GRAPHING PARABOLAS', 'QUADRATIC EQUATIONS', 'DIVISION ALGORITHM', 'INTEGER SIGN RULES'],
    'QUADRATIC EQUATIONS': ['LINEAR EQUATIONS', 'POLYNOMIALS & ZEROES', 'FACTORIZATION (SPLITTING)', 'SQUARE ROOTS', 'ALGEBRAIC IDENTITIES', 'TRANSPOSING TERMS', 'FRACTION SIMPLIFICATION', 'WORD PROBLEM FORMING'],
    'PROGRESSIONS': ['NUMBER PATTERNS', 'EVEN/ODD/MULTIPLES', 'INTEGERS & DIFFERENCE', 'ALGEBRAIC SUBSTITUTION', 'LINEAR EQUATIONS', 'SUM OF NUMBERS', 'RATIO & EXPONENTS', 'LOGICAL SEQUENCES'],
    'SIMILAR TRIANGLES': ['CONGRUENCY (SSS/SAS/ASA)', 'RATIO & PROPORTION', 'PARALLEL & TRANSVERSAL', 'ANGLE SUM = 180°', 'CORRESPONDING PARTS', 'PYTHAGORAS THEOREM', 'SCALING FIGURES', 'BASIC PROPORTIONALITY'],
    'TANGENTS AND SECANTS TO A CIRCLE': ['CIRCLE RADIUS & DIAMETER', 'CHORD PROPERTIES', 'PYTHAGORAS THEOREM', 'PERPENDICULAR (90°)', 'ANGLE IN SEMICIRCLE', 'AREA OF SECTOR BASICS', 'CONGRUENT TRIANGLES', 'LINE-CIRCLE INTERSECTION'],
    'MENSURATION': ['SURFACE AREA (CUBE/CUBOID)', 'VOLUME FORMULAS', 'CIRCLE AREA & π', 'CYLINDER/CONE/SPHERE', 'PYTHAGORAS (SLANT HEIGHT)', 'UNIT CONVERSION', 'DECIMAL CALCULATION', 'COMBINING 3D SOLIDS'],
    'TRIGONOMETRY': ['RIGHT-ANGLED TRIANGLES', 'HYPOTENUSE, OPP, ADJ', 'PYTHAGORAS THEOREM', 'RATIO & FRACTIONS', 'SQUARE ROOTS & RATIONALIZING', 'ALGEBRAIC IDENTITIES', 'SPECIAL ANGLES (30°,45°,60°)', 'RECIPROCAL CONCEPT'],
    'APPLICATIONS OF TRIGONOMETRY': ['TRIGONOMETRIC RATIOS', 'STANDARD ANGLE VALUES', 'RIGHT-ANGLED SKETCHES', 'PARALLEL LINES (ALT ∠)', 'HEIGHT & DISTANCE TERMS', 'DECIMAL MULTIPLICATION', '√2 AND √3 APPROX VALUES', 'ANGLE ESTIMATION'],
    'PROBABILITY': ['FRACTIONS & DECIMALS', 'PERCENTAGE CONVERSION', 'RATIO & EQUALLY LIKELY', 'COIN, DICE & CARDS', 'COUNTING OUTCOMES', 'COMPLEMENTARY IDEA', 'DATA INTERPRETATION', 'SIMPLIFYING FRACTIONS'],
    'STATISTICS': ['MEAN, MEDIAN, MODE', 'FREQUENCY TABLES', 'CLASS INTERVALS', 'CUMULATIVE COUNTING', 'BAR GRAPHS & HISTOGRAMS', 'GRAPH PLOTTING', 'DECIMAL OPERATIONS', 'DATA ANALYSIS'],
    'TRIANGLES': ['CONGRUENCY (SSS/SAS/ASA/RHS)', 'ISOSCELES TRIANGLE', 'ANGLE SUM = 180°', 'EXTERIOR ANGLE PROPERTY', 'TRIANGLE INEQUALITY', 'PARALLEL & TRANSVERSAL', 'CPCT CONCEPT', 'LOGICAL PROOFS'],
    'CIRCLES': ['RADIUS, DIAMETER, CHORD', 'ARC, SECTOR, SEGMENT', 'PERPENDICULAR BISECTOR', 'CONGRUENT TRIANGLES', 'ANGLE SUM OF TRIANGLE', 'ISOSCELES PROPERTIES', 'CYCLIC POINTS IDEA', 'COMPASS CONSTRUCTION'],
    'GEOMETRICAL CONSTRUCTIONS': ['RULER & COMPASS SKILLS', 'PERPENDICULAR BISECTOR', 'ANGLE BISECTOR', '60° & 90° ANGLES', 'TRIANGLE CONGRUENCE', 'ISOSCELES PROPERTIES', 'ARC INTERSECTION', 'ANGLE SUM = 180°'],
    'AREAS': ['AREA OF RECTANGLE/SQUARE', 'AREA OF PARALLELOGRAM', 'AREA OF TRIANGLE', 'PARALLEL LINES', 'CONGRUENT TRIANGLES', 'TRAPEZIUM & RHOMBUS', 'ALTITUDE CONCEPT', 'GRAPH GRID COUNTING'],
    'SURFACE AREAS AND VOLUMES': ['AREA OF RECTANGLE/CIRCLE', 'PERIMETER & CIRCUMFERENCE', 'CUBE & CUBOID (VIII)', 'NET DIAGRAMS', 'PYTHAGORAS (SLANT HEIGHT)', 'UNIT CONVERSION (cm³/L)', 'π = 22/7 OR 3.14', '3D VISUALIZATION']
  };

  if (specific[n]) return specific[n];

  return [
    `CLASS ${selectedClass === 'VI' ? 'V' : 'PREVIOUS'} BASICS`,
    'NUMBER SYSTEM & ZERO',
    'BASIC OPERATIONS (+, −, ×, ÷)',
    'MATHEMATICAL SYMBOLS',
    `KEY TERMS OF ${chapter.name.split(' ')[0]}`,
    'DIAGRAM & TABLE READING',
    'WORD PROBLEM TRANSLATION',
    'ESTIMATION & CHECKING'
  ];
}

// ============================================================
// CONCEPT MAP BRANCHES (Uses textbook-exact sub-topics!)
// ============================================================
function getRecommendedConceptMapType(chapter) {
  const n = (chapter?.name || '').toUpperCase();
  if (
    n.includes('PLAYING WITH NUMBERS') ||
    n.includes('FACTOR') ||
    n.includes('SQUARE ROOTS') ||
    n.includes('CONSTRUCTION') ||
    n.includes('EQUATIONS') ||
    n.includes('EXPONENTS') ||
    n.includes('TRIGONOMETRY')
  ) {
    return 'flowchart';
  }
  if (
    n.includes('FRACTIONS') ||
    n.includes('TRIANGLES') ||
    n.includes('QUADRILATERALS') ||
    n.includes('2D & 3D') ||
    n.includes('3D AND 2D') ||
    n.includes('SYMMETRY') ||
    n.includes('SETS') ||
    n.includes('EXPLORING GEOMETRICAL')
  ) {
    return 'classification';
  }
  if (
    n.includes('NUMBERS') ||
    n.includes('INTEGERS') ||
    n.includes('ALGEBRA') ||
    n.includes('GEOMETRICAL IDEAS') ||
    n.includes('LINES AND ANGLES') ||
    n.includes('POLYNOMIALS') ||
    n.includes('CO-ORDINATE') ||
    n.includes('COORDINATE') ||
    n.includes('ELEMENTS OF GEOMETRY') ||
    n.includes('CIRCLES')
  ) {
    return 'hierarchical';
  }
  return 'radial';
}

function getConceptMapBranches(selectedClass, chapter) {
  const subs = (TEXTBOOK_SUBTOPICS[selectedClass] && TEXTBOOK_SUBTOPICS[selectedClass][chapter.unitNo]) || [];
  const palette = [
    { color: '#2563eb', bg: '#eff6ff' },
    { color: '#0d9488', bg: '#f0fdfa' },
    { color: '#7c3aed', bg: '#f5f3ff' },
    { color: '#d97706', bg: '#fffbeb' },
    { color: '#e11d48', bg: '#fff1f2' }
  ];

  if (subs.length > 0) {
    // Show up to 5 textbook-aligned branches
    return subs.slice(0, 5).map((sub, i) => ({
      title: sub.split('(')[0].trim(),
      subtitle: `Section ${i + 1}`,
      color: palette[i % palette.length].color,
      bg: palette[i % palette.length].bg,
      items: [
        sub.includes('(') ? sub.slice(sub.indexOf('(') + 1).replace(')', '') : `Core idea & definitions`,
        `Textbook examples & Do/Try This`,
        `Exercise problems & verification`
      ]
    }));
  }

  return [
    { title: 'Introduction & Prerequisites', subtitle: 'Foundation', color: '#2563eb', bg: '#eff6ff', items: ['Recall prior concepts', `Real-life relevance of ${chapter.name}`, 'Key symbols & terminology'] },
    { title: 'Core Concepts & Properties', subtitle: 'Concepts', color: '#0d9488', bg: '#f0fdfa', items: ['Definitions & rules', 'Visual/diagrammatic models', 'Step-by-step procedures'] },
    { title: 'Worked Examples & Practice', subtitle: 'Guided', color: '#7c3aed', bg: '#f5f3ff', items: ['Textbook examples', 'Step-by-step solutions', 'Verification of answers'] },
    { title: 'Applications & Word Problems', subtitle: 'Daily Life', color: '#d97706', bg: '#fffbeb', items: ['Contextual problem solving', 'Translating statements', 'Logical reasoning'] },
    { title: 'Revision & Assessment', subtitle: 'Looking Back', color: '#e11d48', bg: '#fff1f2', items: ['Recapitulation quiz', 'Error analysis', 'Chapter review table'] }
  ];
}

// ============================================================
// BUILD PERIOD DISTRIBUTION TABLE (Uses textbook-exact sub-topics!)
// ============================================================
function buildDistribution(selectedClass, chapter, totalPeriods) {
  if (selectedClass === 'VII' && chapter.unitNo === 9 && totalPeriods === 12) {
    return [
      { subtopic: '9.0 Introduction & Independent Measurements', periods: 1 },
      { subtopic: '9.1 Construction with Three Sides (SSS) & Triangle Inequality', periods: 2 },
      { subtopic: '9.2 Two Sides & Included Angle (SAS)', periods: 2 },
      { subtopic: '9.3 Two Angles & Included Side (ASA)', periods: 2 },
      { subtopic: '9.4 Right-Angled Triangle (RHS)', periods: 2 },
      { subtopic: '9.5 Two Sides & Non-Included Angle (SSA)', periods: 2 },
      { subtopic: 'Comprehensive Mixed Constructions & Looking Back', periods: 1 }
    ];
  }

  const subs = (TEXTBOOK_SUBTOPICS[selectedClass] && TEXTBOOK_SUBTOPICS[selectedClass][chapter.unitNo]) || [];
  if (subs.length > 0) {
    const count = Math.min(subs.length, totalPeriods);
    const base = Math.floor(totalPeriods / count);
    let rem = totalPeriods - base * count;
    return subs.slice(0, count).map((sub) => {
      const add = rem > 0 ? 1 : 0;
      rem -= add;
      return { subtopic: sub, periods: base + add };
    });
  }

  const p1 = totalPeriods >= 1 ? 1 : 0;
  const pRev = totalPeriods >= 2 ? 1 : 0;
  const rem = Math.max(0, totalPeriods - p1 - pRev);
  const pCore = Math.ceil(rem * 0.45);
  const pEx = Math.floor(rem * 0.35);
  const pApp = Math.max(0, rem - pCore - pEx);
  const rows = [];
  if (p1 > 0) rows.push({ subtopic: `Introduction & Prerequisites – ${chapter.name}`, periods: p1 });
  if (pCore > 0) rows.push({ subtopic: 'Core Concepts, Definitions & Properties', periods: pCore });
  if (pEx > 0) rows.push({ subtopic: 'Guided Textbook Examples & Problem Solving', periods: pEx });
  if (pApp > 0) rows.push({ subtopic: 'Daily-Life Applications & Word Problems', periods: pApp });
  if (pRev > 0) rows.push({ subtopic: 'Revision, Assessment & Looking Back', periods: pRev });
  return rows;
}

// ============================================================
// EXACT 12 PERIOD PLANS FOR CLASS VII CH 9 (from uploaded PDF)
// ============================================================
const CH9_12_PERIODS = [
  {
    period: 1,
    focus: '9.0 Introduction & Independent Measurements',
    intro: 'Triangles are the most rigid and stable geometric shapes used in bridges, roof trusses, towers, and architectural frameworks. To build accurate physical models or blueprints, engineers construct triangles from exact measurements rather than freehand drawings.',
    prerequisites: 'Identifying six elements of a triangle (3 sides, 3 angles); congruence criteria (SSS, SAS, ASA, RHS); reading ruler and protractor scales accurately.',
    keyConcepts: 'Triangle, congruence, independent measurements, included angle, included side, hypotenuse, rough sketch. Core Rule: Exactly 3 independent measurements (at least one side) determine a unique triangle.',
    pedagogy: 'Straw & Strip Exploration: Pairs fix three sides (SSS), two sides + included angle (SAS), and only three angles (AAA). Students discover AAA yields similar triangles of different sizes while SSS/SAS/ASA/RHS lock a single rigid shape.',
    problemSolving: 'Classification Task: (a) AB=5cm, BC=6cm, CA=7cm (Yes, SSS); (b) ∠A=60°, ∠B=70°, ∠C=50° (No, only angles given); (c) PQ=4cm, QR=5cm, ∠Q=50° (Yes, SAS).',
    activity: 'Students draw and label rough sketches in notebooks for four hypothetical triangles representing SSS, SAS, ASA, and RHS conditions.',
    assessment: '1. How many independent measurements are needed to construct a triangle? (Three)\n2. List the five situations from Section 9.0.\n3. Why is a rough sketch mandatory first?',
    homework: '1. List all five conditions required to construct a triangle (Section 9.0).\n2. Draw labeled rough sketches for △XYZ (6, 5, 4 cm) and △DEF (DE=5cm, ∠E=65°, EF=7cm).',
    reflection: 'Students actively distinguished between rigid and flexible shapes during the strip exploration activity.'
  },
  {
    period: 2,
    focus: '9.1 Construction with Three Sides (SSS) - Part 1 (Example 1)',
    intro: 'When land surveyors measure a triangular plot using only a measuring tape, they obtain the lengths of all three boundary sides without measuring angles. SSS construction reproduces exact triangular shapes using a ruler and compass.',
    prerequisites: 'Drawing line segments with a ruler; setting a compass to exact radius; drawing clean single-stroke intersecting arcs.',
    keyConcepts: 'Base line segment, compass radius, intersecting arcs, vertex, SSS construction. Every point on an arc of radius r centered at Q lies at distance r from Q.',
    pedagogy: 'Visual Demonstration & Peer Verification: Teacher constructs Example 1 step-by-step on the board. Students complete Do This (1) taking PQ=4cm as base and overlay tracing paper to verify congruence.',
    problemSolving: 'Example 1: Construct △PQR with PQ=4cm, QR=5cm, RP=7cm.\nStep 1: Draw rough sketch.\nStep 2: Draw base QR=5cm.\nStep 3: Center Q, radius 4cm, draw arc.\nStep 4: Center R, radius 7cm, intersect first arc at P.\nStep 5: Join PQ and PR.',
    activity: 'Do This (2): Pairs construct △PET (4.5, 5.4, 6.5 cm) and △ABC (5.4, 4.5, 6.5 cm), cut out and superimpose to confirm △PET ≅ △CBA.',
    assessment: '1. Does choosing a different base change congruence?\n2. What does the intersection point of the two arcs represent?',
    homework: '1. Re-construct Example 1 taking RP=7cm as base.\n2. Solve Exercise 9.1 Q1: △ABC with AB=5.5cm, BC=6.5cm, CA=7.5cm.',
    reflection: 'Most students mastered compass grip; a few needed support keeping the needle firmly anchored.'
  },
  {
    period: 3,
    focus: '9.1 SSS Practice & Triangle Inequality Property (Exercise 9.1)',
    intro: 'Not every trio of line segments can close up to form a triangle. Understanding when SSS succeeds or fails connects geometry to the Triangle Inequality Property.',
    prerequisites: 'Adding two decimal/whole lengths and comparing with the third length; classifying triangles by sides; measuring angles with a protractor.',
    keyConcepts: 'Equilateral, isosceles, scalene, degenerate triangle, non-intersecting arcs. Property: In any triangle, a + b > c.',
    pedagogy: 'Inquiry ("Try This" – Sushanth & Srija): Students attempt △XYZ with 2cm, 8cm, 4cm and observe arcs fall short (2+4=6 < 8). In Ex 9.1 Q5 (4, 7, 3 cm), arcs meet on the flat segment (4+3=7).',
    problemSolving: 'Exercise 9.1 Q4: Construct △XYZ with XY=6cm, YZ=8cm, ZX=10cm. Draw base ZX=10cm, arcs 6cm and 8cm meeting at Y. Measure ∠Y = 90° (right-angled scalene triangle since 6²+8²=10²).',
    activity: 'Guided solve of Ex 9.1 Q2 (△NIB: 5.6, 6, 6 cm), Q3 (equilateral △APE: 6.5 cm), and Q6 (△PEN: 4, 5, 3 cm with full circles yielding two intersection points).',
    assessment: '1. Why could Sushanth not draw △XYZ (2, 8, 4 cm)?\n2. Drawing full circles in SSS yields how many intersection points?',
    homework: '1. Complete Ex 9.1 (Q2–Q6) neatly.\n2. Test feasibility using Triangle Inequality: (a) 3, 4, 8; (b) 5, 5, 9; (c) 4.5, 3.5, 8.',
    reflection: 'Hands-on failed arc drawing made the Triangle Inequality Property unforgettable.'
  },
  {
    period: 4,
    focus: '9.2 Two Sides & Included Angle (SAS) - Part 1 (Example 2)',
    intro: 'When two paths meet at a known corner angle and extend to fixed distances, the triangle is determined by two sides and the included angle (SAS).',
    prerequisites: 'Using a protractor accurately to construct acute/obtuse rays; cutting off a segment of given length using a compass.',
    keyConcepts: 'Included angle, ray, protractor baseline, center mark, SAS construction. The given angle must lie between the two given sides.',
    pedagogy: 'Protractor Scale-Reading Drill: 3-minute check to prevent reading 130° instead of 50° by asking students whether 50° is acute or obtuse before marking.',
    problemSolving: 'Example 2: Construct △ABC with AB=4cm, BC=5cm, ∠B=50°.\nStep 1: Rough sketch.\nStep 2: Draw AB=4cm.\nStep 3: At B, draw ray BX making ∠ABX=50°.\nStep 4: Center B, radius 5cm, cut BX at C.\nStep 5: Join AC.',
    activity: 'Students construct Example 2 twice: first with AB=4cm as base, second with BC=5cm as base.',
    assessment: '1. If AB and BC are given, which is the included angle? (∠B)\n2. Why use a compass instead of a ruler to mark 5cm on ray BX?',
    homework: '1. Construct △PQR: PQ=5.5cm, ∠Q=65°, QR=4.5cm.\n2. Construct △LMN: LM=6cm, ∠M=110°, MN=5cm with all 5 steps.',
    reflection: 'Quick acute/obtuse self-check dramatically reduced protractor scale errors.'
  },
  {
    period: 5,
    focus: '9.2 Applying SAS Constructions (Exercise 9.2)',
    intro: 'Applying SAS across acute, right, and obtuse included angles reveals how equal sides around 60° or 90° create equilateral and right-angled triangles.',
    prerequisites: 'Constructing 45°, 60°, 90°, 100° angles with a protractor; measuring remaining sides and angles.',
    keyConcepts: 'Equilateral triangle, obtuse-angled isosceles triangle, right-angled triangle. An isosceles triangle with 60° vertex angle is equilateral.',
    pedagogy: 'Predict-Construct-Verify: Before Ex 9.2 Q1 (CA=AR=8cm, ∠A=60°), students predict CR and ∠C, ∠R, then construct and verify using angle-sum property.',
    problemSolving: 'Ex 9.2 Q3: Construct △PQR with ∠R=100°, QR=RP=5.4cm. Base QR=5.4cm, ray RX at 100° from R, arc 5.4cm cutting RX at P, join PQ.',
    activity: 'Individual work on Ex 9.2 Q1 (△CAR), Q2 (△ABC: 5cm, 45°, 6cm), Q4 (△TEN: 3cm, 90°, 4cm, verifying TN=5cm).',
    assessment: '1. What kind of triangle is △CAR (Q1)?\n2. What is TN in △TEN (Q4)? (5 cm)',
    homework: '1. Complete all 4 questions of Ex 9.2 with rough sketches.\n2. Construct isosceles right △XYZ (∠Y=90°, XY=YZ=5.5cm).',
    reflection: 'Predict-construct-verify built strong connections between construction and properties.'
  },
  {
    period: 6,
    focus: '9.3 Two Angles & Included Side (ASA) - Part 1 (Example 3)',
    intro: 'In navigation and coastal triangulation, observers at two known stations measure angles toward a landmark. Knowing distance between stations (included side) and two angles (ASA) locates the third vertex.',
    prerequisites: 'Drawing angles at both endpoints of a segment (left & right); adding two angles and comparing with 180°.',
    keyConcepts: 'Included side, intersecting rays, Angle Sum Property (∠A+∠B+∠C=180°). Sum of the two given angles must be < 180°.',
    pedagogy: 'Discovery via Non-Intersecting Rays ("Try This"): Attempt constructing a triangle with 105° and 95° on a segment. Rays diverge because 105°+95°=200° > 180°.',
    problemSolving: 'Example 3: Construct △MAN with MA=4cm, ∠M=45°, ∠A=100°.\nDraw MA=4cm. At M, draw ray MX at 45°. At A, draw ray AY at 100° inward. Intersection is N.',
    activity: 'Students construct Example 3 and measure ∠N to verify ∠N = 180° − (45°+100°) = 35°.',
    assessment: '1. Why is MA called the included side?\n2. Can we construct a triangle with angles 105° and 95°?',
    homework: '1. Write justification for Try This (105° and 95°).\n2. Construct △DEF: DE=5.5cm, ∠D=60°, ∠E=75° and find ∠F.',
    reflection: 'Visualizing diverging rays helped slow learners immediately grasp the Angle Sum restriction.'
  },
  {
    period: 7,
    focus: '9.3 ASA Constructions & Angle-Side Deductions (Exercise 9.3)',
    intro: 'Practicing ASA strengthens precision when extending rays across the page and highlights symmetry when base angles are equal.',
    prerequisites: 'Constructing 45°, 50°, 60°, 100° angles at both endpoints; measuring sides and angles.',
    keyConcepts: 'Equiangular triangle, equilateral triangle, right-angled isosceles triangle. Sides opposite equal angles are equal.',
    pedagogy: 'Extension Technique: Guide students to draw base NE=6.4cm low on the page for Ex 9.3 Q1 so tall rays meet cleanly inside the margin.',
    problemSolving: 'Ex 9.3 Q2: Construct △PQR with QR=6cm, ∠Q=∠R=60°. Rays at 60° meet at P. Measure PQ=PR=6cm (equilateral).',
    activity: 'Students solve Ex 9.3 Q1 (△NET) and Q3 (△RUN: RN=5cm, ∠R=∠N=45°, verify ∠U=90°).',
    assessment: '1. When ∠R=∠N=45°, what is ∠U and triangle type?\n2. What happens when both base angles are 60°?',
    homework: '1. Complete Ex 9.3 Q1–Q3.\n2. Challenge: Construct △ABC with BC=6cm, ∠A=50°, ∠C=60° (find ∠B first using 180°−110°=70°).',
    reflection: 'Students enjoyed discovering symmetry by measuring opposite sides after construction.'
  },
  {
    period: 8,
    focus: '9.4 Right-Angled Triangle (RHS) - Part 1 (Example 4)',
    intro: 'Right-angled triangles form the backbone of carpentry, staircase design, and ladder placement. RHS construction uses the right angle, hypotenuse, and one adjacent side.',
    prerequisites: 'Identifying 90° and recognizing hypotenuse as the longest side opposite 90°; constructing a 90° perpendicular ray.',
    keyConcepts: 'Right-angled triangle, hypotenuse, adjacent side, perpendicular ray, RHS construction. Condition: Hypotenuse > Adjacent Side.',
    pedagogy: 'Avoiding the Classic RHS Trap: Emphasize reading the right-angle vertex first (right-angled at A → AB=5cm is base, 90° ray from A, 6cm arc from B).',
    problemSolving: 'Example 4: Construct △ABC right-angled at A, BC=6cm, AB=5cm.\nDraw AB=5cm. Construct AX ⊥ AB at A. Center B, radius 6cm, cut AX at C. Join BC.',
    activity: 'Students construct Example 4 and verify AC ≈ 3.3cm and check ∠A with a set square.',
    assessment: '1. In △ABC right-angled at A, which side is the hypotenuse?\n2. From which vertex is the hypotenuse arc swung?',
    homework: '1. Practice Example 4 using protractor and compass for 90°.\n2. Construct right △DEF: ∠E=90°, EF=4.5cm, DF=7.5cm.',
    reflection: 'Drawing the rough sketch first prevented students from putting the hypotenuse on the horizontal base.'
  },
  {
    period: 9,
    focus: '9.4 RHS Constructions Practice (Exercise 9.4)',
    intro: 'Distinguishing when a right-triangle problem uses RHS versus SAS ensures students select the correct strategy automatically.',
    prerequisites: 'Distinguishing hypotenuse-leg (RHS) vs two-legs (SAS with 90°); constructing 90° rays accurately.',
    keyConcepts: 'Right-angled at B/R, isosceles right triangle, Pythagorean triple (6, 8, 10).',
    pedagogy: 'Compare & Contrast: Display Ex 9.4 Q1 (RHS: hypotenuse AC=10cm, AB=8cm) beside Q3 (SAS: two perpendicular legs 5cm each).',
    problemSolving: 'Ex 9.4 Q1: Construct △ABC with ∠B=90°, AB=8cm, AC=10cm. Draw AB=8cm, BX⊥AB, arc 10cm from A cutting BX at C. Measure BC=6cm.',
    activity: 'Independent work on Ex 9.4 Q2 (△PQR right at R, PQ=5cm, QR=4cm) and Q3 (△XYZ, ∠Y=90°, XY=YZ=5cm).',
    assessment: '1. Why can the hypotenuse never equal a leg in a right triangle?\n2. Name the hypotenuse in △PQR right-angled at R.',
    homework: '1. Complete Ex 9.4 Q1–Q3.\n2. Construct right △LMN: ∠M=90°, LN=6.5cm, MN=2.5cm and measure LM.',
    reflection: 'Side-by-side comparison of RHS vs SAS resolved confusion cleanly.'
  },
  {
    period: 10,
    focus: '9.5 Two Sides & Non-Included Angle (SSA) - Part 1 (Example 5)',
    intro: 'Unlike SSS, SAS, ASA, and RHS, knowing two sides and a non-included acute angle (SSA) can sometimes produce two distinct triangles — the ambiguous case.',
    prerequisites: 'Drawing an acute ray from an endpoint; swinging a compass arc crossing a ray at two points.',
    keyConcepts: 'Non-included angle, swinging arc, two intersection points, ambiguous case (SSA). Symbols: C and C¹, △ABC and △ABC¹.',
    pedagogy: 'Hinged Compass Demonstration: Slowly swing arc radius 4cm from A (5cm from B) across ray BX at 40° so students see both intersections C and C¹.',
    problemSolving: 'Example 5: Construct △ABC with AB=5cm, AC=4cm, ∠B=40°.\nDraw AB=5cm. Draw long ray BX at 40°. Center A, radius 4cm, cut BX at C and C¹. Join AC and AC¹.',
    activity: 'Students label both C and C¹ and measure ∠ACB (acute) and ∠AC¹B (obtuse).',
    assessment: '1. Why is ∠B called a non-included angle?\n2. How many triangles satisfy Example 5?',
    homework: '1. Re-construct Example 5 showing both △ABC and △ABC¹.\n2. Construct △PQR: PQ=6cm, PR=4.5cm, ∠Q=35°. State how many triangles form.',
    reflection: 'Color-coding the two triangles in the same diagram made the ambiguous case crystal clear.'
  },
  {
    period: 11,
    focus: '9.5 When SSA Yields 0, 1, or 2 Triangles (Exercise 9.5 Q1–Q4)',
    intro: 'By testing obtuse angles, equal sides, and short opposite sides, students discover exact conditions under which SSA produces 2, 1, or 0 triangles.',
    prerequisites: 'Constructing 50°, 60°, 70°, 100° angles; observing arc-ray intersections.',
    keyConcepts: 'Obtuse non-included angle → at most 1 triangle. Opposite side ≥ adjacent → 1 triangle. Opposite side too short → 0 triangles.',
    pedagogy: 'Experimental Discovery Lab: Divide class into 4 groups corresponding to Ex 9.5 Q1–Q4 and share outcomes in a summary table.',
    problemSolving: 'Try This (Obtuse Angle): AB=5cm, AC=6cm, ∠B=110°. Arc from A cuts forward ray BX at only one point C (second intersection lies behind B).',
    activity: 'Ex 9.5 Q1 (1 isosceles triangle), Q2 (0 triangles — arc too short), Q3 (1 obtuse triangle), Q4 (1 equilateral triangle).',
    assessment: '1. Can we get 2 triangles if the non-included angle is obtuse?\n2. Why was Q2 impossible?',
    homework: '1. Complete Ex 9.5 Q1–Q4 with conclusions.\n2. Summarize in 3 sentences when SSA gives 2, 1, or 0 triangles.',
    reflection: 'Students confidently predicted intersection counts before touching their compasses.'
  },
  {
    period: 12,
    focus: 'Comprehensive Mixed Constructions & Review (Ex 9.5 Q5 & Looking Back)',
    intro: 'In real exams, construction problems are not labeled by method. Students analyze given data, check feasibility, and execute the right construction.',
    prerequisites: 'Mastery of SSS, SAS, ASA, RHS, SSA; checking Triangle Inequality and Angle Sum Property.',
    keyConcepts: 'Independent measurements, feasibility check, Looking Back summary of all 5 construction criteria.',
    pedagogy: 'Diagnostic Triage: Display all 7 rows of Ex 9.5 Q5 on board. Identify method and feasibility for each row before drawing—spotting impossible Row 3!',
    problemSolving: 'Ex 9.5 Q5 Verdict:\n1. SSS (Valid); 2. SAS (Valid); 3. △XYZ: 130°+70°=200°>180° (IMPOSSIBLE); 4. SSA Isosceles (1 unique); 5. RHS (Valid); 6. SSS Equilateral (Valid); 7. SAS Isosceles (Valid).',
    activity: 'Students construct all 6 valid triangles from Ex 9.5 Q5 and write formal explanation for Row 3.',
    assessment: '1. Review all 5 Looking Back points.\n2. What two numerical checks should be performed before starting?',
    homework: '1. Complete all valid constructions from Ex 9.5 Q5.\n2. Create one original problem for each of SSS, SAS, ASA, RHS, SSA and solve.',
    reflection: 'Chapter concluded with strong mastery and accurate self-checking habits.'
  }
];

// ============================================================
// DYNAMIC PERIOD GENERATOR FOR ANY CHAPTER & PERIOD COUNT
// ============================================================
function buildPeriodPlans(selectedClass, chapter, totalPeriods) {
  if (selectedClass === 'VII' && chapter.unitNo === 9 && totalPeriods === 12) {
    return CH9_12_PERIODS;
  }
  const subs = (TEXTBOOK_SUBTOPICS[selectedClass] && TEXTBOOK_SUBTOPICS[selectedClass][chapter.unitNo]) || [];
  const plans = [];
  for (let i = 1; i <= totalPeriods; i++) {
    const subTopic = subs.length > 0
      ? subs[Math.min(subs.length - 1, Math.floor(((i - 1) / totalPeriods) * subs.length))]
      : `${chapter.name} — Part ${i}`;

    plans.push({
      period: i,
      focus: subTopic,
      intro: `Introduce "${subTopic}" in ${chapter.name} by connecting real-life contexts with concepts learned in previous periods so learners build confidence quickly.`,
      prerequisites: `Prior knowledge of earlier concepts in ${chapter.name}, reading mathematical notation, basic arithmetic/geometric operations, and recalling Period ${Math.max(1, i - 1)}.`,
      keyConcepts: `Key terminology, symbols, definitions, rules, and core properties related to "${subTopic}".`,
      pedagogy: `Activity-based and interactive teaching using ${chapter.tlm || 'charts, worksheets, and digital visuals'}. Encourage think-pair-share and textbook 'Do This / Try This' tasks.`,
      problemSolving: `Step-by-step worked textbook example for ${subTopic}:\n1. Write the complete question.\n2. List given data and what is required.\n3. Explain the chosen method clearly.\n4. Solve step by step without skipping intermediate calculations.\n5. Verify and highlight the final answer.`,
      activity: `Individual & Pair Activity: Students solve a structured practice task from the textbook exercise on "${subTopic}", compare steps with a partner, and present one key insight.`,
      assessment: `Oral Questions: Recall definitions and rules taught today.\nShort-Answer: Solve 1 direct problem.\nApplication/HOTS: Explain why a specific step works in a daily-life context.`,
      homework: `Complete the selected textbook exercise questions corresponding to Period ${i} (${subTopic}) neatly in your notebook with step-by-step justification.`,
      reflection: ''
    });
  }
  return plans;
}

// ============================================================
// HTML GENERATORS FOR PDF & WORD (.doc) EXPORTS
// ============================================================
function generateUnitPlanHtml(profile, selectedClass, chapter, totalPeriods, unitPlan, conceptBranches, conceptMapType = 'hierarchical') {
  const pageHeader = (num, borderColor, badgeBg, titleRight) => `
    <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:3px solid ${borderColor};padding-bottom:8px;margin-bottom:14px;">
      <div>
        <span style="display:inline-block;background:${badgeBg};color:#fff;font-size:10pt;font-weight:bold;padding:3px 10px;border-radius:999px;margin-bottom:4px;">PAGE ${num} OF 5 &bull; UNIT PLAN (${profile.academicYear})</span>
        <div style="font-size:16pt;font-weight:bold;color:#1e1b4b;">${chapter.unitNo}. ${chapter.name}</div>
      </div>
      <div style="text-align:right;font-size:10pt;color:#475569;">
        <b style="color:#4338ca;">Mathematics with AI</b><br/>${titleRight}
      </div>
    </div>
  `;

  const prereqColors = ['#dbeafe', '#ccfbf1', '#ede9fe', '#fef3c7', '#ffe4e6', '#dcfce7', '#e0e7ff', '#f3e8ff'];

  let conceptMapBodyHtml = '';
  if (conceptMapType === 'radial') {
    const leftBranches = conceptBranches.slice(0, Math.ceil(conceptBranches.length / 2));
    const rightBranches = conceptBranches.slice(Math.ceil(conceptBranches.length / 2));
    const renderRadialBox = (b) => `
      <div style="border:2px solid ${b.color};border-radius:10px;background:${b.bg};padding:8px 10px;margin-bottom:10px;">
        <div style="font-weight:bold;font-size:10pt;color:${b.color};margin-bottom:4px;">${b.title}</div>
        ${b.items.map((it) => `<div style="font-size:8.5pt;color:#1e293b;margin-bottom:2px;">&bull; ${it}</div>`).join('')}
      </div>
    `;
    conceptMapBodyHtml = `
      <div style="text-align:center;font-size:9.5pt;font-weight:bold;color:#5b21b6;margin-bottom:8px;">TYPE 1: RADIAL MIND MAP (Complete Chapter Overview)</div>
      <table style="width:100%;border-collapse:collapse;margin-bottom:14px;">
        <tr>
          <td style="width:33%;vertical-align:middle;padding:6px;">${leftBranches.map(renderRadialBox).join('')}</td>
          <td style="width:34%;vertical-align:middle;text-align:center;padding:6px;">
            <div style="display:inline-block;background:linear-gradient(135deg,#4f46e5,#7c3aed);color:#fff;font-weight:bold;font-size:12pt;padding:24px 18px;border-radius:999px;border:4px solid #c4b5fd;">
              ${chapter.unitNo}. ${chapter.name}
            </div>
          </td>
          <td style="width:33%;vertical-align:middle;padding:6px;">${rightBranches.map(renderRadialBox).join('')}</td>
        </tr>
      </table>
    `;
  } else if (conceptMapType === 'flowchart') {
    conceptMapBodyHtml = `
      <div style="text-align:center;font-size:9.5pt;font-weight:bold;color:#0f766e;margin-bottom:8px;">TYPE 3: FLOWCHART MAP (Step-by-Step Mathematical Procedure)</div>
      <div style="text-align:center;margin-bottom:14px;">
        ${conceptBranches.map((b, i) => `
          <div style="margin:0 auto 4px auto;max-width:85%;border:2px solid ${b.color};background:${b.bg};border-radius:8px;padding:8px 12px;text-align:left;">
            <span style="display:inline-block;background:${b.color};color:#fff;font-weight:bold;font-size:9pt;padding:2px 8px;border-radius:999px;margin-right:8px;">STEP ${i + 1}</span>
            <b style="font-size:10.5pt;color:#1e293b;">${b.title}</b>
            <div style="font-size:9pt;color:#475569;margin-top:3px;">${b.items.join(' &nbsp;|&nbsp; ')}</div>
          </div>
          ${i < conceptBranches.length - 1 ? `<div style="font-size:14pt;font-weight:bold;color:#4f46e5;line-height:1;">&darr;</div>` : ''}
        `).join('')}
      </div>
    `;
  } else if (conceptMapType === 'classification') {
    conceptMapBodyHtml = `
      <div style="text-align:center;font-size:9.5pt;font-weight:bold;color:#b45309;margin-bottom:8px;">TYPE 4: CLASSIFICATION MAP (Types, Categories &amp; Subcategories)</div>
      <div style="text-align:center;margin-bottom:10px;">
        <span style="display:inline-block;background:#312e81;color:#fff;font-weight:bold;font-size:11.5pt;padding:7px 20px;border-radius:8px;">${chapter.unitNo}. ${chapter.name}</span>
      </div>
      <table style="width:100%;border-collapse:collapse;margin-bottom:14px;">
        <tr>
          ${conceptBranches.map((b, i) => `
            <td style="vertical-align:top;padding:5px;width:${Math.floor(100 / Math.min(conceptBranches.length, 5))}%;">
              <div style="border-top:5px solid ${b.color};border:1.5px solid #cbd5e1;border-top-width:5px;border-top-color:${b.color};border-radius:6px;background:#fff;padding:8px;">
                <div style="font-size:8.5pt;font-weight:bold;color:${b.color};text-transform:uppercase;margin-bottom:3px;">Category ${i + 1}</div>
                <div style="font-weight:bold;font-size:9.5pt;color:#1e293b;margin-bottom:5px;">${b.title}</div>
                ${b.items.map((it) => `<div style="background:${b.bg};border-radius:4px;padding:4px 6px;margin-bottom:4px;font-size:8.5pt;color:#334155;">${it}</div>`).join('')}
              </div>
            </td>
          `).join('')}
        </tr>
      </table>
    `;
  } else {
    const conceptColsHtml = conceptBranches.map((b) => `
      <td style="vertical-align:top;padding:6px;width:${Math.floor(100 / Math.min(conceptBranches.length, 5))}%;">
        <div style="border:2px solid ${b.color};border-radius:8px;background:${b.bg};overflow:hidden;">
          <div style="background:${b.color};color:#fff;padding:7px 8px;text-align:center;">
            <div style="font-weight:bold;font-size:10.5pt;">${b.title}</div>
            <div style="font-size:8.5pt;opacity:0.9;">${b.subtitle}</div>
          </div>
          <div style="padding:8px;">
            ${b.items.map((it) => `<div style="background:#fff;border:1px solid ${b.color};border-radius:5px;padding:5px 7px;margin-bottom:5px;font-size:9.5pt;color:#1e293b;">&bull; ${it}</div>`).join('')}
          </div>
        </div>
      </td>
    `).join('');
    conceptMapBodyHtml = `
      <div style="text-align:center;font-size:9.5pt;font-weight:bold;color:#4338ca;margin-bottom:6px;">TYPE 2: HIERARCHICAL CONCEPT MAP (Basic to Advanced Tree)</div>
      <div style="text-align:center;margin-bottom:12px;">
        <span style="display:inline-block;background:linear-gradient(90deg,#4f46e5,#7c3aed);color:#fff;font-size:13pt;font-weight:bold;padding:8px 22px;border-radius:10px;">
          CONCEPT MAP: ${chapter.unitNo}. ${chapter.name}
        </span>
      </div>
      <table style="width:100%;border-collapse:collapse;margin-bottom:16px;">
        <tr>${conceptColsHtml}</tr>
      </table>
    `;
  }

  return `
    <div class="doc-page" style="border:3px solid #6366f1;background:#ffffff;padding:22px;border-radius:10px;">
      ${pageHeader(1, '#4f46e5', '#4f46e5', 'Basic Info & Learning Outcomes')}
      <table style="width:100%;border-collapse:collapse;font-size:11.5pt;margin-bottom:14px;">
        <tr>
          <td style="border:1.5px solid #94a3b8;padding:8px;background:#eef2ff;"><b>Class:</b> ${selectedClass}</td>
          <td style="border:1.5px solid #94a3b8;padding:8px;background:#eef2ff;"><b>Subject:</b> ${profile.subject}</td>
          <td style="border:1.5px solid #94a3b8;padding:8px;background:#eef2ff;"><b>Academic Year:</b> ${profile.academicYear}</td>
        </tr>
        <tr>
          <td style="border:1.5px solid #94a3b8;padding:8px;"><b>Teacher:</b> ${profile.name}</td>
          <td style="border:1.5px solid #94a3b8;padding:8px;"><b>Designation:</b> ${profile.designation}</td>
          <td style="border:1.5px solid #94a3b8;padding:8px;"><b>School:</b> ${profile.schoolName}</td>
        </tr>
        <tr>
          <td colspan="2" style="border:1.5px solid #94a3b8;padding:8px;background:#f8fafc;"><b>Name of the Unit:</b> ${chapter.unitNo}. ${chapter.name}</td>
          <td style="border:1.5px solid #94a3b8;padding:8px;background:#ecfdf5;color:#065f46;"><b>Periods Allotted:</b> ${totalPeriods}</td>
        </tr>
      </table>

      <div style="border-left:5px solid #2563eb;background:#eff6ff;padding:12px 14px;border-radius:6px;margin-bottom:14px;">
        <div style="font-size:13pt;font-weight:bold;color:#1e3a8a;margin-bottom:6px;">Learning Outcomes:</div>
        <div style="font-weight:bold;color:#1d4ed8;margin-bottom:4px;font-size:11.5pt;">The Learner</div>
        <div style="font-size:11.5pt;line-height:1.6;color:#1e293b;white-space:pre-line;">${unitPlan.learningOutcomes}</div>
      </div>

      <div style="font-size:12.5pt;font-weight:bold;color:#0f766e;margin-bottom:8px;">Prerequisites: Students must know the following</div>
      <table style="width:100%;border-collapse:collapse;font-size:10.5pt;">
        <tr>
          ${unitPlan.prerequisites.slice(0, 4).map((p, i) => `<td style="border:1.5px solid #94a3b8;padding:9px;text-align:center;font-weight:bold;background:${prereqColors[i]};color:#1e293b;">${p}</td>`).join('')}
        </tr>
        <tr>
          ${unitPlan.prerequisites.slice(4, 8).map((p, i) => `<td style="border:1.5px solid #94a3b8;padding:9px;text-align:center;font-weight:bold;background:${prereqColors[i + 4]};color:#1e293b;">${p}</td>`).join('')}
        </tr>
      </table>
    </div>

    <div class="page-break"></div>
    <br clear="all" style="page-break-before:always" />

    <div class="doc-page" style="border:3px solid #0d9488;background:#ffffff;padding:22px;border-radius:10px;">
      ${pageHeader(2, '#0d9488', '#0d9488', 'Period Distribution Table')}
      <div style="background:#f0fdfa;border:2px solid #5eead4;border-radius:8px;padding:10px 14px;margin-bottom:14px;font-size:13pt;font-weight:bold;color:#115e59;">
        Number of Periods Allotted: ${totalPeriods} Periods
      </div>
      <table style="width:100%;border-collapse:collapse;font-size:11.5pt;">
        <thead>
          <tr style="background:#312e81;color:#ffffff;">
            <th style="border:1.5px solid #312e81;padding:10px;text-align:left;width:28%;">Unit / Lesson Name</th>
            <th style="border:1.5px solid #312e81;padding:10px;text-align:left;width:54%;">Sub-Topics</th>
            <th style="border:1.5px solid #312e81;padding:10px;text-align:center;width:18%;">No. of Periods</th>
          </tr>
        </thead>
        <tbody>
          ${unitPlan.distribution.map((row, idx) => `
            <tr style="background:${idx % 2 === 0 ? '#ffffff' : '#f8fafc'};">
              ${idx === 0 ? `<td rowspan="${unitPlan.distribution.length}" style="border:1.5px solid #94a3b8;padding:10px;font-weight:bold;color:#1e1b4b;vertical-align:middle;background:#eef2ff;">${chapter.unitNo}. ${chapter.name}</td>` : ''}
              <td style="border:1.5px solid #94a3b8;padding:10px;color:#1e293b;">${row.subtopic}</td>
              <td style="border:1.5px solid #94a3b8;padding:10px;text-align:center;font-weight:bold;color:#0f766e;">${row.periods}</td>
            </tr>
          `).join('')}
          <tr style="background:#ccfbf1;color:#115e59;font-weight:bold;font-size:12pt;">
            <td colspan="2" style="border:1.5px solid #0d9488;padding:10px;text-align:right;">TOTAL NUMBER OF PERIODS</td>
            <td style="border:1.5px solid #0d9488;padding:10px;text-align:center;">${totalPeriods}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="page-break"></div>
    <br clear="all" style="page-break-before:always" />

    <div class="doc-page" style="border:3px solid #7c3aed;background:#ffffff;padding:22px;border-radius:10px;">
      ${pageHeader(3, '#7c3aed', '#7c3aed', 'Concept Map & Resources')}
      ${conceptMapBodyHtml}

      <table style="width:100%;border-collapse:collapse;font-size:11.5pt;">
        <tr>
          <td style="border:1.5px solid #94a3b8;padding:10px;width:28%;background:#eff6ff;font-weight:bold;color:#1e40af;">Required TLM</td>
          <td style="border:1.5px solid #94a3b8;padding:10px;">${unitPlan.tlm}</td>
        </tr>
        <tr>
          <td style="border:1.5px solid #94a3b8;padding:10px;background:#f5f3ff;font-weight:bold;color:#5b21b6;">ICT Tools</td>
          <td style="border:1.5px solid #94a3b8;padding:10px;">${unitPlan.ictTools}</td>
        </tr>
        <tr>
          <td style="border:1.5px solid #94a3b8;padding:10px;background:#f0fdfa;font-weight:bold;color:#115e59;">Teacher's References</td>
          <td style="border:1.5px solid #94a3b8;padding:10px;">${unitPlan.references}</td>
        </tr>
      </table>
    </div>

    <div class="page-break"></div>
    <br clear="all" style="page-break-before:always" />

    <div class="doc-page" style="border:3px solid #d97706;background:#ffffff;padding:22px;border-radius:10px;">
      ${pageHeader(4, '#d97706', '#d97706', "Teacher's Reflections")}
      <div style="font-size:12pt;font-weight:bold;color:#92400e;margin-bottom:8px;">Teacher's Reflections on Teaching-Learning Process:</div>
      <div style="border:2px solid #fcd34d;border-radius:8px;min-height:290px;padding:16px;background:#fffbeb;font-size:11.5pt;line-height:1.7;color:#1e293b;white-space:pre-line;">
        ${unitPlan.teacherReflection || '&nbsp;'}
      </div>
      <table style="width:100%;margin-top:50px;border:none;">
        <tr>
          <td style="border:none;border-top:2px solid #94a3b8;padding-top:8px;width:55%;font-size:11pt;">
            <b>Signature of the Teacher</b><br/>${profile.name} (${profile.designation})
          </td>
          <td style="border:none;width:10%;"></td>
          <td style="border:none;border-top:2px solid #94a3b8;padding-top:8px;width:35%;text-align:right;font-size:11pt;">
            <b>Date</b><br/>____ / ____ / ________
          </td>
        </tr>
      </table>
    </div>

    <div class="page-break"></div>
    <br clear="all" style="page-break-before:always" />

    <div class="doc-page" style="border:3px solid #059669;background:#ffffff;padding:22px;border-radius:10px;">
      ${pageHeader(5, '#047857', '#047857', "Headmaster / Principal's Reflection")}
      <div style="font-size:12pt;font-weight:bold;color:#065f46;margin-bottom:8px;">Headmaster / Principal Remarks, Observations &amp; Suggestions:</div>
      <div style="border:2px solid #6ee7b7;border-radius:8px;min-height:290px;padding:16px;background:#ecfdf5;font-size:11.5pt;line-height:1.7;color:#1e293b;white-space:pre-line;">
        ${unitPlan.hmReflection || '&nbsp;'}
      </div>
      <table style="width:100%;margin-top:50px;border:none;">
        <tr>
          <td style="border:none;border-top:2px solid #94a3b8;padding-top:8px;width:55%;font-size:11pt;">
            <b>Signature of the Headmaster / Principal</b><br/>${profile.schoolName}
          </td>
          <td style="border:none;width:10%;"></td>
          <td style="border:none;border-top:2px solid #94a3b8;padding-top:8px;width:35%;text-align:right;font-size:11pt;">
            <b>Date &amp; School Seal</b><br/>____ / ____ / ________
          </td>
        </tr>
      </table>
    </div>
  `;
}

function generateSinglePeriodHtml(profile, selectedClass, chapter, plan, totalPeriods) {
  const secBox = (title, body, bg, border, titleColor) => `
    <div style="border-left:5px solid ${border};background:${bg};padding:10px 14px;border-radius:6px;margin-bottom:9px;">
      <div style="font-weight:bold;color:${titleColor};font-size:11.5pt;margin-bottom:4px;">${title}</div>
      <div style="color:#1e293b;font-size:11.5pt;line-height:1.55;white-space:pre-line;">${body}</div>
    </div>
  `;

  return `
    <div class="doc-page" style="border:3px solid #4f46e5;background:#ffffff;padding:18px 20px;border-radius:10px;">
      <div style="background:linear-gradient(90deg,#4338ca,#7c3aed,#0d9488);color:#fff;padding:12px 16px;border-radius:8px;margin-bottom:12px;">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <div style="font-size:10pt;font-weight:bold;opacity:0.95;">MATHEMATICS WITH AI &bull; CLASS ${selectedClass} &bull; ${profile.academicYear}</div>
          <div style="background:rgba(255,255,255,0.25);padding:3px 10px;border-radius:999px;font-weight:bold;font-size:10.5pt;">PERIOD ${plan.period} OF ${totalPeriods}</div>
        </div>
        <div style="font-size:15pt;font-weight:bold;margin-top:4px;">Unit ${chapter.unitNo}. ${chapter.name}</div>
        <div style="font-size:11pt;opacity:0.95;margin-top:2px;"><b>Focus:</b> ${plan.focus}</div>
      </div>

      <table style="width:100%;border-collapse:collapse;font-size:10.5pt;margin-bottom:10px;">
        <tr>
          <td style="border:1px solid #cbd5e1;padding:6px 8px;background:#f8fafc;"><b>Teacher:</b> ${profile.name}</td>
          <td style="border:1px solid #cbd5e1;padding:6px 8px;background:#f8fafc;"><b>Designation:</b> ${profile.designation}</td>
          <td style="border:1px solid #cbd5e1;padding:6px 8px;background:#f8fafc;"><b>School:</b> ${profile.schoolName}</td>
        </tr>
      </table>

      ${secBox('1. Introduction and Relevance of the Topic', plan.intro, '#eff6ff', '#2563eb', '#1e40af')}
      ${secBox('2. Prerequisites and Numerical Skills', plan.prerequisites, '#f0fdfa', '#0d9488', '#115e59')}
      ${secBox('3. Key Concepts / Key Words / Symbols / Formulae', plan.keyConcepts, '#f5f3ff', '#7c3aed', '#5b21b6')}
      ${secBox('4. Conceptual Understanding through Pedagogical Strategies', plan.pedagogy, '#fffbeb', '#d97706', '#92400e')}
      ${secBox('5. Problem Solving (Step-by-Step Worked Example)', plan.problemSolving, '#ecfdf5', '#059669', '#065f46')}
      ${secBox('6. Guided Practice & Student Activities', plan.activity, '#fdf2f8', '#db2777', '#9d174d')}
      ${secBox('7. Assessment / Recapitulation', plan.assessment, '#eef2ff', '#4f46e5', '#3730a3')}
      ${secBox('8. Homework', plan.homework, '#fff1f2', '#e11d48', '#9f1239')}
      ${secBox('9. Teacher TLM & ICT Tools', `TLM: ${chapter.tlm || 'Geometry box, charts, worksheets'}\nICT Tools: Mathematics with AI (https://mathematicswithai.my.canva.site), LMS APP (IFP Panel), DIKSHA APP, GeoGebra, Khan Academy`, '#f0f9ff', '#0284c7', '#075985')}
      ${secBox('10. Teacher Reflection', plan.reflection || '________________________________________________________________________', '#faf5ff', '#9333ea', '#6b21a8')}
    </div>
  `;
}

// ============================================================
// PRINT TO PDF & DOWNLOAD WORD (.doc) HELPERS
// ============================================================
function openPrintPdfWindow(title, bodyHtml) {
  const win = window.open('', '_blank', 'width=960,height=780');
  if (!win) {
    return false;
  }
  win.document.write(`
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8" />
        <title>${title}</title>
        <style>
          @page { size: A4 portrait; margin: 12mm; }
          * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
          body { font-family: 'Segoe UI', Arial, sans-serif; margin: 0; padding: 0; background: #e2e8f0; color: #0f172a; }
          .doc-page { width: 100%; max-width: 210mm; margin: 0 auto 14px auto; background: #fff; }
          .page-break { page-break-before: always; break-before: page; }
          @media print {
            body { background: #ffffff; }
            .doc-page { margin: 0; }
            .no-print { display: none !important; }
          }
        </style>
      </head>
      <body>
        <div class="no-print" style="background:#312e81;color:#fff;padding:10px 18px;display:flex;justify-content:space-between;align-items:center;font-size:13px;">
          <span><b>Tip:</b> In the Print dialog, enable <b>"Background graphics"</b> to keep all colours &amp; borders.</span>
          <button onclick="window.print()" style="background:#14b8a6;color:#fff;border:none;padding:7px 16px;border-radius:6px;font-weight:bold;cursor:pointer;">Print / Save as PDF</button>
        </div>
        ${bodyHtml}
      </body>
    </html>
  `);
  win.document.close();
  setTimeout(() => { win.focus(); }, 350);
  return true;
}

function downloadWordDoc(filename, title, bodyHtml) {
  const wordHtml = `
    <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
      <head>
        <meta charset="utf-8" />
        <title>${title}</title>
        <!--[if gte mso 9]><xml><w:WordDocument><w:View>Print</w:View><w:Zoom>100</w:Zoom><w:DoNotOptimizeForBrowser/></w:WordDocument></xml><![endif]-->
        <style>
          @page WordSection1 { size: 210mm 297mm; margin: 14mm; mso-header-margin: 8mm; mso-footer-margin: 8mm; }
          div.WordSection1 { page: WordSection1; font-family: Calibri, Arial, sans-serif; }
          .page-break { page-break-before: always; }
        </style>
      </head>
      <body><div class="WordSection1">${bodyHtml}</div></body>
    </html>
  `;
  const blob = new Blob(['\ufeff', wordHtml], { type: 'application/msword;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename.endsWith('.doc') ? filename : `${filename}.doc`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// ============================================================
// MAIN APPLICATION COMPONENT
// ============================================================
export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [profile, setProfile] = useState(DEFAULT_PROFILE);
  const [selectedClass, setSelectedClass] = useState('VII');
  const [selectedUnitNo, setSelectedUnitNo] = useState(9);
  const [periodInput, setPeriodInput] = useState('12');
  const [generatedPeriods, setGeneratedPeriods] = useState(12);
  const [selectedPeriodIdx, setSelectedPeriodIdx] = useState(0);
  const [conceptMapType, setConceptMapType] = useState(() => getRecommendedConceptMapType(CHAPTER_DATA.VII[8]));
  const [toast, setToast] = useState('');

  const [libraryDocs] = useState([
    { id: 1, name: 'maths VI TO X TEXT BOOKS.pdf', classLevel: 'VI–X', year: '2025–2026', type: 'SCERT Telangana Textbooks (All Classes)' },
    { id: 2, name: 'UNNATHI YEAR PLAN VI TO VIII 2026-27.pdf', classLevel: 'VI–VIII', year: '2026–2027', type: 'Official Year Plan' },
    { id: 3, name: 'VII UNIT PLANS.pdf', classLevel: 'VII', year: '2026–2027', type: 'Unit Plan Template' },
    { id: 4, name: '12 Period Plans - Construction of Triangles (1).pdf', classLevel: 'VII', year: '2026–2027', type: 'Lesson Plan Reference' }
  ]);
  const [customResources, setCustomResources] = useState([]);
  const [newResTitle, setNewResTitle] = useState('');
  const [newResLink, setNewResLink] = useState('');

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const chapterList = CHAPTER_DATA[selectedClass] || [];
  const chapter = chapterList.find((c) => c.unitNo === Number(selectedUnitNo)) || chapterList[0];

  const conceptBranches = useMemo(
    () => getConceptMapBranches(selectedClass, chapter),
    [selectedClass, chapter]
  );

  const [unitPlan, setUnitPlan] = useState(() => ({
    learningOutcomes: getChapterLearningOutcomes(selectedClass, chapter),
    prerequisites: getChapterPrerequisites(selectedClass, chapter),
    distribution: buildDistribution(selectedClass, chapter, 12),
    tlm: chapter.tlm || 'Charts, Geometry Box, Colour Papers, Worksheets',
    ictTools: 'Mathematics with AI (https://mathematicswithai.my.canva.site), LMS APP (IFP Panel), DIKSHA APP, GeoGebra, KHAN ACADEMY',
    references: `Telangana Class ${selectedClass} Mathematics Textbook (${chapter.name}), Teacher Handbook, Mathematics with AI (https://mathematicswithai.my.canva.site).`,
    teacherReflection: '',
    hmReflection: ''
  }));

  const [lessonPlans, setLessonPlans] = useState(() => buildPeriodPlans('VII', CHAPTER_DATA.VII[8], 12));

  const periodCountMismatch = Number(periodInput) > 0 && Number(periodInput) !== chapter.officialPeriods;

  const handleGeneratePlans = () => {
    const n = parseInt(periodInput, 10);
    if (!n || n <= 0 || !Number.isInteger(n)) {
      showToast('Please enter a valid positive whole number of periods.');
      return;
    }
    setGeneratedPeriods(n);
    setSelectedPeriodIdx(0);
    const recommendedMap = getRecommendedConceptMapType(chapter);
    setConceptMapType(recommendedMap);
    setUnitPlan({
      learningOutcomes: getChapterLearningOutcomes(selectedClass, chapter),
      prerequisites: getChapterPrerequisites(selectedClass, chapter),
      distribution: buildDistribution(selectedClass, chapter, n),
      tlm: chapter.tlm || 'Charts, Geometry Box, Colour Papers, Worksheets',
      ictTools: 'Mathematics with AI (https://mathematicswithai.my.canva.site), LMS APP (IFP Panel), DIKSHA APP, GeoGebra, KHAN ACADEMY',
      references: `Telangana Class ${selectedClass} Mathematics Textbook (${chapter.name}), Teacher Handbook, Mathematics with AI (https://mathematicswithai.my.canva.site).`,
      teacherReflection: '',
      hmReflection: ''
    });
    setLessonPlans(buildPeriodPlans(selectedClass, chapter, n));
    setActiveTab('unit-plan');
    showToast(`Generated textbook-exact Unit Plan & ${n} Period Plans for Class ${selectedClass} ${chapter.name}!`);
  };

  const handleQuickTestCh9 = () => {
    setSelectedClass('VII');
    setSelectedUnitNo(9);
    setPeriodInput('12');
    const ch9 = CHAPTER_DATA.VII.find((c) => c.unitNo === 9);
    setGeneratedPeriods(12);
    setSelectedPeriodIdx(0);
    setConceptMapType(getRecommendedConceptMapType(ch9));
    setUnitPlan({
      learningOutcomes: getChapterLearningOutcomes('VII', ch9),
      prerequisites: getChapterPrerequisites('VII', ch9),
      distribution: buildDistribution('VII', ch9, 12),
      tlm: ch9.tlm,
      ictTools: 'Mathematics with AI (https://mathematicswithai.my.canva.site), LMS APP (IFP Panel), DIKSHA APP, GeoGebra, KHAN ACADEMY',
      references: 'Telangana Class VII Mathematics Textbook (Chapter 9: Construction of Triangles), Teacher Handbook, Mathematics with AI (https://mathematicswithai.my.canva.site).',
      teacherReflection: '',
      hmReflection: ''
    });
    setLessonPlans(CH9_12_PERIODS);
    setActiveTab('unit-plan');
    showToast('Loaded exact Class VII Ch 9 (12 Periods) from your uploaded PDFs!');
  };

  const handleAddCustomResource = (e) => {
    e.preventDefault();
    if (!newResTitle.trim()) return;
    setCustomResources((prev) => [
      ...prev,
      { id: Date.now(), title: newResTitle.trim(), link: newResLink.trim(), chapter: chapter.name }
    ]);
    setNewResTitle('');
    setNewResLink('');
    showToast('Custom teaching resource saved!');
  };

  const updateLessonField = (idx, field, value) => {
    setLessonPlans((prev) => prev.map((p, i) => (i === idx ? { ...p, [field]: value } : p)));
  };

  const exportUnitPlanPdf = () => {
    const html = generateUnitPlanHtml(profile, selectedClass, chapter, generatedPeriods, unitPlan, conceptBranches, conceptMapType);
    if (!openPrintPdfWindow(`Unit Plan - Class ${selectedClass} Ch ${chapter.unitNo}`, html)) {
      showToast('Please allow pop-ups to open the PDF print preview.');
    }
  };

  const exportUnitPlanWord = () => {
    const html = generateUnitPlanHtml(profile, selectedClass, chapter, generatedPeriods, unitPlan, conceptBranches, conceptMapType);
    downloadWordDoc(`Unit_Plan_Class_${selectedClass}_Ch_${chapter.unitNo}`, `Unit Plan - ${chapter.name}`, html);
    showToast('Unit Plan Word (.doc) downloaded!');
  };

  const exportSelectedPeriodPdf = () => {
    const p = lessonPlans[selectedPeriodIdx];
    const html = generateSinglePeriodHtml(profile, selectedClass, chapter, p, generatedPeriods);
    if (!openPrintPdfWindow(`Period ${p.period} - ${chapter.name}`, html)) {
      showToast('Please allow pop-ups to open the PDF print preview.');
    }
  };

  const exportAllPeriodsPdf = () => {
    const html = lessonPlans
      .map((p, i) => `${i > 0 ? '<div class="page-break"></div><br clear="all" style="page-break-before:always" />' : ''}${generateSinglePeriodHtml(profile, selectedClass, chapter, p, generatedPeriods)}`)
      .join('');
    if (!openPrintPdfWindow(`All ${generatedPeriods} Period Plans - ${chapter.name}`, html)) {
      showToast('Please allow pop-ups to open the PDF print preview.');
    }
  };

  const exportAllPeriodsWord = () => {
    const html = lessonPlans
      .map((p, i) => `${i > 0 ? '<div class="page-break"></div><br clear="all" style="page-break-before:always" />' : ''}${generateSinglePeriodHtml(profile, selectedClass, chapter, p, generatedPeriods)}`)
      .join('');
    downloadWordDoc(`All_Period_Plans_Class_${selectedClass}_Ch_${chapter.unitNo}`, `Period Plans - ${chapter.name}`, html);
    showToast('All Period Plans Word (.doc) downloaded!');
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Sparkles },
    { id: 'planner', label: 'Class & Chapter Setup', icon: Calendar },
    { id: 'unit-plan', label: 'Unit Plan (5 Pages)', icon: FileText },
    { id: 'lesson-plans', label: `Period Plans (${generatedPeriods})`, icon: Layers },
    { id: 'resources', label: 'Teaching Resources', icon: Lightbulb },
    { id: 'library', label: 'My Reference Library', icon: Library },
    { id: 'profile', label: 'Teacher Profile', icon: User }
  ];

  const usefulLinks = [
    { title: 'Mathematics with AI (My Site)', url: 'https://mathematicswithai.my.canva.site', desc: 'Your dedicated smart planning, interactive unit plan, period plan & concept map hub for every chapter.' },
    { title: 'SCERT Telangana Official Portal', url: 'https://scert.telangana.gov.in', desc: 'Official textbooks, syllabus, academic calendars & teacher handbooks.' },
    { title: 'Mathigon Polypad', url: 'https://mathigon.org/polypad', desc: 'Interactive virtual algebra tiles, fraction bars, polygons & number lines.' },
    { title: 'GeoGebra Classroom', url: 'https://www.geogebra.org', desc: 'Dynamic geometry constructions for triangles, angles, lines & graphs.' },
    { title: 'PhET Math Simulations', url: 'https://phet.colorado.edu', desc: 'Hands-on visual simulations for equations, ratios, fractions & graphing.' },
    { title: 'NRICH Mathematics', url: 'https://nrich.maths.org', desc: 'Rich problem-solving tasks & mathematical thinking activities.' },
    { title: 'Khan Academy India', url: 'https://www.khanacademy.org', desc: 'Concept videos and mastery practice aligned to middle & high school maths.' }
  ];

  const currentPlan = lessonPlans[selectedPeriodIdx] || lessonPlans[0];

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-100 text-slate-900 font-sans">
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-indigo-900 text-white px-5 py-3 rounded-xl shadow-xl border border-teal-400/50 flex items-center gap-2 text-sm font-semibold">
          <CheckCircle2 className="w-4 h-4 text-teal-300" /> {toast}
        </div>
      )}

      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-gradient-to-b from-indigo-950 via-indigo-900 to-slate-900 text-white flex flex-col shrink-0 print:hidden">
        <div className="p-5 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-400 to-indigo-500 flex items-center justify-center shadow-lg">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-sm tracking-wide leading-tight">MATHEMATICS WITH AI</h1>
              <p className="text-[11px] text-teal-300">Smart Academic Planner</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  active
                    ? 'bg-gradient-to-r from-teal-500 to-indigo-500 text-white shadow-md'
                    : 'text-indigo-100/80 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10 bg-black/20 text-xs">
          <p className="text-[10px] uppercase tracking-wider text-teal-300 font-bold mb-0.5">Prepared by</p>
          <p className="font-semibold text-white truncate">{profile.name}</p>
          <p className="text-indigo-300">{profile.designation}</p>
          <p className="text-teal-200 font-semibold mt-0.5">📞 {profile.phone}</p>
          <p className="text-indigo-300/80 mt-0.5">{profile.schoolName} • {profile.academicYear}</p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 md:p-7">
        {/* ================= DASHBOARD ================= */}
        {activeTab === 'dashboard' && (
          <div className="max-w-6xl mx-auto space-y-6">
            <div className="rounded-2xl bg-gradient-to-r from-indigo-600 via-violet-600 to-teal-600 text-white p-6 md:p-8 shadow-lg">
              <div className="max-w-3xl">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-white/20 px-3 py-1 rounded-full mb-3">
                  <Sparkles className="w-3.5 h-3.5" /> Academic Year {profile.academicYear} • Mathematics with AI
                </span>
                <p className="text-xs font-bold text-teal-200 mb-2">
                  Prepared by: {profile.name} &bull; {profile.designation} &bull; {profile.phone}
                </p>
                <h2 className="text-2xl md:text-3xl font-bold mb-2">
                  Welcome to Mathematics with AI Smart Academic Planning
                </h2>
                <p className="text-indigo-100 text-sm md:text-base mb-5">
                  Powered by uploaded SCERT Telangana VI–X Textbooks: exact chapter-wise Learning Outcomes, Prerequisites, Sub-Topics, 5-Page Unit Plans &amp; Period Plans.
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={handleQuickTestCh9}
                    className="bg-white text-indigo-700 hover:bg-teal-50 font-bold px-5 py-2.5 rounded-xl shadow text-sm flex items-center gap-2 transition"
                  >
                    <Sparkles className="w-4 h-4" /> Quick Test: Class VII Ch 9 (12 Periods)
                  </button>
                  <button
                    onClick={() => setActiveTab('planner')}
                    className="bg-indigo-900/40 hover:bg-indigo-900/60 border border-white/30 text-white font-semibold px-5 py-2.5 rounded-xl text-sm flex items-center gap-2 transition"
                  >
                    <Calendar className="w-4 h-4" /> Select Any Class &amp; Chapter
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Total Classes', value: '5 (VI – X)', color: 'from-blue-500 to-indigo-600' },
                { label: 'Selected Chapters', value: chapterList.length, color: 'from-teal-500 to-emerald-600' },
                { label: 'Generated Period Plans', value: generatedPeriods, color: 'from-violet-500 to-purple-600' },
                { label: 'Reference Documents', value: libraryDocs.length, color: 'from-amber-500 to-orange-600' }
              ].map((stat, i) => (
                <div key={i} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200">
                  <div className={`w-10 h-1.5 rounded-full bg-gradient-to-r ${stat.color} mb-3`} />
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">{stat.label}</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= CLASS & CHAPTER SETUP ================= */}
        {activeTab === 'planner' && (
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 space-y-6">
              <div>
                <h2 className="text-xl font-bold text-indigo-950">Step-by-Step Chapter Planning Setup</h2>
                <p className="text-sm text-slate-500">Select Class, Chapter, and enter the exact number of periods allotted. All Learning Outcomes, Prerequisites &amp; Sub-Topics are pulled directly from your uploaded VI–X textbooks.</p>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Step 1: Select Class</label>
                <div className="grid grid-cols-5 gap-2">
                  {['VI', 'VII', 'VIII', 'IX', 'X'].map((cls) => (
                    <button
                      key={cls}
                      onClick={() => {
                        setSelectedClass(cls);
                        const first = CHAPTER_DATA[cls][0];
                        setSelectedUnitNo(first.unitNo);
                        setPeriodInput('');
                      }}
                      className={`py-3 rounded-xl font-bold text-sm border transition ${
                        selectedClass === cls
                          ? 'bg-indigo-600 text-white border-indigo-600 shadow'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-indigo-50'
                      }`}
                    >
                      Class {cls}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Step 2: Select Chapter / Unit</label>
                <select
                  value={selectedUnitNo}
                  onChange={(e) => {
                    setSelectedUnitNo(Number(e.target.value));
                    setPeriodInput('');
                  }}
                  className="w-full p-3.5 rounded-xl border border-slate-300 bg-white text-slate-900 font-medium focus:ring-2 focus:ring-indigo-500 outline-none"
                >
                  {chapterList.map((ch) => (
                    <option key={ch.unitNo} value={ch.unitNo}>
                      Unit {ch.unitNo}: {ch.name} ({ch.month} — Year Plan: {ch.officialPeriods} Periods)
                    </option>
                  ))}
                </select>
              </div>

              <div className="bg-indigo-50 border-2 border-indigo-200 rounded-2xl p-5 space-y-3">
                <div className="flex items-start gap-2 bg-teal-50 border border-teal-300 text-teal-900 p-3 rounded-xl text-xs font-medium">
                  <Edit3 className="w-4 h-4 shrink-0 mt-0.5 text-teal-600" />
                  <span>
                    <b>Textbook-Aligned Content:</b> Unique <b>Learning Outcomes</b>, <b>Prerequisites</b>, and <b>Sub-Topics</b> from <i>maths VI TO X TEXT BOOKS.pdf</i> are loaded automatically for every chapter. You can also edit every field directly on Page 1 of the Unit Plan.
                  </span>
                </div>
                <label className="block text-sm font-extrabold text-indigo-950 uppercase tracking-wide">
                  Step 3 (Mandatory): Enter Total Number of Periods Allotted for This Chapter
                </label>
                <input
                  type="number"
                  min="1"
                  step="1"
                  value={periodInput}
                  onChange={(e) => setPeriodInput(e.target.value)}
                  placeholder="Enter positive whole number (e.g., 12)"
                  className="w-full p-3.5 rounded-xl border-2 border-indigo-400 bg-white text-lg font-bold text-indigo-900 focus:ring-2 focus:ring-teal-500 outline-none"
                />
                {periodCountMismatch && (
                  <div className="flex items-start gap-2 bg-amber-100 border border-amber-300 text-amber-900 p-3 rounded-xl text-sm">
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>
                      Note: The uploaded Year Plan allocates <b>{chapter.officialPeriods} periods</b> for this unit. Your entered value (<b>{periodInput}</b>) will be used without overwriting.
                    </span>
                  </div>
                )}
              </div>

              <button
                onClick={handleGeneratePlans}
                className="w-full bg-gradient-to-r from-indigo-600 via-violet-600 to-teal-600 hover:opacity-95 text-white font-bold py-3.5 rounded-xl shadow-lg flex items-center justify-center gap-2 text-base transition"
              >
                <Sparkles className="w-5 h-5" /> Generate 5-Page Unit Plan &amp; {periodInput || 'N'} Period Plans
              </button>
            </div>
          </div>
        )}

        {/* ================= 5-PAGE UNIT PLAN ================= */}
        {activeTab === 'unit-plan' && (
          <div className="max-w-5xl mx-auto space-y-8">
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 flex flex-wrap justify-between items-center gap-3">
              <div>
                <h2 className="font-bold text-lg text-indigo-950">
                  5-Page Unit Plan: {chapter.unitNo}. {chapter.name}
                </h2>
                <p className="text-xs text-slate-500">
                  Class {selectedClass} • {generatedPeriods} Periods Allotted • All fields are editable directly below.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={exportUnitPlanPdf}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5"
                >
                  <Printer className="w-3.5 h-3.5" /> Export PDF (5 Pages)
                </button>
                <button
                  onClick={exportUnitPlanWord}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" /> Export Word (.doc)
                </button>
              </div>
            </div>

            {/* PAGE 1 OF 5: BASIC INFO, LEARNING OUTCOMES & PREREQUISITES */}
            <div className="bg-white rounded-2xl border-4 border-indigo-500 p-6 md:p-8 shadow-md space-y-5">
              <div className="flex flex-wrap justify-between items-start gap-3 border-b-4 border-indigo-600 pb-3">
                <div>
                  <span className="inline-block bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full mb-1.5">
                    PAGE 1 OF 5 • UNIT PLAN ({profile.academicYear})
                  </span>
                  <h3 className="text-2xl font-extrabold text-indigo-950">
                    {chapter.unitNo}. {chapter.name}
                  </h3>
                </div>
                <div className="text-right text-xs text-slate-500">
                  <div className="font-bold text-indigo-700">Mathematics with AI</div>
                  <div>Basic Info &amp; Learning Outcomes</div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
                <div className="p-3 rounded-xl bg-indigo-50 border border-indigo-200">
                  <b>Class:</b> {selectedClass}
                </div>
                <div className="p-3 rounded-xl bg-indigo-50 border border-indigo-200">
                  <b>Subject:</b> {profile.subject}
                </div>
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900">
                  <b>Periods Allotted:</b> {generatedPeriods}
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <b>Teacher:</b> {profile.name}
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <b>Designation:</b> {profile.designation}
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <b>School:</b> {profile.schoolName}
                </div>
              </div>

              <div className="border-l-4 border-blue-600 bg-blue-50 p-4 rounded-r-xl space-y-2">
                <label className="block font-extrabold text-blue-950 text-base">
                  Learning Outcomes (The Learner)
                </label>
                <textarea
                  rows={6}
                  value={unitPlan.learningOutcomes}
                  onChange={(e) => setUnitPlan({ ...unitPlan, learningOutcomes: e.target.value })}
                  className="w-full p-3 rounded-xl border border-blue-200 bg-white text-sm leading-relaxed text-slate-800 outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>

              <div className="space-y-2">
                <h4 className="font-extrabold text-teal-900 text-sm uppercase tracking-wide">
                  Prerequisites: Students must know the following
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
                  {unitPlan.prerequisites.map((pre, idx) => (
                    <input
                      key={idx}
                      type="text"
                      value={pre}
                      onChange={(e) => {
                        const updated = [...unitPlan.prerequisites];
                        updated[idx] = e.target.value;
                        setUnitPlan({ ...unitPlan, prerequisites: updated });
                      }}
                      className="p-2.5 rounded-xl border border-teal-200 bg-teal-50/70 text-xs font-bold text-center text-slate-800 outline-none focus:ring-2 focus:ring-teal-400"
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* PAGE 2 OF 5: PERIOD DISTRIBUTION TABLE */}
            <div className="bg-white rounded-2xl border-4 border-teal-500 p-6 md:p-8 shadow-md space-y-5">
              <div className="flex flex-wrap justify-between items-start gap-3 border-b-4 border-teal-600 pb-3">
                <div>
                  <span className="inline-block bg-teal-600 text-white text-xs font-bold px-3 py-1 rounded-full mb-1.5">
                    PAGE 2 OF 5 • PERIOD DISTRIBUTION
                  </span>
                  <h3 className="text-2xl font-extrabold text-teal-950">
                    Number of Periods Allotted: {generatedPeriods} Periods
                  </h3>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-sm">
                  <thead>
                    <tr className="bg-indigo-900 text-white">
                      <th className="border border-indigo-800 p-3 text-left w-1/4">Unit / Lesson Name</th>
                      <th className="border border-indigo-800 p-3 text-left w-1/2">Sub-Topics</th>
                      <th className="border border-indigo-800 p-3 text-center w-1/4">No. of Periods</th>
                    </tr>
                  </thead>
                  <tbody>
                    {unitPlan.distribution.map((row, idx) => (
                      <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                        {idx === 0 && (
                          <td
                            rowSpan={unitPlan.distribution.length}
                            className="border border-slate-300 p-3 font-bold text-indigo-950 bg-indigo-50 align-middle"
                          >
                            {chapter.unitNo}. {chapter.name}
                          </td>
                        )}
                        <td className="border border-slate-300 p-3 text-slate-800">{row.subtopic}</td>
                        <td className="border border-slate-300 p-3 text-center font-bold text-teal-700">
                          {row.periods}
                        </td>
                      </tr>
                    ))}
                    <tr className="bg-teal-100 text-teal-950 font-extrabold">
                      <td colSpan={2} className="border border-teal-400 p-3 text-right">
                        TOTAL NUMBER OF PERIODS
                      </td>
                      <td className="border border-teal-400 p-3 text-center">{generatedPeriods}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* PAGE 3 OF 5: MULTI-TYPE CONCEPT MAP */}
            <div className="bg-white rounded-2xl border-4 border-violet-500 p-6 md:p-8 shadow-md space-y-5">
              <div className="flex flex-wrap justify-between items-start gap-3 border-b-4 border-violet-600 pb-3">
                <div>
                  <span className="inline-block bg-violet-600 text-white text-xs font-bold px-3 py-1 rounded-full mb-1.5">PAGE 3 OF 5 • CONCEPT MAP &amp; TLM</span>
                  <h3 className="text-2xl font-extrabold text-violet-950">Concept Map &amp; Resources</h3>
                </div>
              </div>

              {/* Concept Map Type Selector */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 bg-violet-50 p-3 rounded-2xl border border-violet-200">
                {[
                  { id: 'radial', title: '1. Radial Mind Map', desc: 'Best for: Complete chapter overview' },
                  { id: 'hierarchical', title: '2. Hierarchical Concept Map', desc: 'Best for: Number systems, algebra & geometry' },
                  { id: 'flowchart', title: '3. Flowchart Map', desc: 'Best for: HCF, LCM, factorisation & operations' },
                  { id: 'classification', title: '4. Classification Map', desc: 'Best for: Fractions, triangles, quadrilaterals & numbers' }
                ].map((t) => {
                  const isRecommended = getRecommendedConceptMapType(chapter) === t.id;
                  return (
                    <button
                      key={t.id}
                      onClick={() => setConceptMapType(t.id)}
                      className={`text-left p-3 rounded-xl border-2 transition ${
                        conceptMapType === t.id
                          ? 'bg-violet-600 text-white border-violet-700 shadow-md'
                          : 'bg-white text-slate-800 border-slate-200 hover:border-violet-400'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <div className="font-bold text-xs">{t.title}</div>
                        {isRecommended && (
                          <span className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded-full uppercase ${
                            conceptMapType === t.id ? 'bg-teal-300 text-indigo-950' : 'bg-teal-100 text-teal-800'
                          }`}>
                            Auto
                          </span>
                        )}
                      </div>
                      <div className={`text-[11px] mt-0.5 ${conceptMapType === t.id ? 'text-violet-100' : 'text-slate-500'}`}>{t.desc}</div>
                    </button>
                  );
                })}
              </div>

              {/* TYPE 1: RADIAL MIND MAP */}
              {conceptMapType === 'radial' && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center py-2">
                  <div className="space-y-3">
                    {conceptBranches.slice(0, Math.ceil(conceptBranches.length / 2)).map((branch, idx) => (
                      <div key={idx} style={{ borderColor: branch.color, backgroundColor: branch.bg }} className="border-2 rounded-2xl p-3 shadow-sm">
                        <div style={{ color: branch.color }} className="font-extrabold text-sm mb-1">{branch.title}</div>
                        <ul className="text-xs text-slate-700 space-y-0.5">
                          {branch.items.map((it, j) => <li key={j}>• {it}</li>)}
                        </ul>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-center">
                    <div className="w-48 h-48 rounded-full bg-gradient-to-br from-indigo-600 via-violet-600 to-teal-500 text-white flex flex-col items-center justify-center text-center p-4 shadow-xl border-4 border-violet-200">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-teal-200">Unit {chapter.unitNo}</span>
                      <span className="font-extrabold text-base leading-tight mt-1">{chapter.name}</span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    {conceptBranches.slice(Math.ceil(conceptBranches.length / 2)).map((branch, idx) => (
                      <div key={idx} style={{ borderColor: branch.color, backgroundColor: branch.bg }} className="border-2 rounded-2xl p-3 shadow-sm">
                        <div style={{ color: branch.color }} className="font-extrabold text-sm mb-1">{branch.title}</div>
                        <ul className="text-xs text-slate-700 space-y-0.5">
                          {branch.items.map((it, j) => <li key={j}>• {it}</li>)}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TYPE 2: HIERARCHICAL CONCEPT MAP */}
              {conceptMapType === 'hierarchical' && (
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="inline-block bg-gradient-to-r from-indigo-600 via-violet-600 to-teal-600 text-white font-extrabold text-lg px-7 py-3 rounded-2xl shadow-md">
                      {chapter.unitNo}. {chapter.name}
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-3">
                    {conceptBranches.map((branch, idx) => (
                      <div
                        key={idx}
                        style={{ borderColor: branch.color, backgroundColor: branch.bg }}
                        className="border-2 rounded-2xl overflow-hidden shadow-sm flex flex-col"
                      >
                        <div style={{ backgroundColor: branch.color }} className="text-white p-3 text-center">
                          <div className="font-bold text-sm leading-tight">{branch.title}</div>
                          <div className="text-[11px] opacity-90 mt-0.5">{branch.subtitle}</div>
                        </div>
                        <div className="p-2.5 space-y-1.5 flex-1">
                          {branch.items.map((item, j) => (
                            <div key={j} style={{ borderColor: branch.color }} className="bg-white border rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-800 shadow-sm">
                              • {item}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TYPE 3: FLOWCHART MAP */}
              {conceptMapType === 'flowchart' && (
                <div className="flex flex-col items-center space-y-2 py-2">
                  {conceptBranches.map((branch, idx) => (
                    <React.Fragment key={idx}>
                      <div style={{ borderColor: branch.color, backgroundColor: branch.bg }} className="w-full max-w-2xl border-2 rounded-2xl p-4 shadow-sm">
                        <div className="flex items-center gap-2.5 mb-1.5">
                          <span style={{ backgroundColor: branch.color }} className="text-white text-xs font-bold px-3 py-0.5 rounded-full">STEP {idx + 1}</span>
                          <span className="font-extrabold text-sm text-slate-900">{branch.title}</span>
                        </div>
                        <div className="flex flex-wrap gap-2 pl-2">
                          {branch.items.map((it, j) => (
                            <span key={j} className="bg-white border border-slate-200 px-2.5 py-1 rounded-lg text-xs font-medium text-slate-700">{it}</span>
                          ))}
                        </div>
                      </div>
                      {idx < conceptBranches.length - 1 && (
                        <div className="text-violet-600 font-extrabold text-xl leading-none">↓</div>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              )}

              {/* TYPE 4: CLASSIFICATION MAP */}
              {conceptMapType === 'classification' && (
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="inline-block bg-indigo-900 text-white font-extrabold text-base px-6 py-2.5 rounded-xl shadow">
                      {chapter.unitNo}. {chapter.name}
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-3">
                    {conceptBranches.map((branch, idx) => (
                      <div key={idx} style={{ borderTopColor: branch.color }} className="border-2 border-t-8 border-slate-200 rounded-xl bg-white p-3 shadow-sm">
                        <div style={{ color: branch.color }} className="text-[10px] font-extrabold uppercase tracking-wider mb-1">Category {idx + 1}</div>
                        <div className="font-bold text-sm text-slate-900 mb-2">{branch.title}</div>
                        <div className="space-y-1.5">
                          {branch.items.map((it, j) => (
                            <div key={j} style={{ backgroundColor: branch.bg }} className="px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-800">{it}</div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 gap-3 text-base pt-2">
                <div className="p-3.5 rounded-xl bg-blue-50 border border-blue-200">
                  <b className="text-blue-900">Required TLM:</b> {unitPlan.tlm}
                </div>
                <div className="p-3.5 rounded-xl bg-violet-50 border border-violet-200">
                  <b className="text-violet-900">ICT Tools:</b> {unitPlan.ictTools}
                </div>
                <div className="p-3.5 rounded-xl bg-teal-50 border border-teal-200">
                  <b className="text-teal-900">Teacher&apos;s References:</b> {unitPlan.references}
                </div>
              </div>
            </div>

            {/* PAGE 4 OF 5: TEACHER'S REFLECTIONS */}
            <div className="bg-white rounded-2xl border-4 border-amber-500 p-6 md:p-8 shadow-md space-y-4">
              <span className="inline-block bg-amber-600 text-white text-xs font-bold px-3 py-1 rounded-full">PAGE 4 OF 5 • TEACHER&apos;S REFLECTIONS</span>
              <h3 className="text-2xl font-extrabold text-amber-950">Teacher&apos;s Reflections</h3>
              <textarea
                rows={8}
                placeholder="Write your reflections on student engagement, concepts needing reinforcement, and effectiveness of TLM/ICT tools..."
                value={unitPlan.teacherReflection}
                onChange={(e) => setUnitPlan({ ...unitPlan, teacherReflection: e.target.value })}
                className="w-full p-4 rounded-xl border-2 border-amber-300 bg-amber-50 text-base text-slate-800"
              />
            </div>

            {/* PAGE 5 OF 5: HEADMASTER / PRINCIPAL REFLECTION */}
            <div className="bg-white rounded-2xl border-4 border-emerald-500 p-6 md:p-8 shadow-md space-y-4">
              <span className="inline-block bg-emerald-600 text-white text-xs font-bold px-3 py-1 rounded-full">PAGE 5 OF 5 • HEADMASTER / PRINCIPAL&apos;S REFLECTION</span>
              <h3 className="text-2xl font-extrabold text-emerald-950">Headmaster / Principal&apos;s Reflection</h3>
              <textarea
                rows={8}
                placeholder="Remarks, observations, and suggestions by Headmaster / Principal..."
                value={unitPlan.hmReflection}
                onChange={(e) => setUnitPlan({ ...unitPlan, hmReflection: e.target.value })}
                className="w-full p-4 rounded-xl border-2 border-emerald-300 bg-emerald-50 text-base text-slate-800"
              />
              <p className="text-center text-sm font-bold text-indigo-900 border-t border-dashed border-slate-300 pt-3">
                Prepared by: {profile.name} &bull; {profile.designation} &bull; {profile.phone}
              </p>
            </div>
          </div>
        )}

        {/* ================= COLOURFUL PERIOD LESSON PLANS ================= */}
        {activeTab === 'lesson-plans' && currentPlan && (
          <div className="max-w-5xl mx-auto space-y-5">
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 flex flex-wrap justify-between items-center gap-3">
              <div>
                <h2 className="font-bold text-lg text-indigo-950">Period-wise Lesson Plans ({lessonPlans.length} Periods)</h2>
                <p className="text-xs text-slate-500">Every period plan starts on a new page when printed to PDF or exported to Word.</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button onClick={exportSelectedPeriodPdf} className="bg-rose-600 hover:bg-rose-700 text-white px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5">
                  <Printer className="w-3.5 h-3.5" /> Selected Period PDF
                </button>
                <button onClick={exportAllPeriodsPdf} className="bg-indigo-600 hover:bg-indigo-700 text-white px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5">
                  <Printer className="w-3.5 h-3.5" /> All {lessonPlans.length} Plans PDF
                </button>
                <button onClick={exportAllPeriodsWord} className="bg-blue-600 hover:bg-blue-700 text-white px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5">
                  <Download className="w-3.5 h-3.5" /> All Plans Word (.doc)
                </button>
              </div>
            </div>

            <div className="flex gap-2 overflow-x-auto pb-1">
              {lessonPlans.map((p, idx) => (
                <button
                  key={p.period}
                  onClick={() => setSelectedPeriodIdx(idx)}
                  className={`px-4 py-2 rounded-xl text-sm font-bold shrink-0 border transition ${
                    selectedPeriodIdx === idx
                      ? 'bg-gradient-to-r from-indigo-600 to-teal-600 text-white border-transparent shadow'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-indigo-50'
                  }`}
                >
                  Period {p.period}
                </button>
              ))}
            </div>

            <div className="bg-white rounded-2xl border-4 border-indigo-500 shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-indigo-700 via-violet-600 to-teal-600 text-white p-6">
                <div className="flex flex-wrap justify-between items-center gap-2 mb-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-teal-200">Mathematics with AI • Class {selectedClass}</span>
                  <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold">Period {currentPlan.period} of {lessonPlans.length}</span>
                </div>
                <h3 className="text-2xl font-extrabold">Unit {chapter.unitNo}. {chapter.name}</h3>
                <p className="text-indigo-100 text-base mt-1 font-medium">Focus: {currentPlan.focus}</p>
              </div>

              <div className="p-6 space-y-4">
                {[
                  { key: 'intro', label: '1. Introduction and Relevance of the Topic', border: 'border-blue-600', bg: 'bg-blue-50', title: 'text-blue-900' },
                  { key: 'prerequisites', label: '2. Prerequisites and Numerical Skills', border: 'border-teal-600', bg: 'bg-teal-50', title: 'text-teal-900' },
                  { key: 'keyConcepts', label: '3. Key Concepts / Key Words / Symbols / Formulae', border: 'border-violet-600', bg: 'bg-violet-50', title: 'text-violet-900' },
                  { key: 'pedagogy', label: '4. Conceptual Understanding through Pedagogical Strategies', border: 'border-amber-500', bg: 'bg-amber-50', title: 'text-amber-900' },
                  { key: 'problemSolving', label: '5. Problem Solving (Step-by-Step Worked Example)', border: 'border-emerald-600', bg: 'bg-emerald-50', title: 'text-emerald-900' },
                  { key: 'activity', label: '6. Guided Practice & Student Activities', border: 'border-pink-600', bg: 'bg-pink-50', title: 'text-pink-900' },
                  { key: 'assessment', label: '7. Assessment / Recapitulation', border: 'border-indigo-600', bg: 'bg-indigo-50', title: 'text-indigo-900' },
                  { key: 'homework', label: '8. Homework', border: 'border-rose-600', bg: 'bg-rose-50', title: 'text-rose-900' },
                  { key: 'reflection', label: '10. Teacher Reflection', border: 'border-purple-600', bg: 'bg-purple-50', title: 'text-purple-900' }
                ].map((sec) => (
                  <div key={sec.key} className={`border-l-4 ${sec.border} ${sec.bg} p-4 rounded-r-xl`}>
                    <label className={`block font-bold text-base mb-1.5 ${sec.title}`}>{sec.label}</label>
                    <textarea
                      rows={sec.key === 'problemSolving' ? 5 : 3}
                      value={currentPlan[sec.key]}
                      onChange={(e) => updateLessonField(selectedPeriodIdx, sec.key, e.target.value)}
                      className="w-full bg-white/90 border border-slate-200 rounded-lg p-3 text-base leading-relaxed text-slate-800 outline-none focus:ring-2 focus:ring-indigo-400"
                    />
                  </div>
                ))}
                <p className="text-center text-sm font-bold text-indigo-900 border-t border-dashed border-slate-300 pt-3">
                  Prepared by: {profile.name} &bull; {profile.designation} &bull; {profile.phone}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* ================= TEACHING RESOURCES ================= */}
        {activeTab === 'resources' && (
          <div className="max-w-5xl mx-auto space-y-6">
            <div className="bg-gradient-to-r from-teal-600 to-indigo-700 text-white p-6 rounded-2xl shadow-md">
              <h2 className="text-2xl font-bold">Teaching Resources: {chapter.name}</h2>
              <p className="text-teal-100 text-sm mt-1">Class {selectedClass} • Curated tools, classroom ideas, and external links for effective teaching.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
                <h3 className="font-bold text-indigo-950 text-base mb-2">Prescribed TLM &amp; Hands-On Ideas</h3>
                <p className="text-sm text-slate-700 mb-2"><b>Official TLM:</b> {chapter.tlm}</p>
                <ul className="text-sm text-slate-600 list-disc pl-5 space-y-1">
                  <li>Start with a 3-minute real-life warm-up puzzle related to {chapter.name}.</li>
                  <li>Use colour-coded chalk/markers to highlight steps and formulas.</li>
                  <li>Encourage peer checking before revealing final answers.</li>
                </ul>
              </div>
              <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
                <h3 className="font-bold text-indigo-950 text-base mb-2">Add Your Custom Resource / Link</h3>
                <form onSubmit={handleAddCustomResource} className="space-y-2.5">
                  <input
                    type="text"
                    placeholder="Resource title (e.g., Activity worksheet)"
                    value={newResTitle}
                    onChange={(e) => setNewResTitle(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-slate-300 text-sm"
                  />
                  <input
                    type="url"
                    placeholder="https://... (optional link)"
                    value={newResLink}
                    onChange={(e) => setNewResLink(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-slate-300 text-sm"
                  />
                  <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-1.5">
                    <Plus className="w-4 h-4" /> Save Resource
                  </button>
                </form>
                {customResources.length > 0 && (
                  <div className="mt-3 space-y-1.5">
                    {customResources.map((r) => (
                      <div key={r.id} className="text-sm bg-slate-50 p-2 rounded-lg border flex justify-between items-center">
                        <span className="font-medium text-slate-800">{r.title}</span>
                        {r.link && <a href={r.link} target="_blank" rel="noreferrer" className="text-indigo-600 text-xs font-bold flex items-center gap-1">Open <ExternalLink className="w-3 h-3" /></a>}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
              <h3 className="font-bold text-lg text-indigo-950 mb-4">Useful Ideas &amp; Links for Effective Mathematics Teaching</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {usefulLinks.map((lnk, i) => (
                  <a
                    key={i}
                    href={lnk.url}
                    target="_blank"
                    rel="noreferrer"
                    className="block p-4 rounded-xl border border-slate-200 hover:border-indigo-400 hover:bg-indigo-50/40 transition"
                  >
                    <div className="flex justify-between items-start gap-2">
                      <h4 className="font-bold text-sm text-indigo-900">{lnk.title}</h4>
                      <ExternalLink className="w-4 h-4 text-teal-600 shrink-0" />
                    </div>
                    <p className="text-xs text-slate-600 mt-1.5">{lnk.desc}</p>
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ================= REFERENCE LIBRARY ================= */}
        {activeTab === 'library' && (
          <div className="max-w-4xl mx-auto space-y-5">
            <h2 className="text-xl font-bold text-indigo-950">My Reference Library</h2>
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm divide-y">
              {libraryDocs.map((doc) => (
                <div key={doc.id} className="p-4 flex justify-between items-center gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center">
                      <BookOpen className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-bold text-sm text-slate-900">{doc.name}</p>
                      <p className="text-xs text-slate-500">Class {doc.classLevel} • {doc.year} • {doc.type}</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold bg-teal-100 text-teal-800 px-3 py-1 rounded-full">Loaded</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= TEACHER PROFILE ================= */}
        {activeTab === 'profile' && (
          <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
            <h2 className="text-xl font-bold text-indigo-950">Editable Teacher Profile</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { key: 'name', label: 'Teacher Name' },
                { key: 'designation', label: 'Designation' },
                { key: 'phone', label: 'Mobile Number' },
                { key: 'schoolName', label: 'School Name' },
                { key: 'subject', label: 'Subject' },
                { key: 'academicYear', label: 'Academic Year' }
              ].map((field) => (
                <div key={field.key}>
                  <label className="block text-xs font-bold text-slate-600 mb-1">{field.label}</label>
                  <input
                    type="text"
                    value={profile[field.key]}
                    onChange={(e) => setProfile({ ...profile, [field.key]: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-300 text-sm font-medium"
                  />
                </div>
              ))}
            </div>
            <button
              onClick={() => showToast('Teacher profile saved and updated across all documents!')}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-5 py-2.5 rounded-xl text-sm flex items-center gap-2"
            >
              <Check className="w-4 h-4" /> Save Profile
            </button>
          </div>
        )}
      </main>
    </div>
  );
}