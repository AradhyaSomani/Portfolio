/**
 * Every project on the site, with the full technical write-up shown when it opens.
 * Fields marked with `?` can be left out.
 */

/** Accent colour of a project. Backgrounds are always charcoal. */
export type Tone = "ember" | "violet" | "cyan";
export type PreviewId = "sale" | "hedge" | "defect" | "seats" | "flood" | "bill" | "roles" | "scans" | "pitch" | "tone" | "finder";
export type Category = "ai" | "backend" | "web";

/** The title sits above the table and the caption below it. */
export type DataTable = { title?: string; caption?: string; head: string[]; rows: string[][] };

export type Project = {
  id: string;
  /** Main headline. */
  name: string;
  /** Sub headline, shown under the name. */
  tagline: string;
  summary: string;
  category: Category[];
  tone: Tone;
  preview: PreviewId;
  previewNote: string;
  stack: string[];
  repo?: string;
  demo?: string;
  facts: { label: string; value: string }[];
  problem: string;
  architecture: { name: string; tech: string; text: string }[];
  decisions: { title: string; text: string }[];
  code?: { file: string; note: string; text: string };
  /** Extra points for the card. A project with these gets the larger card when it comes first. */
  highlights?: string[];
  /** Exact settings or rules, shown under the architecture. */
  setup?: { title: string; rows: { label: string; value: string }[] };
  /** Tables about how it's built, shown after the settings. Results go in `tables`. */
  reference?: DataTable[];
  /** Questions the results answer. */
  questions?: { title: string; rows: { question: string; answer: string; text: string }[] };
  /** The first two also appear on the card. */
  metrics: { value: string; label: string }[];
  /** `digits` is the number of decimals shown. It is 3 if left out. */
  bars?: { caption: string; digits?: number; rows: { label: string; value: number; best?: boolean }[] };
  tables?: DataTable[];
  testing?: string[];
  limits?: string[];
  tools: { group: string; items: string }[];
};

export const categories: { id: Category; label: string }[] = [
  { id: "ai", label: "AI and ML" },
  { id: "backend", label: "Backend" },
  { id: "web", label: "Web apps" },
];

const gh = "https://github.com/AradhyaSomani";

/** Strongest first. The page shows them in this order. */
export const projects: Project[] = [
  {
    id: "hedging",
    name: "RL Derivative Hedging",
    tagline: "Can AI out-hedge Black-Scholes?",
    summary:
      "Selling an option means trading the stock to cover the risk. I trained neural networks to do that, then tested them against the textbook rule on 10,000 market paths per scenario that they had never seen.",
    highlights: [
      "Eight simulated markets, with trading costs from 0 to 20 basis points.",
      "PPO, SAC and deep hedging, against Black-Scholes delta and a tuned no-trade band.",
      "Deep hedging kept the lowest tail risk when I raised volatility, swapped the market model and added price jumps.",
      "Questions and metrics written down first, and the test set locked in code.",
    ],
    category: ["ai"],
    tone: "violet",
    preview: "hedge",
    previewNote: "Illustrative price paths. The worst few are lit.",
    stack: ["Python", "PyTorch", "Stable-Baselines3", "FastAPI", "Streamlit", "PostgreSQL"],
    repo: `${gh}/rl-derivative-hedging`,
    demo: "https://rl-derivative-hedging.streamlit.app/",
    facts: [
      { label: "Role", value: "Solo project" },
      { label: "Type", value: "Preregistered study" },
      { label: "Status", value: "Live demo" },
    ],
    problem:
      "The textbook hedge assumes trading is free and the market model is right. Neither is true, so I asked whether a learned hedger does better once both assumptions break.",
    architecture: [
      { name: "Markets", tech: "GBM and Heston", text: "Eight scenarios: two price models at trading costs of 0, 5, 10 and 20 bps." },
      { name: "P&L engine", tech: "NumPy and PyTorch", text: "One engine scores every strategy. Its differentiable copy is tested against the original." },
      { name: "Hedgers", tech: "PPO, SAC, deep hedging", text: "Compared with the Black-Scholes delta and a tuned no-trade band." },
      { name: "Evaluation", tech: "Paired bootstrap", text: "CVaR 95% on 10,000 held-out paths, median of 5 seeds, 2,000 resamples." },
      { name: "Serving", tech: "PostgreSQL, FastAPI", text: "About 1.1 million result rows, a five-page Streamlit app, and endpoints that run the frozen agents live." },
    ],
    decisions: [
      { title: "Train on the risk that matters", text: "Deep hedging backpropagates CVaR 95% through 5,000 simulated episodes per step. PPO and SAC learn from a per-step reward, which made hedging cheaper but not safer." },
      { title: "A test set locked in code", text: "The final evaluation refuses to run unless the agents-frozen git tag exists, and path loaders reject test seeds by default." },
      { title: "A baseline worth beating", text: "The no-trade band is tuned for each scenario on validation paths, so the learned agents face a strong, cost-aware rule." },
      { title: "One accounting engine", text: "The training environment adds no maths of its own. An agent scripted to return delta matches the delta baseline on 10,000 paths to within 7e-15." },
      { title: "A false win, caught", text: "On validation paths PPO beat delta on GBM at 20 bps with an interval that excluded zero. On the held-out test it was 0.006 worse, so I reported no win." },
      { title: "Every run is traceable", text: "Each run folder records its config hashes, path-file hash, seed and git commit." },
    ],
    setup: {
      title: "Experiment setup",
      rows: [
        { label: "Position", value: "Short one at-the-money call, strike 100, 30 trading days, rebalanced once a day" },
        { label: "GBM market", value: "20% volatility, where Black-Scholes is the true model" },
        { label: "Heston market", value: "κ 2, θ 0.04, ξ 0.3, ρ −0.7, where Black-Scholes is wrong" },
        { label: "What the agent sees", value: "Time to expiry, moneyness, its holding, the Black-Scholes delta, and variance on Heston" },
        { label: "What it controls", value: "A correction of up to 0.25 shares around delta" },
        { label: "Network", value: "Two hidden layers of 64 units, the same for every learned strategy" },
        { label: "Deep hedging", value: "5,000 paths per gradient step, learning rate 0.001, early stopping on validation CVaR. About 100 seconds a run on a CPU" },
        { label: "PPO", value: "1 million steps, after a 12-run reward grid and a 30-trial Optuna search" },
        { label: "SAC", value: "100,000 steps with default settings, on two of the scenarios" },
        { label: "Data split", value: "Separate seed ranges for training, validation and test, with a test that fails if they overlap" },
      ],
    },
    questions: {
      title: "Questions I fixed before testing",
      rows: [
        {
          question: "Does an RL agent cut tail loss at the same or lower cost?",
          answer: "No",
          text: "PPO beats delta on CVaR in 0 of 8 scenarios, and SAC in 0 of 2. Deep hedging, which isn’t RL, does it in 8 of 8.",
        },
        {
          question: "When the market model is wrong, does learning around it explain the gain?",
          answer: "Not detectably",
          text: "The edge over delta is 10% to 14% on Heston and 11% to 18% on GBM, where delta has the right model. The gain comes from handling costs and the tail.",
        },
        {
          question: "Does PPO come within 5% of deep hedging?",
          answer: "No",
          text: "Its CVaR is 18% to 22% worse at 10 and 20 bps.",
        },
      ],
    },
    code: {
      file: "src/hedge/agents/deep_hedging.py",
      note: "The loss is the average of the worst 5% of outcomes, and gradients flow through the whole trading episode.",
      text: `hedge_gain = (holdings * (paths[:, 1:] - paths[:, :-1])).sum(dim=1)
trades = torch.diff(torch.cat([flat, holdings, flat], dim=1), dim=1)
txn_cost = cost_rate * (paths * trades.abs()).sum(dim=1)
return premium - payoff + hedge_gain - txn_cost

def cvar_loss(cost: torch.Tensor, alpha: float = 0.95) -> torch.Tensor:
    """Mean of the worst \`\`1 - alpha\`\` share of costs in the batch."""
    k = max(1, int(np.ceil(cost.numel() * (1.0 - alpha) - 1e-9)))
    return torch.topk(cost, k).values.mean()`,
    },
    metrics: [
      { value: "8 of 8", label: "scenarios with lower tail risk than delta" },
      { value: "10–18%", label: "lower CVaR 95% with deep hedging" },
      { value: "0 of 8", label: "scenarios where PPO beat delta on tail risk" },
      { value: "90", label: "training runs, with five seeds per setup" },
    ],
    bars: {
      caption: "CVaR 95%, the average cost of the worst 5% of paths. GBM market, 10 bps trading cost. Lower is better.",
      rows: [
        { label: "Deep hedging", value: 1.17, best: true },
        { label: "No-trade band", value: 1.322 },
        { label: "Black-Scholes delta", value: 1.369 },
        { label: "PPO", value: 1.396 },
        { label: "SAC", value: 1.408 },
      ],
    },
    tables: [
      {
        caption: "Deep hedging’s CVaR 95% minus delta’s, with 95% intervals. Below zero is better.",
        head: ["Market", "0 bps", "5 bps", "10 bps", "20 bps"],
        rows: [
          ["GBM", "−0.114 (−0.133 to −0.095)", "−0.154 (−0.175 to −0.133)", "−0.199 (−0.222 to −0.176)", "−0.309 (−0.337 to −0.280)"],
          ["Heston", "−0.127 (−0.145 to −0.108)", "−0.143 (−0.165 to −0.121)", "−0.176 (−0.201 to −0.152)", "−0.261 (−0.291 to −0.230)"],
        ],
      },
      {
        caption: "Tail risk and average cost at 10 bps. Learned strategies are the median of five seeds. Lower is better.",
        head: ["Strategy", "CVaR 95%, GBM", "CVaR 95%, Heston", "Mean cost, GBM", "Mean cost, Heston"],
        rows: [
          ["Deep hedging", "1.170", "1.376", "0.249", "0.244"],
          ["No-trade band", "1.322", "1.503", "0.222", "0.238"],
          ["Black-Scholes delta", "1.369", "1.552", "0.278", "0.280"],
          ["PPO", "1.396", "1.629", "0.249", "0.246"],
          ["SAC", "1.408", "1.602", "0.257", "0.249"],
        ],
      },
      {
        caption: "Stress tests: CVaR 95% for agents frozen at GBM 10 bps, under conditions they never trained on.",
        head: ["Stress", "Deep hedging", "No-trade band", "Delta", "PPO", "SAC"],
        rows: [
          ["None", "1.170", "1.322", "1.369", "1.396", "1.408"],
          ["Volatility 30%, not 20%", "3.606", "4.029", "4.217", "4.198", "4.270"],
          ["Heston paths", "1.423", "1.534", "1.629", "1.632", "1.659"],
          ["Jumps added", "5.884", "5.939", "6.045", "6.066", "6.096"],
        ],
      },
    ],
    testing: [
      "121 tests with pytest and Hypothesis, run in CI on Python 3.10 and 3.12.",
      "The P&L engine is checked against an independent cash-account implementation.",
      "Validation results were reproduced digit for digit on a second machine.",
    ],
    limits: [
      "Simulated markets only: one option, one maturity, daily trading.",
      "Deep hedging saw about 150 million simulated trading days per run, against 1 million for PPO.",
      "When prices can jump, its edge over delta shrinks from 15% to 3%.",
      "Its costs vary more than delta’s, with a standard deviation of 0.49 against 0.45 at GBM 10 bps. It’s better on the tail, not in every sense.",
    ],
    tools: [
      { group: "Modelling", items: "PyTorch, Stable-Baselines3, Gymnasium, Optuna" },
      { group: "Serving", items: "FastAPI with 12 endpoints, PostgreSQL, Streamlit" },
      { group: "Data", items: "NumPy, Parquet, YAML configs" },
      { group: "Quality", items: "pytest, Hypothesis, GitHub Actions" },
    ],
  },
  {
    id: "fpl",
    name: "FPL Guide",
    tagline: "Fantasy football picks that beat the official forecast",
    summary:
      "A live site that predicts points for every Fantasy Premier League player, picks the best team for the money, plans transfers and chips, and tracks your rank during matches. It retrains itself every day, and friends can play score prediction leagues on it.",
    category: ["ai", "web"],
    tone: "cyan",
    preview: "pitch",
    previewNote: "Sample points. Each time they change, the best legal eleven and captain are picked again.",
    stack: ["Python", "LightGBM", "scikit-learn", "PuLP", "JavaScript", "Supabase"],
    repo: `${gh}/fpl-guide`,
    demo: "https://fpl-guide.vercel.app",
    facts: [
      { label: "Role", value: "Solo project" },
      { label: "Type", value: "Forecasting and live web app" },
      { label: "Status", value: "Live, updated daily" },
    ],
    problem:
      "Every week, FPL managers choose who to buy, start and captain, mostly on form and instinct. I wanted a forecast that is tested on every past gameweek, and a tool that turns it into a team.",
    architecture: [
      { name: "Data", tech: "Python, pandas", text: "Public FPL and match data for every season since 2022-23, downloaded again each day." },
      { name: "Goals model", tech: "Ridge Poisson regression", text: "Expected goals for both sides of every match, refit before each gameweek." },
      { name: "Points models", tech: "LightGBM", text: "Separate models for minutes, goals, assists, saves, bonus and defensive points, combined by the scoring rules." },
      { name: "Squad picker", tech: "Integer programming", text: "The best legal squad, line-up and captain for £100m over the coming gameweeks." },
      { name: "Live site", tech: "JavaScript, Vercel, Supabase", text: "Scores refresh every 30 seconds in matches, with provisional bonus, automatic subs, a feed of every goal and card, and an estimated rank." },
    ],
    setup: {
      title: "Model and solver settings",
      rows: [
        { label: "Goals model", value: "Attack, defence and home advantage for every club. Older matches lose half their weight every 20 gameweeks" },
        { label: "What it learns", value: "A blend of 75% expected goals and 25% actual goals, tuned on 2023-24 and 2024-25" },
        { label: "Promoted clubs", value: "Start from a shared level learned from earlier promoted clubs" },
        { label: "Tree models", value: "120 to 350 trees with 8 to 15 leaves, learning rate 0.03. Each earlier season counts for 25% less" },
        { label: "Defensive points", value: "Learns how far each player sits from the current hit rate for the position" },
        { label: "Availability", value: "Injury flags and return dates scale the chance of playing. With no flag, a missed training session in the news counts as 75%" },
        { label: "Cup matches", value: "Minutes in European and domestic cups help predict who starts and for how long. Pre-season minutes do that for gameweek 1" },
        { label: "Forecasts", value: "Points for each of the next 8 gameweeks" },
        { label: "Transfer plans", value: "6 gameweeks, each worth 5% less than the one before. A beam search keeps the 6 best plans at every step" },
        { label: "Squad rules", value: "2 keepers, 5 defenders, 5 midfielders, 3 forwards, £100m, and at most 3 from one club" },
        { label: "Search", value: "The 60 best and 15 cheapest players in each position, solved with CBC in under 60 seconds" },
        { label: "Bench", value: "Bench points count for a tenth, so money goes to the players who start" },
      ],
    },
    decisions: [
      { title: "Two forecasts, averaged", text: "One adds up goals, assists, clean sheets and bonus by the scoring rules. The other predicts points directly. The site shows the average of the two." },
      { title: "No peeking past the deadline", text: "Price, ownership and FPL’s own forecast come from the previous gameweek’s snapshot, so a test only uses what a manager could have known." },
      { title: "Players add up to their team", text: "The goals given to one side’s players are scaled to match what the goals model expects from that side." },
      { title: "An injury helps someone else", text: "When a player is out, the model sees the minutes that opens up for teammates in the same position." },
      { title: "It has to help twice", text: "Cup minutes made it better at saying who plays, so they stayed. Cup goals and tiredness after a midweek match didn’t help in both seasons, so I left them out." },
      { title: "Money for a player you can’t afford", text: "The site looks for a second transfer that frees enough money, and can plan the two together." },
      { title: "Chips change the plan", text: "Bench Boost counts all 15 players in full, and Triple Captain counts the captain once more. On a Free Hit, that week’s transfers don’t carry over." },
      { title: "Free Hit squads, built in the browser", text: "It weighs points against price at about 30 rates for each formation, then improves the best squads one or two swaps at a time." },
      { title: "Simple where data is thin", text: "Goalkeeper saves use a small Poisson formula, because there are too few keepers for tree models to beat it." },
      { title: "A bad download can’t break the site", text: "If the day’s data is damaged or incomplete, the job refuses to save it and yesterday’s predictions stay up." },
    ],
    code: {
      file: "engine/solver.py",
      note: "The squad picker as an integer programme: points for the line-up, the captain and a little for the bench.",
      text: `m += pulp.lpSum(
    w[g] * P[i]["x"][g] * (x[i, g] * (1 - bench) + c[i, g] + bench * s[i])
    for i, g in k)
m += pulp.lpSum(P[i]["price"] * s[i] for i in I) <= budget + 1e-6
for q, n in NEED.items():
    m += pulp.lpSum(s[i] for i in I if P[i]["pos"] == q) == n
for t in {p["team"] for p in P}:
    m += pulp.lpSum(s[i] for i in I if P[i]["team"] == t) <= 3`,
    },
    metrics: [
      { value: "5.01", label: "points per top-15 pick this season, against 4.27 for FPL’s own forecast" },
      { value: "10%", label: "smaller average miss than FPL’s forecast for regular starters" },
      { value: "38,632", label: "past player gameweeks predicted to test it" },
      { value: "30 s", label: "between live score updates" },
    ],
    questions: {
      title: "What the tests showed",
      rows: [
        {
          question: "Does it beat FPL’s own forecast?",
          answer: "Yes",
          text: "This season its top 15 picks average 5.01 points against 4.27. For regular starters it misses by 2.34 points on average, against 2.62.",
        },
        {
          question: "Does it beat picking players on form?",
          answer: "Yes",
          text: "By 0.83 points a pick this season and 1.01 last season.",
        },
        {
          question: "Can it call a single week?",
          answer: "Not reliably",
          text: "One week is mostly luck. For regular starters, predicted and actual points have a correlation of about 0.3.",
        },
      ],
    },
    bars: {
      digits: 2,
      caption: "Average points of each method’s top 15 picks per gameweek, 2026-27. Higher is better.",
      rows: [
        { label: "FPL Guide", value: 5.01, best: true },
        { label: "FPL’s own forecast", value: 4.27 },
        { label: "Recent form", value: 4.18 },
      ],
    },
    tables: [
      {
        title: "Accuracy by season",
        caption: "The average miss is in points per regular starter, and lower is better. FPL’s saved forecasts for 2025-26 are blank in 27 of 37 weeks, so they aren’t compared.",
        head: ["Season and measure", "FPL Guide", "FPL’s own forecast", "Recent form"],
        rows: [
          ["2026-27, top 15 picks", "5.01", "4.27", "4.18"],
          ["2025-26, top 15 picks", "5.04", "Not comparable", "4.03"],
          ["2026-27, average miss", "2.34", "2.62", "2.54"],
          ["2025-26, average miss", "2.32", "Not comparable", "2.51"],
        ],
      },
      {
        title: "How much each part helps",
        caption: "Squared error removed compared with a simple guess: the player’s own average, or the overall average for goals conceded and clean sheets. 0% means no better.",
        head: ["Prediction", "2026-27", "2025-26"],
        rows: [
          ["Saves", "27.1%", "24.1%"],
          ["Defensive points", "15.6%", "14.1%"],
          ["Goals conceded", "8.6%", "7.2%"],
          ["Chances created", "6.8%", "5.5%"],
          ["Goals", "6.5%", "3.1%"],
          ["Assists", "5.7%", "4.6%"],
          ["Bonus", "2.4%", "2.3%"],
          ["Clean sheets", "2.3%", "4.8%"],
        ],
      },
    ],
    testing: [
      "Every past gameweek was predicted using only what was known before its deadline.",
      "The accuracy test runs again after each finished gameweek, and won’t save if the data looks incomplete.",
      "Live rank is estimated from 320 real teams. Against FPL’s own rank for 80 other teams, the typical miss was 1% to 6%, and larger near the very top.",
      "Saved plans and leagues sit behind row-level security, and picks saved after kick-off score nothing.",
    ],
    limits: [
      "I improved the model using the same two seasons it is scored on, so part of the lead may not carry over.",
      "Only this season allows a fair comparison with FPL’s own forecast.",
      "The 75% for a missed training session is a fixed rule, because no archive says who trained in past seasons.",
      "It is a fan project with no link to FPL or the Premier League.",
    ],
    tools: [
      { group: "Models", items: "Python, pandas, LightGBM, scikit-learn, SciPy" },
      { group: "Optimiser", items: "PuLP with the CBC solver" },
      { group: "Site", items: "HTML, CSS and JavaScript with no framework, and eight Vercel functions" },
      { group: "Accounts and leagues", items: "Supabase with row-level security" },
      { group: "Automation", items: "A daily GitHub Actions job that retrains, predicts, collects news and commits" },
    ],
  },
  {
    id: "earnings",
    name: "Earnings Call Sentiment",
    tagline: "Does how a company sounds move its share price?",
    summary:
      "I scored the tone of 1,182 Indian earnings calls with a word list, FinBERT and a language model, then tested what the share price did next. Prices react within two days, and after that it’s too late to trade.",
    category: ["ai"],
    tone: "violet",
    preview: "tone",
    previewNote: "A sketch of the finding, not plotted data. Violet is a hopeful sentence and orange a worried one.",
    stack: ["Python", "PyTorch", "Hugging Face", "PostgreSQL", "FastAPI", "Streamlit"],
    repo: `${gh}/earnings-call-sentiment`,
    demo: "https://earnings-call-sentiment-analyzer.streamlit.app",
    facts: [
      { label: "Role", value: "Solo project" },
      { label: "Type", value: "Preregistered study" },
      { label: "Status", value: "Live demo" },
    ],
    problem:
      "After results, managers spend an hour answering analysts. I wanted to know if the tone of that call says anything about the share price that the reported numbers don’t already explain, and if anyone could trade on it.",
    architecture: [
      { name: "Collect", tech: "NSE filings, Tesseract", text: "Transcripts for the Nifty 100 from FY23 to FY26. Scanned PDFs are read with OCR." },
      { name: "Parse", tech: "pdfplumber", text: "120,503 speaker turns and 551,387 sentences, with roles and the start of the Q&A marked." },
      { name: "Score", tech: "Word list, FinBERT, Qwen3-4B", text: "Each gives a chance of positive, neutral or negative. The language model ran on a laptop." },
      { name: "Test", tech: "statsmodels", text: "An event study with controls, then a backtest that only uses what was known on the day." },
      { name: "Serve", tech: "PostgreSQL, FastAPI, Streamlit", text: "A read-only API and an app that show the finding, a company over time and single calls." },
    ],
    setup: {
      title: "Study design",
      rows: [
        { label: "Calls", value: "Companies in the Nifty 100 on the first day of each quarter, so past winners aren’t favoured" },
        { label: "Main signal", value: "Net tone minus the same company’s tone on its previous call" },
        { label: "Day 0", value: "The first session in which the call could be traded" },
        { label: "Windows", value: "Days 0 to 1 for the reaction, days 2 to 20 for any drift" },
        { label: "Normal return", value: "A market model against the Nifty 50, fitted 250 to 30 days before the call" },
        { label: "Controls", value: "Profit and revenue growth, market value, earlier return and volatility, and quarter effects" },
        { label: "Tests", value: "26 fixed in advance, with Holm’s correction for running that many" },
        { label: "Portfolio", value: "Buy the top fifth, short the bottom fifth, hold 20 sessions, at most 5% in one name" },
        { label: "Costs", value: "15 basis points for each trade" },
        { label: "Language model", value: "132,421 passages in about six hours. It reads the odds of each rating, so there is no random sampling" },
      ],
    },
    decisions: [
      { title: "Hypotheses before returns", text: "The questions, signals and expected signs were committed and tagged before any return was looked at." },
      { title: "A year kept closed", text: "The FY26 test refuses to run without the holdout-frozen git tag. It was run once." },
      { title: "A word list that needed fixing", text: "The standard finance dictionary counts “question” as negative. Dropping it cut Infosys’s negative share in Q&A from 11.9% to 4.7% of sentences." },
      { title: "Time read from the notice", text: "Transcripts rarely say when a call began, so the time comes from the filing before it. If it is unknown, the call counts from the next trading day." },
      { title: "The main model chosen early", text: "The word list was picked before FY26 opened. Two other models did better that year, and I didn’t switch, because that would be choosing with hindsight." },
      { title: "Every number has a commit", text: "Each results file records the commit that made it. A fresh clone gave the same signals and results from the saved scores." },
    ],
    code: {
      file: "src/ecs/backtest/portfolio.py",
      note: "Each call is ranked only against calls from the 90 days before it, so the backtest can’t see ahead.",
      text: `for c in calls.itertuples():
    peers = calls.signal[(calls.entry <= c.entry) & (calls.entry > c.entry - LOOKBACK)]
    rank = ((peers < c.signal).sum() + (peers <= c.signal).sum()) / (2 * len(peers))
    side.append(0 if len(peers) < MIN_CALLS else int(rank > 0.8) - int(rank < 0.2))`,
    },
    metrics: [
      { value: "1,182", label: "calls scored, from the Nifty 100" },
      { value: "0.8%", label: "extra two-day return when tone rises by one standard deviation" },
      { value: "3 of 26", label: "tests significant after correction, all in the first two days" },
      { value: "−0.44", label: "Sharpe ratio on the held-out year, where it needed 0.5" },
    ],
    questions: {
      title: "Questions I fixed before testing",
      rows: [
        {
          question: "Does tone explain the first two days?",
          answer: "Yes",
          text: "A one standard deviation rise in tone comes with 0.59% to 0.80% of extra return, and all three models find it.",
        },
        {
          question: "Does it predict the weeks after?",
          answer: "No",
          text: "None of the 13 tests on days 2 to 20 is significant, even before the correction.",
        },
        {
          question: "Is a language model better than a word list?",
          answer: "No clear difference",
          text: "Qwen3-4B leads on Sharpe ratio, and the word list leads on how much of the return it explains in unseen calls.",
        },
      ],
    },
    tables: [
      {
        title: "The result by year",
        caption: "The reaction is over two days for a one standard deviation rise in tone. The strategy trades after that, net of costs. One year of Sharpe ratio has a standard error of about 1.",
        head: ["Calls and model", "Two-day reaction", "Strategy, per year", "Sharpe ratio"],
        rows: [
          ["FY23 to FY25, word list (main)", "+0.80%", "−2.6%", "−0.59"],
          ["FY23 to FY25, FinBERT", "+0.59%", "−1.7%", "−0.36"],
          ["FY23 to FY25, Qwen3-4B", "+0.78%", "+0.1%", "0.04"],
          ["FY26, word list (main)", "+0.80%", "−1.8%", "−0.44"],
          ["FY26, FinBERT", "+0.65%", "+2.4%", "0.70"],
          ["FY26, Qwen3-4B", "+0.45%", "+3.5%", "0.95"],
        ],
      },
      {
        title: "The three tests that held",
        caption: "Change in tone against the return over days 0 and 1, on 657 calls from FY23 to FY25.",
        head: ["Model", "Effect", "95% interval", "Corrected p-value"],
        rows: [
          ["Word list", "+0.80%", "+0.48% to +1.11%", "0.006"],
          ["FinBERT", "+0.59%", "+0.34% to +0.84%", "0.009"],
          ["Qwen3-4B", "+0.78%", "+0.39% to +1.17%", "0.030"],
        ],
      },
      {
        title: "Agreement with 300 sentences I labelled",
        caption: "Labelled before seeing any model’s score. One reader’s view, so a guide only.",
        head: ["Model", "Accuracy", "Macro F1"],
        rows: [
          ["FinBERT", "0.767", "0.715"],
          ["Qwen3-4B", "0.643", "0.624"],
          ["Word list", "0.607", "0.505"],
          ["Always neutral", "0.547", "0.236"],
        ],
      },
    ],
    testing: [
      "Moving every call back 30 trading days shrinks the effect to between 0.05% and 0.16%, as it should.",
      "Shuffling the scores 1,000 times almost never gives an effect as large.",
      "30 calls were checked against their PDFs. About 20 of 3,100 speaker turns were wrong.",
      "141 test functions run in GitHub Actions, along with a check that the database schema loads.",
    ],
    limits: [
      "Tone may stand in for a surprise in the numbers. Analyst estimates aren’t free, so profit growth is the control.",
      "FY26 has only four quarters, so its reaction is similar in size but not significant by itself.",
      "About a quarter of company quarters have no usable transcript.",
    ],
    tools: [
      { group: "Language", items: "FinBERT, Qwen3-4B, the Loughran-McDonald dictionary" },
      { group: "Statistics", items: "Python, pandas, statsmodels, cvxpy" },
      { group: "Collection", items: "pdfplumber, Tesseract, BeautifulSoup" },
      { group: "Serving", items: "PostgreSQL, FastAPI, Streamlit" },
      { group: "Checks", items: "pytest, GitHub Actions" },
    ],
  },
  {
    id: "anomaly",
    name: "Industrial Anomaly Detection",
    tagline: "Spot the broken part",
    summary: "Finds factory defects after seeing only good parts. No defect was ever labelled for training.",
    category: ["ai"],
    tone: "cyan",
    preview: "defect",
    previewNote: "An illustration of the heatmap. Move across it to inspect the part.",
    stack: ["Python", "PyTorch", "OpenCV", "Gradio"],
    repo: `${gh}/industrial-anomaly-detection`,
    facts: [
      { label: "Role", value: "Solo project" },
      { label: "Type", value: "Computer vision" },
      { label: "Dataset", value: "MVTec AD, 15 categories" },
    ],
    problem:
      "Real production lines make very few defects, and each one looks different. That leaves too few examples to train an ordinary classifier, so the model has to learn what normal looks like instead.",
    architecture: [
      { name: "Input", tech: "256 × 256 images", text: "Good parts only. 15% are held out to set the decision threshold." },
      { name: "Features", tech: "WideResNet-50", text: "Frozen ImageNet backbone. Layers 2 and 3 give 1,536 channels on a 32 × 32 grid." },
      { name: "Memory bank", tech: "PatchCore", text: "Greedy coreset selection keeps 1% of normal patches, 522 to 3,409 per product." },
      { name: "Scoring", tech: "Nearest neighbour", text: "Distance to the closest normal patch becomes a smoothed heatmap." },
      { name: "App", tech: "Gradio", text: "Detects the product, picks its best model, and returns a heatmap, boxes and a verdict." },
    ],
    decisions: [
      { title: "Look up, don’t reconstruct", text: "On screws, the feature autoencoder scored 0.431, worse than a coin flip. Rotation, a stricter score and 512 px images didn’t rescue it (0.324, 0.346 and 0.424). PatchCore reached 0.940 on the same features, so reconstruction was the bottleneck." },
      { title: "Thresholds without defects", text: "The cut-off is the 95th percentile of held-out good images. Moving down from the 99th raised the pixel model’s zipper recall from 0.29 to 0.94." },
      { title: "Augmentation that can’t fake a defect", text: "Flips and rotations are used only where orientation doesn’t matter, because a flipped transistor is itself a defect." },
      { title: "Routing fixed by measuring it", text: "The first category detector misrouted 31% of defective images. Nearest neighbours on a global feature vector now gets all 1,725 test images right." },
      { title: "A loss that sees structure", text: "Plain pixel error blurs edges, and the blur looks like a defect. On bottles, scoring by SSIM instead lifted image AUROC from 0.883 to 0.951." },
      { title: "No checkerboards", text: "Transposed convolutions leave a grid pattern that reads as an anomaly. The decoder upsamples bilinearly and then convolves." },
    ],
    setup: {
      title: "Training and settings",
      rows: [
        { label: "Data", value: "MVTec AD, about 5,350 images. Each category has 60 to 400 good training images" },
        { label: "Split", value: "15% of the good training images held out with a fixed seed, for early stopping and thresholds" },
        { label: "Pixel autoencoder", value: "Four convolution stages down to 64 × 16 × 16, half MSE and half SSIM loss, Adam at 0.001 with a cosine schedule, batch 16, 200 epochs" },
        { label: "Feature autoencoder", value: "1 × 1 convolutions squeeze 1,536 channels to 200 and back, batch 8, 60 epochs" },
        { label: "PatchCore", value: "Features averaged over 3 × 3 neighbourhoods, 1% kept, Euclidean distance to the nearest stored patch" },
        { label: "Heatmap", value: "Distances upsampled to 256 × 256 and blurred with σ = 4. The image score is the highest value on the map" },
        { label: "Product detection", value: "Vote of the 5 nearest of 3,629 training images, on one global feature vector" },
        { label: "In the app", value: "A threshold slider from 0.5 to 1.5 times the default. Regions under 30 pixels are ignored" },
      ],
    },
    reference: [
      {
        title: "Which augmentations are safe",
        caption: "The rule is simple: never create something that would count as a defect.",
        head: ["Product type", "Categories", "Used", "Avoided"],
        rows: [
          ["Textures", "Carpet, grid, leather, tile, wood", "Flips, 90° rotations, brightness and contrast ±5%", "Noise and blur"],
          ["Looks the same when turned", "Bottle, hazelnut, metal nut, screw", "Flips, 90° rotations, brightness and contrast ±5%", "Strong colour changes"],
          ["Has a right way up", "Cable, capsule, pill, toothbrush, transistor, zipper", "Brightness and contrast ±5%", "Flips and rotations"],
        ],
      },
    ],
    code: {
      file: "src/patchcore.py",
      note: "Farthest-point sampling on a random 128-dimension projection picks the patches worth remembering.",
      text: `R = torch.randn(feats.shape[1], proj_dim, generator=g).to(device)
proj = torch.cat([feats[i:i + 50000].to(device) @ R for i in range(0, n, 50000)])
selected = torch.zeros(k, dtype=torch.long, device=device)
min_d = torch.full((n,), float("inf"), device=device)
last = torch.randint(n, (1,), generator=g).to(device)
for i in range(k):
    selected[i] = last[0]
    min_d = torch.minimum(min_d, ((proj - proj[last]) ** 2).sum(1))
    last = torch.argmax(min_d).unsqueeze(0)
return selected.cpu()`,
    },
    metrics: [
      { value: "0.982", label: "image AUROC, mean of 15 categories" },
      { value: "~11 ms", label: "per image on an Apple GPU" },
      { value: "0.980", label: "pixel AUROC for locating the defect" },
      { value: "13 of 15", label: "categories where PatchCore was best or tied" },
    ],
    bars: {
      caption: "Image AUROC, mean over 15 categories. 1.0 is perfect and 0.5 is a coin flip.",
      rows: [
        { label: "PatchCore, 1% of patches", value: 0.982, best: true },
        { label: "Feature autoencoder", value: 0.923 },
        { label: "Pixel autoencoder", value: 0.749 },
      ],
    },
    tables: [
      {
        caption: "Image AUROC for every category, and how well PatchCore locates the defect.",
        head: ["Category", "Pixel autoencoder", "Feature autoencoder", "PatchCore", "PatchCore, pixel level"],
        rows: [
          ["Bottle", "0.969", "1.000", "1.000", "0.986"],
          ["Cable", "0.319", "0.922", "0.998", "0.986"],
          ["Capsule", "0.674", "0.906", "0.978", "0.988"],
          ["Carpet", "0.488", "0.980", "0.991", "0.990"],
          ["Grid", "0.872", "0.860", "0.971", "0.981"],
          ["Hazelnut", "0.919", "0.998", "1.000", "0.988"],
          ["Leather", "0.764", "0.998", "1.000", "0.993"],
          ["Metal nut", "0.792", "0.995", "1.000", "0.986"],
          ["Pill", "0.840", "0.917", "0.954", "0.978"],
          ["Screw", "0.474", "0.431", "0.940", "0.974"],
          ["Tile", "0.647", "0.997", "1.000", "0.958"],
          ["Toothbrush", "0.986", "0.949", "0.928", "0.988"],
          ["Transistor", "0.645", "0.931", "0.998", "0.971"],
          ["Wood", "0.930", "0.987", "0.986", "0.944"],
          ["Zipper", "0.924", "0.975", "0.985", "0.987"],
        ],
      },
      {
        caption: "Keeping 1% of the patches instead of 10% costs nothing in accuracy.",
        head: ["Patches kept", "Image AUROC", "Pixel AUROC", "Size per category", "Build time", "Inference"],
        rows: [
          ["10%", "0.980", "0.981", "30–210 MB", "9 s to 6 min", "13–41 ms"],
          ["1%", "0.982", "0.980", "3–21 MB", "2–46 s", "11–12 ms"],
        ],
      },
    ],
    testing: [
      "Three training runs per category for the feature autoencoder: 0.923 ± 0.005.",
      "Both feature-based models share one backbone, resolution and validation split, so only the method differs.",
      "Category detection was measured on every test image, good and defective.",
    ],
    limits: [
      "One model per product category.",
      "Thresholds rest on 10 to 60 good images each, so they’re noisy.",
      "This PatchCore skips the paper’s score reweighting. The published version reports about 0.99.",
    ],
    tools: [
      { group: "Modelling", items: "PyTorch, torchvision, scikit-learn" },
      { group: "Vision", items: "OpenCV, scikit-image" },
      { group: "App", items: "Gradio" },
      { group: "Hardware", items: "CUDA, Apple MPS or CPU" },
    ],
  },
  {
    id: "climate",
    name: "Climate Risk in Bank Lending",
    tagline: "When the water rises",
    summary: "Research in progress on how much Indian bank lending sits in the path of floods and cyclones.",
    category: ["ai"],
    tone: "cyan",
    preview: "flood",
    previewNote: "Abstract terrain, not a real map.",
    stack: ["Python", "PyTorch", "LightGBM", "FastAPI", "PostGIS"],
    repo: `${gh}/climate-risk-bank-lending`,
    facts: [
      { label: "Role", value: "Data and ML, team of two" },
      { label: "Type", value: "Preregistered research" },
      { label: "Status", value: "In progress" },
    ],
    problem:
      "Banks report where they lend, and satellites record where it floods. This project joins the two, district by district, to measure exposure and what happens to local credit after a disaster.",
    architecture: [
      { name: "Sources", tech: "RBI, IMD, satellites", text: "Bank credit, cyclone tracks, flood extents and disaster records, each with a data card." },
      { name: "District panel", tech: "Census crosswalk", text: "640 districts matched across sources, from March 2004 to March 2026." },
      { name: "Models", tech: "PyTorch, LightGBM", text: "A U-Net maps floods from radar images. A second model scores flood risk on a 2 km grid." },
      { name: "Warehouse", tech: "PostGIS and DVC", text: "Versioned data behind table contracts that are checked automatically." },
      { name: "API", tech: "FastAPI", text: "Read-only. A stress figure without its interval is withheld." },
    ],
    decisions: [
      { title: "A model must earn its place", text: "Each one is kept only if it beats a simpler baseline on a metric set for it. Otherwise it’s published as a negative result." },
      { title: "Hypotheses before outcomes", text: "The event study was preregistered and tagged in git before anyone looked at credit around the disasters." },
      { title: "Spatial cross-validation", text: "The flood-risk model is tested on whole 2 × 2 degree blocks it never saw, so it can’t score well by memorising neighbours." },
      { title: "Leakage checks", text: "Models are retrained on shuffled labels. If one still scores well, something is leaking, and the model card says so." },
      { title: "A power check before the study", text: "On fake disaster dates, the usual randomisation test flagged Odisha’s cyclone districts in 21% to 57% of windows where nothing had happened. The study now takes the larger p-value of two tests." },
      { title: "Filling a gap in the flood record", text: "The global flood database has no map of Kerala’s 2018 floods, so I built one from Sentinel-1 radar and froze it before looking at any lending there." },
    ],
    setup: {
      title: "Data and models",
      rows: [
        { label: "Lending panel", value: "640 districts over 77 quarters, 98,560 rows, 98.8% of them with a figure" },
        { label: "Flood record", value: "147 satellite-mapped flood events in India, 2000 to 2018" },
        { label: "Cyclone record", value: "Official storm tracks since 1982. A district counts as exposed within 100 km of a cyclonic storm’s track" },
        { label: "Hazard score", value: "Nine flood and four cyclone indicators, combined three ways: average rank, fixed weights and PCA" },
        { label: "Flood mapper", value: "U-Net of depth 4 on two radar channels, Dice plus cross-entropy, 446 hand-labelled chips from 11 floods" },
        { label: "Flood risk", value: "LightGBM with 400 trees on terrain, rivers and land cover, for about 790,000 cells of 2 km" },
        { label: "Graph model", value: "Two-layer GraphSAGE over 640 districts and 1,745 shared borders" },
        { label: "Event study", value: "Seven main disasters from 2008 to 2020, matched difference-in-differences, four primary tests with Holm’s correction" },
      ],
    },
    code: {
      file: "src/cri/ml/tracking.py",
      note: "Every model passes through this gate, and the result is stored with its commit and data version.",
      text: `def record_gate(run, baseline_name, baseline_score, model_score,
                metric="", higher_is_better=True, margin=0.0):
    """Apply the gate (beat the baseline by more than \`margin\`)."""
    if higher_is_better:
        passed = model_score > baseline_score + margin
    else:
        passed = model_score < baseline_score - margin
    run.set_tags({"passed_gate": passed, "baseline_name": baseline_name})`,
    },
    metrics: [
      { value: "56%", label: "of bank credit is in districts with high flood or cyclone hazard" },
      { value: "640", label: "districts followed from 2004 to 2026" },
      { value: "2 of 3", label: "models passed their gates" },
      { value: "200+", label: "automated tests" },
    ],
    questions: {
      title: "What the first report found",
      rows: [
        {
          question: "Is lending concentrated in risky districts?",
          answer: "Slightly",
          text: "Districts with high flood or cyclone hazard book 56% of credit and hold 51% of the population.",
        },
        {
          question: "Is that only the big cities?",
          answer: "Mostly",
          text: "Mumbai’s two districts alone book 21% of India’s credit. Without the six largest credit centres the share falls to 48%.",
        },
        {
          question: "Is farm credit the most exposed to floods?",
          answer: "No",
          text: "24% of it is in high-flood districts, against 34% of all credit and 44% of credit to services.",
        },
      ],
    },
    tables: [
      {
        caption: "What sits in high or very high hazard districts, March 2026.",
        head: ["Hazard", "Districts", "Population", "Credit", "Deposits", "Credit without six metros"],
        rows: [
          ["Flood", "25%", "34%", "38%", "35%", "23%"],
          ["Cyclone", "24%", "30%", "49%", "42%", "39%"],
          ["Either one", "42%", "51%", "56%", "52%", "48%"],
        ],
      },
      {
        caption: "Every model against the baseline it had to beat.",
        head: ["Model", "Baseline", "Measured by", "Model vs baseline", "Gate"],
        rows: [
          ["U-Net flood mapper", "Otsu and fixed thresholds", "IoU on held-out floods", "0.628 vs 0.466", "Passed"],
          ["Flood susceptibility", "Flood count before 2012", "AUC on held-out blocks", "0.905 vs 0.880", "Passed"],
          ["District graph model", "Spatial lag", "RMSE, one event left out", "0.0447 vs 0.0312, lower is better", "Failed"],
        ],
      },
      {
        caption: "Flood mapping on two events the U-Net never trained on. IoU, higher is better.",
        head: ["Method", "India", "Bolivia", "Mean"],
        rows: [
          ["U-Net", "0.553", "0.702", "0.628"],
          ["U-Net with terrain added", "0.564", "0.666", "0.615"],
          ["Fixed threshold, VH", "0.432", "0.500", "0.466"],
          ["Fixed threshold, VV", "0.462", "0.394", "0.428"],
          ["Otsu threshold, VH", "0.243", "0.404", "0.324"],
        ],
      },
      {
        caption: "Predicting floods from 2012 on, in map blocks the model never saw. AUC, where 0.5 means no skill.",
        head: ["Model", "AUC"],
        rows: [
          ["LightGBM with the earlier flood count added", "0.949"],
          ["LightGBM, terrain and land cover only", "0.905"],
          ["Flood count before 2012, the baseline", "0.880"],
          ["Logistic regression", "0.850"],
          ["LightGBM trained on shuffled labels", "0.504"],
        ],
      },
    ],
    testing: [
      "Tests and contract checks run in CI on Python 3.10 and 3.12.",
      "MLflow logs each run’s parameters, data version, commit and hardware.",
      "The hazard scores were built on early years and tested on later ones: AUC 0.90 for floods and 0.92 for cyclones.",
    ],
    limits: [
      "The bank data shows credit and deposits by branch location, not defaults, so nothing here estimates losses.",
      "The flood record covers 2000 to 2018 and misses many short or urban floods.",
      "The flood share depends on the score: 36% to 42% across three versions, and 20% with the terrain model.",
      "One of the U-Net’s two shuffled-label checks didn’t fully collapse. It scored 0.261, against 0.142 for calling every pixel water.",
      "The stress test itself is still to come.",
    ],
    tools: [
      { group: "Machine learning", items: "PyTorch, LightGBM, scikit-learn, MLflow" },
      { group: "Geospatial", items: "PostGIS, GeoPandas, Earth Engine" },
      { group: "Data", items: "DVC, Parquet, table contracts" },
      { group: "Serving", items: "FastAPI" },
    ],
  },
  {
    id: "seats",
    name: "Box Office",
    tagline: "One seat, one winner",
    summary: "A live seat-booking app where the database itself refuses to sell the same seat twice.",
    category: ["web", "backend"],
    tone: "violet",
    preview: "seats",
    previewNote: "Pick a free seat. The others fill up as you watch.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL"],
    repo: `${gh}/ticket-booking-platform`,
    demo: "https://ticket-booking-platform-amber.vercel.app/",
    facts: [
      { label: "Role", value: "Solo project" },
      { label: "Type", value: "Full-stack web app" },
      { label: "Status", value: "Live on Vercel" },
    ],
    problem: "Two people tap the same seat in the same instant. Only one can have it, and both need to know straight away.",
    architecture: [
      { name: "Interface", tech: "Next.js 16", text: "Event search, a live seat map, QR tickets, check-in and an organiser dashboard." },
      { name: "Session", tech: "Supabase Auth", text: "Middleware refreshes the session cookie on every request for server-rendered pages." },
      { name: "Booking", tech: "PL/pgSQL over RPC", text: "Clients never write seats or bookings. Database functions check the caller and do it." },
      { name: "Guarantee", tech: "PostgreSQL", text: "Row locks, a partial unique index and Row Level Security policies." },
      { name: "Live updates", tech: "Supabase Realtime", text: "New bookings and holds reach every open seat map." },
    ],
    decisions: [
      { title: "Locks in a fixed order", text: "book_seats locks the requested rows with SELECT … FOR UPDATE, ordered by ID, so competing requests wait their turn." },
      { title: "An index as the backstop", text: "A partial unique index allows one active booking per seat. Even if the locking code had a bug, Postgres would refuse the second row." },
      { title: "All seats or none", text: "Lock, check and insert run in one transaction. If any seat is gone, the whole booking rolls back." },
      { title: "Rules checked twice", text: "Dates, prices and the four-seat limit are checked in the interface for speed and again in the database, where they can’t be bypassed." },
      { title: "No open write access", text: "Row Level Security has no insert or update rule for seats, bookings or holds. The browser can change them only by calling a function." },
      { title: "Holds that clean up after themselves", text: "Expired holds are ignored by the seat map and deleted by the next hold request, so no background job is needed." },
    ],
    setup: {
      title: "Rules the database enforces",
      rows: [
        { label: "Per booking", value: "Up to 4 seats, all or nothing" },
        { label: "Holds", value: "5 minutes. The seat is the table’s primary key, so it can only have one hold" },
        { label: "Seat maps", value: "1 to 20 rows by 1 to 20 columns, created in the same transaction as the event" },
        { label: "Premium rows", value: "1.5 times the base price, stored on the seat" },
        { label: "Timing", value: "No booking or cancelling once the event has started" },
        { label: "Check-in", value: "Only the organiser, and only once per booking" },
        { label: "Cancelled seats", value: "Back on sale at once, because the unique index covers active bookings only" },
        { label: "Who sees bookings", value: "Buyers see their own. Organisers see the ones for their events" },
      ],
    },
    reference: [
      {
        title: "Database functions",
        caption: "Every change to a seat or booking goes through one of these. Each checks who is calling.",
        head: ["Function", "What it does", "Refuses when"],
        rows: [
          ["create_event_with_seats", "Saves the event and generates every seat", "The date has passed, the price is negative or the grid is too big"],
          ["hold_seats", "Clears expired holds, then holds up to 4 seats for 5 minutes", "A seat is booked, or held by someone else"],
          ["release_hold", "Drops the caller’s own holds", "Never. Other people’s holds are left alone"],
          ["book_seats", "Locks, checks and books in one transaction", "A seat is taken, belongs to another event, or the event has started"],
          ["cancel_booking", "Marks the booking cancelled and frees the seat", "It isn’t the caller’s booking, or the event has started"],
          ["check_in", "Records the arrival time", "The caller isn’t the organiser, or the ticket was already used"],
          ["get_event_attendees", "Lists seats, buyers and arrivals", "The caller doesn’t own the event"],
        ],
      },
      {
        title: "Tables",
        head: ["Table", "Stores", "Key rule"],
        rows: [
          ["events", "Title, venue, date, price and grid size", "Price can’t be negative, and the date must be in the future when it’s created"],
          ["seats", "Label, position, category and price", "One label per event"],
          ["bookings", "Seat, buyer, status and arrival time", "One active booking per seat, by partial unique index"],
          ["holds", "Seat, buyer and expiry", "One hold per seat"],
          ["profiles", "Account ID and email", "Filled by a trigger when someone signs up"],
        ],
      },
    ],
    code: {
      file: "supabase/functions.sql",
      note: "Competing bookings queue on the row lock, then the loser gets a clear message.",
      text: `-- lock candidate rows in a fixed order to serialize concurrent attempts
perform 1
from seats s
where s.id = any(p_seat_ids)
order by s.id
for update;

select s.label into v_conflict_label
from seats s
join bookings b on b.seat_id = s.id and b.status = 'booked'
where s.id = any(p_seat_ids)
limit 1;

if v_conflict_label is not null then
  raise exception 'Seat % was just booked by someone else', v_conflict_label
    using errcode = 'P0003';
end if;`,
    },
    metrics: [
      { value: "1 of 15", label: "wins when 15 users race for the same seat" },
      { value: "5 min", label: "seat hold with a live countdown" },
      { value: "4", label: "seats per booking, all or nothing" },
      { value: "7", label: "database functions behind the app" },
    ],
    testing: [
      "A script creates 15 separate users, signs them all in at once, and has every one of them book the same seat.",
      "Across repeated runs, exactly one request succeeded and the rest were told the seat had just been booked.",
      "The test users and their bookings are deleted afterwards.",
    ],
    limits: [
      "Seat maps are rectangular grids of up to 20 by 20.",
      "There is no payment step. A booking is confirmed straight away.",
    ],
    tools: [
      { group: "Frontend", items: "Next.js 16, React, TypeScript, Tailwind CSS v4" },
      { group: "Backend", items: "Supabase Auth, Realtime and Storage" },
      { group: "Database", items: "PostgreSQL, PL/pgSQL, Row Level Security" },
      { group: "Hosting", items: "Vercel" },
    ],
  },
  {
    id: "stocks",
    name: "Indian Stock Finder",
    tagline: "Ask for a company in plain words",
    summary:
      "A research desk for the Indian market. It puts 5,648 listed companies through the same checks, scores the ones that pass the safety tests, and shows the figure behind every answer.",
    category: ["web"],
    tone: "violet",
    preview: "finder",
    previewNote: "Real searches and match counts, using prices of 24 December 2026. One dot is one company.",
    stack: ["JavaScript", "HTML", "CSS", "Lightweight Charts"],
    facts: [
      { label: "Role", value: "Solo project" },
      { label: "Type", value: "Screener and charting site" },
      { label: "Status", value: "Private site" },
    ],
    problem:
      "Stock screeners assume you already know what a PEG ratio is, and rarely say why a company made the list. I wanted one where you type what you’re after in plain words, and every result explains itself.",
    architecture: [
      { name: "Data", tech: "NSE and BSE files", text: "Prices, delivery, futures and warning lists from the exchanges, joined with company accounts and shareholdings." },
      { name: "Checks", tech: "53 rules", text: "Each has a limit, a plain question, a source and a sentence of evidence." },
      { name: "Score", tech: "Weighted areas", text: "Out of 100, for companies that make a profit, trade easily and aren’t on a warning list." },
      { name: "Search", tech: "Plain JavaScript", text: "Turns everyday words into rules, with no AI and no server." },
      { name: "Pages", tech: "Lightweight Charts", text: "Charts with 16 indicators, a watchlist, price alerts, market movers and a record of past signals." },
    ],
    setup: {
      title: "How the score works",
      rows: [
        { label: "Safety first", value: "A company must make a profit, own more than it owes, trade enough each day and be off the exchange’s warning lists" },
        { label: "Growth", value: "30 of 100 points. Sales, profit, order book and steady growth over 3 and 5 years" },
        { label: "Financial strength", value: "25 points. Debt, margin, interest cover and returns" },
        { label: "Earnings quality", value: "15 points. Whether profit arrives as cash, and whether the margin rose" },
        { label: "Management", value: "15 points. Promoter stakes, big investors and new shares issued" },
        { label: "Valuation", value: "15 points. Price against the sector, growth and the company’s own past" },
        { label: "Missing figures", value: "Never count as a fail. A company needs at least 12 known answers to get a score" },
        { label: "Your own mix", value: "The weights can be changed and the ranking updates in the browser. Any limit can be changed for a search" },
      ],
    },
    reference: [
      {
        title: "What the search understands",
        caption: "Matches among companies that passed the safety checks, using prices of 24 December 2026.",
        head: ["You type", "It looks for", "Matches"],
        rows: [
          ["Low debt and growing fast", "Sales and profit growth of 15% or more, debt below the owners’ money", "402"],
          ["Near 52 week high with low debt", "Within 5% of the high, debt below the owners’ money", "104"],
          ["P/E below 15 and promoters buying", "P/E under 15, and promoters raised their stake", "49"],
          ["Large pharma companies with ROE above 20", "Large healthcare companies with return on equity above 20%", "7"],
        ],
      },
    ],
    decisions: [
      { title: "Search without a language model", text: "More than 500 phrases map to rules, longest match first. It is instant, costs nothing to run, and always says which words it didn’t use." },
      { title: "It forgives typing", text: "“Growing fsat” is read as “fast”. A word is only corrected to one the site knows, and the page shows the change." },
      { title: "Evidence with every answer", text: "Each check writes its own sentence, such as “Sales grew 20% in the last full year”, and names its source and date." },
      { title: "The whole market in the browser", text: "All 5,648 companies load once. After that, searching, ranking and changing limits need no server." },
      { title: "The signals were put on trial", text: "I tested 11 chart signals on past prices and put the disappointing answer on the site." },
    ],
    code: {
      file: "app.js",
      note: "An area with no figures is left out and the rest are reweighted, so missing data never drags a score down.",
      text: `for (const c of C) {
  let t = 0, w = 0;
  for (const [k, g] of AREAS)
    if (c[k] != null) { t += W[g] * c[k] / 100; w += W[g]; }
  c.score = c.ok && w ? 100 * t / w : null;
}`,
    },
    metrics: [
      { value: "5,648", label: "listed companies checked" },
      { value: "53", label: "checks, each with its evidence" },
      { value: "1,477", label: "companies passed the safety tests and got a score" },
      { value: "0.7%", label: "the best signal’s lead over the average share after 20 days" },
    ],
    questions: {
      title: "What past prices showed",
      rows: [
        {
          question: "Do popular chart signals work by themselves?",
          answer: "Mostly not",
          text: "The best did 0.7% better than the average share over 20 trading days, before costs, and it didn’t hold up well every year.",
        },
        {
          question: "Does waiting for a dip help?",
          answer: "No",
          text: "Buying below the 20-day average, or with RSI under 50, did slightly worse than average.",
        },
        {
          question: "Did profit growth help?",
          answer: "Yes, in one year of data",
          text: "153 companies with profit up 50% or more did 6.5% better than the average company over the next year.",
        },
      ],
    },
    tables: [
      {
        title: "Signals against the average share",
        caption: "BSE closing prices from March 2024 to December 2026: 136 weekly dates and about 2,000 shares each time, including ones later delisted. Before taxes and charges.",
        head: ["Signal on", "After 20 days", "After 60 days", "Beat half of all shares"],
        rows: [
          ["Near a high, or settled after a fall", "+0.7%", "+1.3%", "55 times in 100"],
          ["Beating the market over three months", "+0.4%", "+1.1%", "50 times in 100"],
          ["Busy day, small price move", "+0.4%", "+0.5%", "53 times in 100"],
          ["Above its 50-day average", "+0.3%", "+0.8%", "50 times in 100"],
          ["Short-term upswing (EMA 5, 13, 26)", "+0.3%", "+0.5%", "50 times in 100"],
          ["Longer upswing (EMA 50 over 100)", "+0.2%", "+0.6%", "50 times in 100"],
          ["MACD turned up", "0.0%", "0.0%", "50 times in 100"],
          ["More buying on up days", "−0.1%", "−0.2%", "49 times in 100"],
          ["Closing above the day’s average price", "−0.1%", "+0.4%", "50 times in 100"],
          ["Below its 20-day average", "−0.2%", "−0.7%", "50 times in 100"],
          ["RSI below 50", "−0.3%", "−0.9%", "49 times in 100"],
        ],
      },
    ],
    testing: [
      "Each simulated purchase was made at the next day’s close, so no signal could use a price it hadn’t seen.",
      "“Slightly worse” is only said when it held in 2024, 2025 and 2026.",
    ],
    limits: [
      "A high score means more checks passed. It doesn’t mean the price will rise.",
      "Delivery and futures signals couldn’t be tested, because their past files weren’t available.",
      "It is for information only and isn’t advice.",
    ],
    tools: [
      { group: "Site", items: "JavaScript, HTML and CSS with no framework" },
      { group: "Charts", items: "Lightweight Charts by TradingView" },
      { group: "Data", items: "NSE and BSE daily files, company accounts and shareholding filings" },
      { group: "Devices", items: "Installs like an app, and settings follow you between devices" },
    ],
  },
  {
    id: "flash-sale",
    name: "Flash-Sale Inventory",
    tagline: "100 phones, 10,000 buyers",
    summary: "A flash-sale ordering system that never sells a phone it doesn’t have, even when servers crash halfway through.",
    category: ["backend"],
    tone: "ember",
    preview: "sale",
    previewNote: "Each block is a phone. This is a simplified simulation, with 12 buyers reading the stock at the same moment.",
    stack: ["Python", "FastAPI", "Redis", "PostgreSQL", "Docker"],
    repo: `${gh}/flash-sale-inventory`,
    facts: [
      { label: "Role", value: "Solo project" },
      { label: "Type", value: "Distributed backend" },
      { label: "Runs on", value: "Docker Compose" },
    ],
    problem:
      "Thousands of requests race for one counter that must never drop below zero, while the network, the payment provider and the servers can all fail at the worst moment.",
    architecture: [
      { name: "Request", tech: "POST /orders", text: "Each click carries an Idempotency-Key, so a retry returns the original order." },
      { name: "Fast gate", tech: "Redis and Lua", text: "One script checks the key, the buyer limit and the stock, then reserves. About 99% of buyers stop here." },
      { name: "Source of truth", tech: "PostgreSQL", text: "Stores the order and raises the held count under CHECK (held <= total)." },
      { name: "Payment", tech: "FastAPI webhooks", text: "Charges are idempotent. Each webhook ID is saved in the same transaction as the state change." },
      { name: "Safety net", tech: "Reaper worker", text: "Every 500 ms it expires unpaid holds, chases missing webhooks and rebuilds Redis if it’s empty." },
    ],
    decisions: [
      { title: "Two independent guards", text: "Redis never decrements below zero, and a Postgres constraint rejects the commit if Redis is ever wrong." },
      { title: "Write order that fails safe", text: "Reserving writes Redis first, then Postgres. Releasing does the reverse. A crash in between can strand a unit for a while, but never create one." },
      { title: "A seven-state order machine", text: "Every transition locks the order row with SELECT … FOR UPDATE and is checked against the allowed edges, so buyer, webhook and worker can’t apply conflicting moves." },
      { title: "Late money becomes a refund", text: "If a payment succeeds after its hold expired, the order moves to REFUND_REQUIRED instead of selling the unit twice." },
      { title: "An unknown payment isn’t a failed one", text: "If the provider doesn’t answer, the unit stays held. The charge may have gone through, so the reaper asks the provider and settles it later." },
      { title: "A log of every move", text: "Each state change adds a row to an append-only order_events table, with its reason, in the same transaction." },
    ],
    setup: {
      title: "Rules and timings",
      rows: [
        { label: "Stock", value: "100 phones in three warehouses: Mumbai 40, Delhi 35, Bengaluru 25. Filled in that order" },
        { label: "Per buyer", value: "One live order, checked in Redis and again by a partial unique index" },
        { label: "Reservation", value: "Held for 30 seconds, then expired" },
        { label: "Payment", value: "20 seconds to settle once it starts. The provider is asked before a hold is dropped" },
        { label: "Reaper", value: "Runs every 500 ms. Several copies can run at once, because every action takes a row lock" },
        { label: "Stranded holds", value: "A Redis hold with no order behind it is released after 5 seconds" },
        { label: "Test machine", value: "Two shared vCPUs running four API processes, both databases and the load generator" },
        { label: "Load", value: "10,000 buyers, each sending a reservation at the start of the sale" },
      ],
    },
    reference: [
      {
        title: "Order states",
        caption: "Stock goes back exactly once, on the move from a state that holds a unit to one that doesn’t.",
        head: ["State", "Holds a unit", "Can move to"],
        rows: [
          ["RESERVED", "Yes", "PAYMENT_PENDING, EXPIRED, CANCELLED"],
          ["PAYMENT_PENDING", "Yes", "CONFIRMED, PAYMENT_FAILED, EXPIRED, CANCELLED"],
          ["CONFIRMED", "Yes", "Final"],
          ["PAYMENT_FAILED", "No", "Final"],
          ["EXPIRED", "No", "REFUND_REQUIRED, if money arrives late"],
          ["CANCELLED", "No", "REFUND_REQUIRED, if money arrives late"],
          ["REFUND_REQUIRED", "No", "Final"],
        ],
      },
      {
        title: "API",
        head: ["Endpoint", "What it does", "Answers"],
        rows: [
          ["POST /orders", "Reserves one phone", "201 new, 200 repeat of the same request, 409 already holding one, 410 sold out"],
          ["POST /orders/{id}/pay", "Starts the payment, safe to repeat", "202 started, 200 already settled, 410 hold expired"],
          ["POST /orders/{id}/cancel", "Gives the phone back", "200 cancelled, 409 too late"],
          ["POST /payments/callback", "Receives payment webhooks", "Applied once. Duplicates are reported and ignored"],
          ["GET /orders/{id}/events", "Shows every state the order went through", "The full history, with reasons"],
          ["GET /admin/audit", "Checks every invariant", "Pass, or a list of problems"],
        ],
      },
    ],
    code: {
      file: "app/redis_store.py",
      note: "The heart of the reservation script. Redis runs it as one indivisible step.",
      text: `-- First warehouse (in priority order) that still has stock.
for wh in string.gmatch(whs, '[^,]+') do
  local left = tonumber(redis.call('HGET', stock, wh) or '0')
  if left > 0 then
    redis.call('HINCRBY', stock, wh, -1)
    redis.call('SET', idem, order_id, 'EX', idem_ttl)
    redis.call('SET', buyer, order_id, 'EX', meta_ttl)
    -- not yet committed to Postgres; the reaper cleans it up if we crash
    redis.call('ZADD', pending, now_ms, order_id)
    return {'OK', order_id, wh}
  end
end
return {'SOLD_OUT', '', ''}`,
    },
    metrics: [
      { value: "0", label: "units oversold in every failure test" },
      { value: "~150 ms", label: "median reservation with 10,000 buyers at once" },
      { value: "~600 ms", label: "99th percentile, whole stack on 2 vCPUs" },
      { value: "~1 s", label: "to rebuild a wiped Redis from Postgres" },
    ],
    tables: [
      {
        caption: "Each run started with 100 phones and 10,000 buyers.",
        head: ["Scenario", "What happened", "Sold", "Oversold"],
        rows: [
          ["Normal sale", "All 10,000 buyers served in about 7 s", "100", "0"],
          ["API killed, back after 5 s", "8,687 requests failed, and every expired hold was resold", "100", "0"],
          ["Redis wiped mid-sale", "Rebuilt from Postgres in about 1 s", "100", "0"],
          ["Hostile payment provider", "106 lost webhooks settled by reconciliation", "100", "0"],
        ],
      },
    ],
    testing: [
      "Nine failure scenarios run against the live stack, including one where Redis is deliberately wrong.",
      "Unit tests cover the state machine’s allowed and forbidden moves.",
      "A load generator and three chaos scripts each finish with an audit of every invariant.",
      "The audit compares stock, orders, buyers and charges, and fails if Redis ever shows more stock than exists.",
    ],
    limits: [
      "One unit per order, with no rate limiting or user login.",
      "The payment provider is a simulator, and refunds are recorded but not paid out.",
      "Rebuilding Redis isn’t atomic while orders are coming in. The Postgres constraint covers that gap.",
    ],
    tools: [
      { group: "API", items: "Python, FastAPI" },
      { group: "Data", items: "PostgreSQL, Redis, Lua" },
      { group: "Infrastructure", items: "Docker Compose" },
      { group: "Testing", items: "pytest, aiohttp load generator" },
    ],
  },
  {
    id: "tech-club-portal",
    name: "Tech Club Portal",
    tagline: "Three roles, one club",
    summary: "Events, meetings, RSVPs and attendance for a student club, with access that depends on who you are.",
    category: ["web"],
    tone: "ember",
    preview: "roles",
    previewNote: "What each role can reach. Choose one to compare.",
    stack: ["JavaScript", "Node.js", "Express", "MongoDB"],
    repo: `${gh}/tech-club-portal`,
    demo: "https://tech-club-portal.onrender.com",
    facts: [
      { label: "Role", value: "Solo project" },
      { label: "Type", value: "Full-stack web app" },
      { label: "Status", value: "Live on Render" },
    ],
    problem:
      "A club’s events, meetings and member details need one home, but visitors, members and organisers shouldn’t all see or change the same things.",
    architecture: [
      { name: "Dashboard", tech: "HTML, CSS, JavaScript", text: "One role-aware page, built without a framework." },
      { name: "Sign-in", tech: "JWT and Google", text: "Password or Google sign-in returns a signed token that lasts four hours." },
      { name: "Access check", tech: "Express middleware", text: "One function verifies the token and a second checks the role." },
      { name: "API", tech: "Node.js, Express", text: "22 routes for profiles, events, meetings, announcements and admin." },
      { name: "Data", tech: "MongoDB Atlas", text: "Four Mongoose models: users, events, meetings and announcements." },
    ],
    decisions: [
      { title: "Access enforced on the server", text: "The dashboard hides what a role can’t use, but the API is what refuses it, so a tampered request still gets a 403." },
      { title: "Reset links that can’t be stolen from the database", text: "Only a SHA-256 hash of each reset token is stored, and it expires after an hour." },
      { title: "A profile form can’t promote you", text: "Profile updates copy only ten named fields, so adding a role to the request does nothing. Only an admin route can change it." },
      { title: "No accidental lockout", text: "Admins can’t delete their own account through the API." },
      { title: "One account per person", text: "Signing in with Google links to an account that already uses that email as its username, instead of creating a second one." },
      { title: "The same reply for unknown accounts", text: "Asking to reset a password gives the same answer when the account doesn’t exist, so the form doesn’t reveal who has one." },
    ],
    setup: {
      title: "Accounts and security",
      rows: [
        { label: "Passwords", value: "Hashed with bcrypt at 10 rounds, and never sent back by the API" },
        { label: "Sessions", value: "A signed token with the user’s ID, name and role, valid for four hours" },
        { label: "Google sign-in", value: "The server verifies Google’s token itself, then links it to the account that uses that email as its username" },
        { label: "Password reset", value: "A random 32-byte token by email, valid for one hour and for one use" },
        { label: "Consent", value: "Sign-up is refused without it, and the date is stored with the account" },
        { label: "Profile edits", value: "Ten allowed fields. Anything else in the request is ignored" },
      ],
    },
    reference: [
      {
        title: "Who can do what",
        head: ["Action", "User", "Member", "Admin"],
        rows: [
          ["See events, edit own profile", "Yes", "Yes", "Yes"],
          ["See meetings and RSVP", "No", "Yes", "Yes"],
          ["Read announcements", "No", "Yes", "Yes"],
          ["Open the member directory and profiles", "No", "Yes", "Yes"],
          ["Schedule meetings, take attendance", "No", "No", "Yes"],
          ["Post and delete announcements", "No", "No", "Yes"],
          ["Change roles, delete users, see totals", "No", "No", "Yes"],
        ],
      },
      {
        title: "API routes",
        caption: "All 22 routes, under /api.",
        head: ["Area", "Routes", "Open to"],
        rows: [
          ["Sign-in", "POST signup, login, auth/google, forgot-password, reset-password", "Everyone"],
          ["Own account", "GET and PUT profile/me, POST profile/change-password", "Signed in"],
          ["Events", "GET events", "Signed in"],
          ["Members", "GET members, GET profile/:username", "Member, Admin"],
          ["Meetings", "GET meetings, POST meetings/:id/rsvp", "Member, Admin"],
          ["Running meetings", "POST meetings, POST meetings/:id/attendance", "Admin"],
          ["Announcements", "GET for members. POST and DELETE for admins", "Member, Admin"],
          ["Admin", "GET stats, GET and DELETE users, PATCH a user’s role", "Admin"],
        ],
      },
      {
        title: "Data models",
        head: ["Model", "Stores"],
        rows: [
          ["User", "Login details, role, profile, consent date and reset token hash"],
          ["Event", "Title, date, location and description"],
          ["Meeting", "Date, time, agenda, a list of RSVPs, and attendance per member"],
          ["Announcement", "Title, text, author and date"],
        ],
      },
    ],
    code: {
      file: "backend/server.js",
      note: "Every protected route passes through authenticate, then requireRole.",
      text: `function requireRole(...allowedRoles) {
  return (req, res, next) => {
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ error: "You do not have permission to do this" });
    }
    next();
  };
}

app.post("/api/meetings", authenticate, requireRole("Admin"), ...);`,
    },
    metrics: [
      { value: "3", label: "roles with separate access" },
      { value: "22", label: "API routes" },
      { value: "2", label: "ways to sign in" },
      { value: "4 h", label: "before a session expires" },
    ],
    limits: ["Sessions last four hours, with no refresh token.", "The free server sleeps when idle, so a first visit can take 30 to 50 seconds."],
    tools: [
      { group: "Frontend", items: "HTML, CSS, JavaScript" },
      { group: "Backend", items: "Node.js, Express, Nodemailer" },
      { group: "Security", items: "JWT, bcrypt, Google OAuth" },
      { group: "Data and hosting", items: "MongoDB Atlas, Mongoose, Render" },
    ],
  },
];

/** Shown in the Awards section instead of the project grid. */
export const awardProject: Project = {
  id: "retailmatch",
  name: "RetailMatch",
  tagline: "The bill checker",
  summary: "Reads supplier bills with Claude, drafts the purchase entry, and flags what doesn’t add up for a person to review.",
  category: ["ai"],
  tone: "ember",
  preview: "bill",
  previewNote: "A made-up bill showing the kinds of errors it flags.",
  stack: ["Python", "Claude API", "Streamlit", "SQLite"],
  facts: [
    { label: "Award", value: "Winner" },
    { label: "Contest", value: "Techvisk AI Retail ERP Build Contest, 2026" },
    { label: "Built in", value: "One week" },
    { label: "Type", value: "AI document processing" },
  ],
  problem: "Shops lose money to small mistakes in supplier bills: a wrong tax rate, a short delivery, the same invoice sent twice.",
  architecture: [
    { name: "Bill in", tech: "Supplier invoice", text: "A new bill arrives and needs to be entered." },
    { name: "Read", tech: "Claude API", text: "Claude pulls the details out of the bill." },
    { name: "Draft", tech: "Python", text: "The purchase entry is filled in, ready to check." },
    { name: "Check", tech: "Matching rules", text: "Looks for overcharges, short supply, GST errors and duplicates." },
    { name: "Review", tech: "Streamlit", text: "A person sees every flag and makes the final call." },
  ],
  decisions: [
    { title: "A person has the last word", text: "RetailMatch drafts and flags. It never settles a disputed bill on its own." },
    { title: "Tested on planted mistakes", text: "76 problems were hidden across 80 bills it hadn’t seen, so its catch rate could be measured." },
    { title: "Cheap enough for a small shop", text: "Each bill costs roughly ₹0.20 to process." },
  ],
  reference: [
    {
      title: "What it looks for",
      head: ["Problem", "What goes wrong"],
      rows: [
        ["Overcharge", "The bill asks for more than it should"],
        ["Short supply", "Fewer units arrive than the bill lists"],
        ["GST error", "The tax on the bill is wrong"],
        ["Duplicate", "The same bill comes in twice"],
      ],
    },
  ],
  metrics: [
    { value: "75 of 76", label: "planted problems caught" },
    { value: "80", label: "unseen bills in the test" },
    { value: "₹0.20", label: "per bill, roughly" },
  ],
  tools: [
    { group: "AI", items: "Claude API" },
    { group: "App", items: "Python, Streamlit" },
    { group: "Data", items: "SQLite" },
  ],
};

/** Shown under Research, not in the grid. */
export const researchProjects: Project[] = [
  {
    id: "mammxai",
    name: "MammXAI Reproduction",
    tagline: "Rebuilding a cancer-imaging paper",
    summary: "An independent rebuild of a 2026 breast cancer imaging model, with eight ways to explain each prediction.",
    category: ["ai"],
    tone: "violet",
    preview: "scans",
    previewNote: "Abstract shapes, not medical images. Each tile stands for one explanation method.",
    stack: ["Python", "TensorFlow", "Streamlit"],
    facts: [
      { label: "Type", value: "Paper reproduction" },
      { label: "Field", value: "Medical imaging" },
      { label: "Status", value: "Runs locally" },
    ],
    problem:
      "A 2026 paper reports accuracy above 99% for detecting breast cancer across three kinds of image. I rebuilt the model from its description to see what holds up.",
    architecture: [
      { name: "Images", tech: "Three modalities", text: "Histopathology, mammogram and ultrasound, sorted into benign and malignant." },
      { name: "Backbone", tech: "EfficientNetV2-S", text: "Starts from ImageNet weights, with preprocessing matched to them." },
      { name: "Attention", tech: "Transformer block", text: "Four-head self-attention over the image features." },
      { name: "Capsules", tech: "Dynamic routing", text: "Ten 16-dimension capsules, refined over three routing steps." },
      { name: "Explanations", tech: "Streamlit", text: "Eight methods, from Grad-CAM to LIME, plus a written summary." },
    ],
    decisions: [
      { title: "A leak-free option", text: "The paper augments images before splitting, so copies of one image can land in both sets. A second mode splits first." },
      { title: "Rebuilt the missing data", text: "The paper’s merged mammogram set isn’t public, so I assembled one from InBreast, MIAS and CBIS-DDSM." },
      { title: "Gaps written down", text: "Where the paper leaves out layer sizes or sampling settings, the README lists the values I chose." },
      { title: "Baselines and ablations", text: "VGG, ResNet-50, ConvNeXt and versions without the transformer or capsules train from the same script." },
    ],
    setup: {
      title: "Training settings",
      rows: [
        { label: "Input", value: "224 × 224 images. The backbone turns each into 49 patches of 1,280 channels" },
        { label: "Training order", value: "Histopathology, then mammograms, then ultrasound. Each stage starts from the last one’s best weights" },
        { label: "Optimiser", value: "Adam at 0.00001, batch 32, up to 50 epochs" },
        { label: "Early stopping", value: "After 3 epochs without improvement, or 7 for ResNet-50 and ConvNeXt-Tiny" },
        { label: "Augmentation", value: "Three extra copies of each histopathology and ultrasound image: rotated, shifted, zoomed, sheared, flipped or brightened" },
        { label: "Balance and split", value: "Equal numbers of each class by random under-sampling, then 80:20 with a fixed seed" },
        { label: "Filled in by me", value: "Hidden layers of 256 and 128 units, with dropout of 0.5 and 0.1. The paper doesn’t give them" },
        { label: "Baselines", value: "VGG16, VGG19, ResNet-50 and ConvNeXt-Tiny, each with two dense layers of 4,096 units" },
      ],
    },
    reference: [
      {
        title: "Where the images came from",
        caption: "The last two columns count images per class after augmentation, balancing and the split.",
        head: ["Type", "Source", "Benign", "Malignant", "Training, per class", "Validation, per class"],
        rows: [
          ["Histopathology", "BACH", "100", "100", "320", "80"],
          ["Mammogram", "MIAS, InBreast, CBIS-DDSM", "1,946", "1,422", "1,138", "284"],
          ["Ultrasound", "BUSI", "437", "210", "672", "168"],
        ],
      },
      {
        title: "Eight ways to explain a prediction",
        head: ["Method", "How it works"],
        rows: [
          ["Grad-CAM", "Weights the last feature maps by their gradients"],
          ["Grad-CAM++", "The same idea, with weights that cope better with several regions"],
          ["Score-CAM", "Masks the image with up to 256 feature maps and watches the score. No gradients"],
          ["SmoothGrad", "Averages the gradients over 50 noisy copies of the image"],
          ["Integrated Gradients", "Adds up gradients over 50 steps from a black image to the real one"],
          ["Occlusion", "Covers one 15 × 15 window at a time and measures the drop"],
          ["Prediction difference", "Replaces each window with 8 samples from elsewhere in the image"],
          ["LIME", "Fits a simple model to 3,000 altered copies of the image"],
        ],
      },
    ],
    code: {
      file: "src/model.py",
      note: "Routing by agreement: capsules that agree with the output get more say in the next pass.",
      text: `u_hat = tf.einsum("jidk,bik->bjid", self.W, inputs)
b = tf.zeros_like(u_hat[..., 0])
for i in range(self.routings):
    c = tf.nn.softmax(b, axis=1)
    s = tf.reduce_sum(c[..., None] * u_hat, axis=2)
    outputs = squash(s)
    if i < self.routings - 1:
        b = b + tf.reduce_sum(u_hat * outputs[:, :, None, :], axis=-1)
return outputs`,
    },
    metrics: [
      { value: "8", label: "explanation methods" },
      { value: "3", label: "kinds of medical image" },
      { value: "0.83", label: "mean accuracy, against 0.996 in the paper" },
      { value: "4,260", label: "training images after balancing" },
    ],
    questions: {
      title: "What the rebuild showed",
      rows: [
        {
          question: "Does the model reach the paper’s accuracy?",
          answer: "No",
          text: "It averages 0.832 against 0.996. Histopathology comes close at 0.975, and mammograms fall to 0.606.",
        },
        {
          question: "Do the transformer and capsules beat a plain network?",
          answer: "Not here",
          text: "VGG19 averages 0.843. On mammograms its ROC-AUC is 0.748 against 0.647, and the two intervals don’t overlap.",
        },
        {
          question: "Which errors matter most?",
          answer: "Missed cancers",
          text: "On mammograms the rebuilt model misses 126 of 284 malignant images, and VGG19 misses 54.",
        },
      ],
    },
    tables: [
      {
        caption: "My validation accuracy, using the paper’s own split. Mammograms account for most of the gap.",
        head: ["Model", "Histopathology", "Mammogram", "Ultrasound", "Mean", "Paper"],
        rows: [
          ["ETCapsNet", "0.975", "0.606", "0.917", "0.832", "0.996"],
          ["VGG19", "0.963", "0.662", "0.905", "0.843", "0.992"],
        ],
      },
      {
        caption: "ROC-AUC with 95% bootstrap intervals. 0.5 is a coin flip.",
        head: ["Model", "Histopathology", "Mammogram", "Ultrasound"],
        rows: [
          ["ETCapsNet", "0.995 (0.984 to 1.000)", "0.647 (0.605 to 0.692)", "0.965 (0.941 to 0.983)"],
          ["VGG19", "0.997 (0.991 to 1.000)", "0.748 (0.706 to 0.785)", "0.970 (0.952 to 0.983)"],
        ],
      },
      {
        caption: "Malignant images each model missed. Lower is better.",
        head: ["Model", "Histopathology", "Mammogram", "Ultrasound"],
        rows: [
          ["ETCapsNet", "1 of 80", "126 of 284", "11 of 168"],
          ["VGG19", "2 of 80", "54 of 284", "20 of 168"],
        ],
      },
    ],
    testing: ["ROC-AUC and PR-AUC are reported with bootstrap confidence intervals, next to a confusion matrix for each image type."],
    limits: [
      "Research code only. It isn’t a diagnostic tool.",
      "My mammogram set differs from the paper’s, so those numbers aren’t a like-for-like comparison.",
      "These runs follow the paper’s order, so copies of one image can sit on both sides of the split. The histopathology and ultrasound scores are probably too high.",
    ],
    tools: [
      { group: "Modelling", items: "TensorFlow, Keras 3" },
      { group: "Explanations", items: "Grad-CAM, Score-CAM, LIME, Integrated Gradients" },
      { group: "App", items: "Streamlit" },
    ],
  },
];

export const allProjects = [...projects, ...researchProjects, awardProject];
