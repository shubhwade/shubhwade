<div align="center">

<!-- BANNER: replace banner.png in this repository with your own design (same file name, 2048 x 768 px). Nothing here needs to change. -->
<img src="https://raw.githubusercontent.com/shubhwade/shubhwade/main/banner.png" width="100%" alt="banner" />

<br/>

# Shubh Wade


[![Typing SVG](https://readme-typing-svg.demolab.com?font=Fira+Code&size=15&pause=1200&color=8B9EC7&center=true&vCenter=true&width=520&lines=Finance+%26+Open-Source+Builder;Maintainer+%40+Isoline+%C2%B7+21%2C500%2B+PyPI+Downloads;Joint+Technical+Secretary+%40+Student+Council+TCET;TCET+Information+Technology+%2728)](https://github.com/shubhwade)

<br/>

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/shubh-wade-79b4322ba)
&nbsp;
[![PyPI](https://img.shields.io/badge/PyPI-3775A9?style=flat-square&logo=pypi&logoColor=white)](https://pypi.org/project/isoline)
&nbsp;
[![Email](https://img.shields.io/badge/Email-EA4335?style=flat-square&logo=gmail&logoColor=white)](mailto:shubhwade3@gmail.com)
&nbsp;
[![Portfolio](https://img.shields.io/badge/Portfolio-000000?style=flat-square&logo=vercel&logoColor=white)](https://www.shubhwade.me)
&nbsp;
[![Isoline](https://img.shields.io/badge/Isoline-B4690E?style=flat-square&logo=vercel&logoColor=white)](https://isolinee.vercel.app)

</div>

<br/>

```
currently: building finance tools in public, and showing the maths behind every number
```

<br/>

## what's going on

- Maintaining **[Isoline](https://isolinee.vercel.app)** ([repo](https://github.com/shubhwade/isoline)), a Python package that analyses the financial statements of any listed company, now past 21,500+ PyPI downloads and 25+ releases
- Shipped **[Papertide](https://papertidee.vercel.app)** ([repo](https://github.com/shubhwade/papertide)), a practice account for the Indian stock market with ₹1,00,000 of virtual money, 30 lessons and eight working labs. It was called LearnVestX until version 2
- Shipped **[Cairnway](https://cairnway.vercel.app)** ([repo](https://github.com/shubhwade/cairnway)), a study-abroad planner for Indian students that covers 13 countries and says where every figure comes from
- Shipped **[Fulcrum](https://fulccrum.vercel.app)** ([repo](https://github.com/shubhwade/fulcrum)), a calculator that shows what you actually net from a startup exit after debt, preferences and tax
- Six projects listed on **[Benchtop Labs](https://benchtoplabs.vercel.app)**, an open verification registry for independent developer tools
- Built and deployed **[zephyr-tech.in](https://www.zephyr-tech.in)** for ZEPHYR '26, the TCET techfest, which served 20,000+ daily visitors

<br/>

## featured work

<br/>

### [Isoline](https://isolinee.vercel.app) · `pip install isoline` · [PyPI](https://pypi.org/project/isoline) · [repo](https://github.com/shubhwade/isoline) · [docs](https://shubhwade.github.io/isoline/)

*Financial statements, measured precisely.*

Python package and CLI that turns any listed company's financial statements into scores, quality metrics and print-ready reports, straight from the terminal.

[![Python](https://img.shields.io/badge/Python_3.10+-3776AB?style=flat-square&logo=python&logoColor=white)](https://www.python.org)
[![PyPI](https://img.shields.io/pypi/v/isoline?style=flat-square&color=3775A9)](https://pypi.org/project/isoline)
[![Downloads](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fshubhwade%2Fisoline%2Fbadges%2Fdownloads.json&style=flat-square)](https://pepy.tech/projects/isoline)
[![License](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)](https://github.com/shubhwade/isoline/blob/main/LICENSE)

- Piotroski F-score (9 signals), Altman Z″-score and Beneish M-score (8 variables), plus DuPont ROE, ROIC, accruals and cash conversion cycle
- DCF with scenarios and sensitivity, and a reverse DCF that shows the cash flow growth a share price implies
- Peer comparison with quartiles and percentiles, sector screens with custom filters, and saved watchlists
- Missing data is never turned into a zero: the metric shows `n/a` and a note says why
- Ships an MCP server (`isoline serve`) for AI coding tools, a terminal UI, and Excel, HTML, JSON and CSV export
- Past 21,500+ PyPI downloads, counting its earlier releases as `telmus`

```bash
isoline scan AAPL                    # scores in the terminal + Excel and HTML reports
isoline peers AAPL MSFT DELL HPQ     # medians, quartiles and percentile ranks
```

<br/>

### [Fulcrum](https://fulccrum.vercel.app) · [repo](https://github.com/shubhwade/fulcrum) · [docs](https://fulccrum.vercel.app/docs)

*What you actually net, after debt, preferences and tax.*

Startup equity and exit waterfall calculator, built on a pure TypeScript engine. No login, and everything is computed in your browser.

[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=next.js&logoColor=white)](https://nextjs.org)
[![Dependencies](https://img.shields.io/badge/Engine_dependencies-0-success?style=flat-square)](https://github.com/shubhwade/fulcrum/tree/HEAD/packages/engine)
[![License](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)](https://github.com/shubhwade/fulcrum/blob/HEAD/LICENSE)

- Full exit waterfalls across debt, preferred stock, SAFEs, convertible notes, common and options, solved exactly with no iteration
- Finds every breakpoint: the exit values where a preference is covered, a cap binds or a series converts
- 2026 US tax model covering AMT, QSBS, NIIT and state presets
- MOIC, IRR and XIRR returns, plus bond maths: YTM, duration, convexity and DV01
- Your scenario lives in the link after the `#`, which browsers never send to a server

```bash
npm install https://github.com/shubhwade/fulcrum/releases/download/v0.2.0/fulcrum-engine-0.2.0.tgz
```

<br/>

### [Papertide](https://papertidee.vercel.app) · [repo](https://github.com/shubhwade/papertide)

*Learn the market on paper first.*

A practice account for the Indian stock market: virtual money, the figures an analyst would check, and the lessons to understand them. Formerly LearnVestX.

[![Next.js](https://img.shields.io/badge/Next.js_16-000000?style=flat-square&logo=next.js&logoColor=white)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white)](https://www.postgresql.org)
[![License](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)](https://github.com/shubhwade/papertide/blob/main/LICENSE)

- Trade 24 well-known Indian companies at simulated prices with ₹1,00,000 of virtual capital
- The order form shows what a trade does to your volatility, beta and concentration before you place it
- Portfolio page shows which holding causes the risk, what moves together, and how the mix holds up in stress tests
- SIP planner runs a monthly plan through 1,000 possible futures and gives the chance of reaching a goal
- 30 lessons in three levels, quizzes with certificates, and eight labs covering valuation, bonds, options, futures and tax

<br/>

### [Cairnway](https://cairnway.vercel.app) · [repo](https://github.com/shubhwade/cairnway)

*Hikers stack stones so the next person can find the way.*

Study-abroad planner for Indian students. It estimates admission chances, matches scholarships, compares living costs and shows what an education loan really costs.

[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)
[![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white)](https://expressjs.com)
[![SQLite](https://img.shields.io/badge/SQLite-003B57?style=flat-square&logo=sqlite&logoColor=white)](https://sqlite.org)
[![License](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)](https://github.com/shubhwade/cairnway/blob/main/LICENSE)

- 13,720 US master's programmes with graduate pay from the College Scorecard, and country guides for 13 countries
- Admit estimates that show every step behind each number, using published planning rules instead of a black box
- Matches 48 scholarships to your countries and degree, with a link to each provider
- Loan planner with study-period interest, total cost, lender comparison and the saving from paying extra
- Every country figure is labelled *official*, *reported* or *estimate*, and gaps stay blank

```bash
git clone https://github.com/shubhwade/cairnway.git && cd cairnway && npm ci && npm start
```

<br/>

### [YieldLens](https://yieldtest-eight.vercel.app) · [repo](https://github.com/shubhwade/yieldtest)

*Bond analytics for investors who don't have a Bloomberg terminal.*

Fixed-income workbench that brings pricing, risk, strategy tests and credit research into one place, with market data from FRED.

[![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=next.js&logoColor=white)](https://nextjs.org)
[![Flask](https://img.shields.io/badge/Flask-000000?style=flat-square&logo=flask&logoColor=white)](https://flask.palletsprojects.com)
[![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white)](https://www.mongodb.com)
[![License](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)](https://github.com/shubhwade/yieldtest/blob/HEAD/LICENSE)

- Yield to maturity and yield to worst, duration, convexity, DV01, and option-adjusted spread from a binomial tree
- Stress scenarios including the 2008 credit crisis, the 2013 taper tantrum and the 2020 liquidity crisis
- Backtests ladder and other bond strategies on simulated price histories
- Live yield curves and economic series, plus AI-assisted credit memos

<br/>

### [IndiaFin Intelligence](https://indiafin-intelligence.streamlit.app) · [repo](https://github.com/shubhwade/indiafin-intelligence)

*Mutual funds, fixed income and RBI policy, on one dashboard.*

Streamlit dashboard for Indian markets that puts fund returns, indicative bond yields and rate decisions side by side.

[![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)](https://www.python.org)
[![Streamlit](https://img.shields.io/badge/Streamlit-FF4B4B?style=flat-square&logo=streamlit&logoColor=white)](https://streamlit.io)
[![Plotly](https://img.shields.io/badge/Plotly-3F4F75?style=flat-square&logo=plotly&logoColor=white)](https://plotly.com)

- NAV explorer on AMFI's daily file, and a category performance heatmap
- SIP simulator with its own XIRR calculation
- Post-tax comparison of fixed deposits against debt funds, and a duration risk simulator
- RBI repo rate timeline from 2019 to 2024, set against the Nifty 50 and the real interest rate

<br/>

### [Economic Verdict](https://economic-verdict-2tsd8beh2g8tnx8skhqhy3.streamlit.app) · [repo](https://github.com/shubhwade/economic-verdict)

*Does the mood around a stock move its price?*

Streamlit app that sets sentiment beside stock performance and scores live headlines for any ticker or company.

[![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)](https://www.python.org)
[![Streamlit](https://img.shields.io/badge/Streamlit-FF4B4B?style=flat-square&logo=streamlit&logoColor=white)](https://streamlit.io)
[![pandas](https://img.shields.io/badge/pandas-150458?style=flat-square&logo=pandas&logoColor=white)](https://pandas.pydata.org)

- Upload a price and sentiment file to see trends, categories and the correlation with a fitted line
- Live news tab pulls the latest headlines for a search and scores each one with TextBlob
- Comes with Power BI and Tableau versions of the dashboard

<br/>

### [ZEPHYR '26](https://www.zephyr-tech.in) · [repo](https://github.com/shubhwade/zephyrweb)

*Three days, 61 events, one website.*

The official site for ZEPHYR 2026, the annual techfest at Thakur College of Engineering & Technology, Mumbai.

[![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![License](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)](https://github.com/shubhwade/zephyrweb/blob/main/LICENSE)

- Served 20,000+ daily visitors during the festival
- Search and filter events by chapter, category and fee, with prizes and entry tiers for each
- Every event links straight to its own booking page, and sold-out events stay listed but can't be booked

<br/>

### [Portfolio](https://www.shubhwade.me) · [repo](https://github.com/shubhwade/shubhportfolio)

*One page, with charts drawn by hand in SVG.*

My personal site, with animated finance charts and full support for visitors who prefer reduced motion.

[![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev)
[![License](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)](https://github.com/shubhwade/shubhportfolio/blob/master/LICENSE)

<br/>

### [MOM: My Overspending Monitor](https://github.com/shubhwade/Mom-My-Overspending-Monitor)

*A budget that notices when prices go up.*

An early FastAPI prototype of a budgeting assistant that adjusts category budgets for inflation. It runs on sample data.

[![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)](https://www.python.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com)

<br/>

## activity

<div align="center">

<img src="koi/koi.gif" width="260" alt="Shubh's daily koi" />
<br/>
<sub><i>daily koi · colors reflect languages · size reflects contributions · swimming reflects yesterday's commits</i></sub>

<br/><br/>

<img src="https://streak-stats.demolab.com?user=shubhwade&theme=tokyonight&hide_border=true&fire=8B9EC7&currStreakLabel=8B9EC7" height="160" alt="github streak stats" />

</div>

<br/>

## highlights

- **Joint Technical Secretary · Student Council, TCET.** Managed coordination and all financial documentation for ZEPHYR '26, and built and deployed the festival website
- **MumbaiHacks 2025.** Qualified for Round 2 offline of India's largest agentic AI hackathon (FinTech track)
- **CGPA 9.0 / 10** · B.E. Information Technology, Mumbai University

<br/>

*Mumbai · open to opportunities*
