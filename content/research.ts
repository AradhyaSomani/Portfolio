/**
 * Research write-ups, in the order they are shown.
 * For a published paper, put the venue in `kind` and link the paper in `links`.
 */

export type Figure =
  | { type: "bars"; title: string; note: string; rows: { label: string; value: number; main?: boolean }[] }
  | { type: "intervals"; title: string; note: string; zero: string; groups: { label: string; rows: { label: string; value: number; low: number; high: number }[] }[] };

export type Paper = {
  title: string;
  /** What it is, such as "Working report" or the journal it appeared in. */
  kind: string;
  date: string;
  abstract: string;
  finding: string;
  links: { label: string; href: string }[];
  /** Id of a project on this site, if there is one. */
  project?: string;
  figure: Figure;
};

const gh = "https://github.com/AradhyaSomani";

export const papers: Paper[] = [
  {
    title: "Learning to hedge: deep hedging vs reinforcement learning vs Black-Scholes",
    kind: "Preregistered study",
    date: "November 2026",
    abstract:
      "Can a learned hedger beat the textbook on a short option, once trading costs money and the market model is wrong? I tested it on 10,000 held-out paths per scenario, scored only after the setup was frozen in git.",
    finding: "A network trained directly on tail risk cut it by 10% to 18% in all eight scenarios. Reinforcement learning made hedging cheaper, but not safer.",
    links: [
      { label: "Results", href: `${gh}/rl-derivative-hedging/blob/main/docs/results.md` },
      { label: "Preregistration", href: `${gh}/rl-derivative-hedging/blob/main/docs/preregistration.md` },
    ],
    project: "hedging",
    figure: {
      type: "intervals",
      title: "Change in tail risk against the textbook hedge",
      note: "Deep hedging’s CVaR 95% minus delta’s, with 95% intervals, by trading cost. Further left is safer.",
      zero: "Same as textbook",
      groups: [
        {
          label: "GBM market",
          rows: [
            { label: "0 bps", value: -0.114, low: -0.133, high: -0.095 },
            { label: "5 bps", value: -0.154, low: -0.175, high: -0.133 },
            { label: "10 bps", value: -0.199, low: -0.222, high: -0.176 },
            { label: "20 bps", value: -0.309, low: -0.337, high: -0.28 },
          ],
        },
        {
          label: "Heston market",
          rows: [
            { label: "0 bps", value: -0.127, low: -0.145, high: -0.108 },
            { label: "5 bps", value: -0.143, low: -0.165, high: -0.121 },
            { label: "10 bps", value: -0.176, low: -0.201, high: -0.152 },
            { label: "20 bps", value: -0.261, low: -0.291, high: -0.23 },
          ],
        },
      ],
    },
  },
  {
    title: "Where Indian bank lending sits relative to flood and cyclone hazard",
    kind: "Working report, team of two",
    date: "November 2026",
    abstract:
      "The first report from an ongoing project. It joins bank lending records from 2004 to 2026 with flood and cyclone hazard scores for India’s districts, and asks how much credit sits where the risk is high.",
    finding: "More than half of bank credit is booked in high-hazard districts. Mumbai alone books 21% of India’s credit, and without the six largest centres the share falls just below the population’s.",
    links: [{ label: "Read the report", href: `${gh}/climate-risk-bank-lending/blob/main/docs/report1_exposure.md` }],
    project: "climate",
    figure: {
      type: "bars",
      title: "Share in districts with high flood or cyclone hazard",
      note: "March 2026, population from the 2011 census. High means the top quarter of districts on either hazard. Credit counts where the loan is booked.",
      rows: [
        { label: "Bank credit", value: 56, main: true },
        { label: "Population", value: 51 },
        { label: "Bank credit without the six largest centres", value: 48, main: true },
        { label: "Districts", value: 42 },
      ],
    },
  },
  {
    title: "MammXAI reproduction: rebuilding a cancer-imaging model from its paper",
    kind: "Reproduction study",
    date: "December 2026",
    abstract:
      "A 2026 paper reports accuracy above 99% for detecting breast cancer in tissue slides, mammograms and ultrasound scans. I rebuilt the model from its description, trained it on public images and compared it with plain networks.",
    finding:
      "It came close on tissue slides, but not on mammograms. Averaged over the three, my rebuild reached 0.832 against the paper’s 0.996, and a plain VGG19 did slightly better at 0.843.",
    links: [],
    project: "mammxai",
    figure: {
      type: "bars",
      title: "Accuracy of the rebuilt model",
      note: "My validation accuracy on each kind of image, using the paper’s own split, which probably flatters the first two. The grey bar is the paper’s figure.",
      rows: [
        { label: "Tissue slides", value: 97.5, main: true },
        { label: "Ultrasound", value: 91.7, main: true },
        { label: "Mammograms", value: 60.6, main: true },
        { label: "Average in the paper", value: 99.6 },
      ],
    },
  },
];
