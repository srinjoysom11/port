export const GITHUB = "https://github.com/srinjoysom11";
export const KNOT_REPO = `${GITHUB}/-K-NOT_THEORY`;
export const KNOT_SITE = "https://srinjoysom11.github.io/-K-NOT_THEORY/site/";
export const KNOT_PAPER = `${KNOT_REPO}/blob/main/research/exact/paper/len52.pdf`;
export const KNOT_LEAN = `${KNOT_REPO}/tree/main/research/exact/lean/Len52`;

export const projects = [
  {
    title: "Monte Carlo & Numerical Methods for Finance",
    description:
      "Pricing European, American, Asian and barrier options with Monte Carlo methods and numerical solutions of differential equations.",
    topics: "Finance, scientific computing",
    href: `${GITHUB}/Monte-Carlo-and-Numerical-Methods-for-Computational-Finance`,
    image: "/git1.png",
    alt: "Line chart of five simulated random paths",
  },
  {
    title: "Lattice Knot",
    description:
      "Investigating lattice knots by computation: generating knot words of various lengths and applying elementary operations to them.",
    topics: "Topology, knot theory",
    href: `${GITHUB}/Latticeknots`,
    image: "/git2.webp",
    alt: "Orange and green ropes tied together in a knot",
  },
  {
    title: "Playing With Networks",
    description:
      "Exploring computer networks: simulating a switch fabric, network programming, routing protocols and more.",
    topics: "Computer networks, network science",
    href: "https://github.com/skrj-gh/computer-networks",
    image: "/git3.jfif",
    alt: "Illustration of connected computers, servers and cloud services",
  },
  {
    title: "Trading Using Open Interest Data",
    description: "Bank Nifty trading using open interest and the put-call ratio.",
    topics: "Trading, options",
    href: `${GITHUB}/KRITI2024`,
    image: "/git4.jfif",
    alt: "The Bombay Stock Exchange tower",
  },
];

export const courses = [
  { topic: "Real Analysis", source: "Bartle & Sherbert, Carothers", remark: "1+0=1? Prove it." },
  { topic: "Complex Analysis", source: "Any Book", remark: "Analysing the 'Analytic'." },
  { topic: "Number Theory and Modern Algebra", source: "David Burton, I.N. Herstein", remark: "THE BEST (10/10)" },
  { topic: "Operating Systems", source: "XV6", remark: "Important for your systems job." },
  { topic: "Discrete Mathematics", source: "", remark: "1,2 ka 4.. Learn to count" },
  { topic: "Probability Theory", source: "", remark: "4cr ki naukri" },
  { topic: "Galois Theory", source: "", remark: "Some problems you cannot solve. (Iykyk)" },
  { topic: "Financial Mathematics I", source: "Conway", remark: "Commerce crash course." },
  { topic: "Stochastic Calculus", source: "Shreve II", remark: "Shake it up, shake it down. Speed it up now." },
  { topic: "FE II", source: "", remark: "F for Fun. F for Finance." },
  { topic: "Graph Theory", source: "", remark: "Emily in Paris. Euler in Königsberg." },
  { topic: "Numerical Analysis", source: "Jain, Iyengar, Jain", remark: "Comedy of Errors." },
  { topic: "Matrix Computation", source: "", remark: "Glitch in the matrix." },
];
