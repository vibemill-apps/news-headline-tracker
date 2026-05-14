export interface Story {
  id: string;
  headline: string;
  subtitle: string;
  heroNumber: string;
  heroLabel: string;
  lede: string;
  paragraphs: Paragraph[];
  timeline?: TimelineEvent[];
  dataList?: DataItem[];
  chartData?: ChartPoint[];
}

export interface Paragraph {
  text: string;
  citations?: Citation[];
}

export interface Citation {
  id: string;
  label: string;
  source: string;
  url: string;
}

export interface TimelineEvent {
  date: string;
  event: string;
  value?: string;
}

export interface DataItem {
  label: string;
  value: string;
  note?: string;
}

export interface ChartPoint {
  month: string;
  cost: number;
}

export const stories: Story[] = [
  {
    id: "iran-war",
    headline: "War in Iran costs $29 billion so far",
    subtitle: "Pentagon officials told Congress the conflict has already consumed $29 billion — and the economic toll may be far greater.",
    heroNumber: "$29B",
    heroLabel: "estimated direct military cost since Feb 29",
    lede: "The United States’ military campaign against Iran has reached a new financial milestone. In testimony before the Senate Appropriations Subcommittee on Tuesday, Pentagon comptroller Jay Hurst confirmed that the cost of the war has climbed to approximately $29 billion — a $4 billion increase from the previous month’s estimate.",
    paragraphs: [
      {
        text: "The $29 billion figure covers direct military expenditures: munitions, fuel, personnel deployment, and equipment repair. But according to Mark Cancian, a senior adviser at the Center for Strategic and International Studies, the true cost is likely higher when factoring in damage to U.S. facilities hit by Iranian strikes. \"Repair costs alone could add at least several billion more,\" Cancian told NPR.",
        citations: [
          { id: "c1", label: "Cancian estimate", source: "NPR", url: "https://www.npr.org/2026/05/13/g-s1-121812/up-first-newsletter-war-iran-marty-makary-student-education-scorecard-trump-pardons" }
        ]
      },
      {
        text: "The Pentagon’s $1.5 trillion budget request, presented by Defense Secretary Pete Hegseth, has drawn sharp scrutiny from lawmakers. Democrats and other critics have questioned the administration’s accounting methods, noting that the $29 billion does not include long-term costs such as veterans’ care or interest on debt financing the war.",
        citations: [
          { id: "c2", label: "Hegseth testimony", source: "Reuters", url: "https://www.reuters.com/world/middle-east/us-war-iran-has-cost-29-billion-pentagon-says-2026-05-12/" }
        ]
      },
      {
        text: "By comparison, the war in Afghanistan cost roughly $2.3 trillion over two decades. The Iran conflict, now in its third month, is already outpacing early projections. A MarketWatch analysis noted that the broader economic toll — including inflation driven by supply chain disruptions — could push the true cost far higher. Consumer prices rose 3.8% in April, partly attributed to the conflict.",
        citations: [
          { id: "c3", label: "MarketWatch analysis", source: "MarketWatch", url: "https://www.marketwatch.com/story/the-pentagon-now-estimates-the-iran-war-is-costing-29-billion-the-overall-economic-toll-is-much-greater-90943aa7" }
        ]
      }
    ],
    timeline: [
      { date: "Feb 29, 2026", event: "U.S. launches military operations against Iran", value: "$0" },
      { date: "Mar 31, 2026", event: "Pentagon first estimates cost at $22.8 billion", value: "$22.8B" },
      { date: "Apr 30, 2026", event: "Cost revised to $25 billion", value: "$25B" },
      { date: "May 12, 2026", event: "Pentagon comptroller reports $29 billion", value: "$29B" }
    ],
    dataList: [
      { label: "Direct military cost", value: "$29 billion" },
      { label: "Increase from last month", value: "$4 billion" },
      { label: "Days since conflict began", value: "73" },
      { label: "Pentagon budget request (FY2027)", value: "$1.5 trillion" }
    ],
    chartData: [
      { month: "Mar", cost: 22.8 },
      { month: "Apr", cost: 25 },
      { month: "May", cost: 29 }
    ]
  },
  {
    id: "education",
    headline: "Students are finally improving in math",
    subtitle: "A new Education Scorecard shows U.S. students are reversing a decade-long decline in math proficiency.",
    heroNumber: "+4 pts",
    heroLabel: "national math score increase since 2024",
    lede: "For the first time since the pandemic, the nation’s report card is showing green. The National Assessment of Educational Progress (NAEP) — often called the Nation’s Report Card — released data Wednesday indicating that math scores for 4th and 8th graders have risen by an average of 4 points compared to 2024 results.",
    paragraphs: [
      {
        text: "The improvement marks a reversal of what education experts had called a \"learning recession\" that began even before COVID-19. \"The decline in math and reading scores during the pandemic was a continuation of a trend that started years earlier,\" said a Department of Education spokesperson. The new data suggests that targeted federal investments and curriculum reforms may be paying off.",
        citations: [
          { id: "c4", label: "Education Department statement", source: "NPR", url: "https://www.npr.org/2026/05/13/g-s1-121812/up-first-newsletter-war-iran-marty-makary-student-education-scorecard-trump-pardons" }
        ]
      },
      {
        text: "The gains are not uniform. While students in the top quartile saw a 6-point increase, those in the bottom quartile improved by only 2 points. Achievement gaps persist along racial and socioeconomic lines, though the gap has narrowed slightly since 2024. \"We’re moving in the right direction, but we have a long way to go,\" the spokesperson added.",
        citations: [
          { id: "c5", label: "NAEP data breakdown", source: "Georgia Public Broadcasting", url: "https://www.gpb.org/news/2026/05/13/war-in-iran-costs-29-billion-so-far-and-students-are-finally-improving-in-math" }
        ]
      },
      {
        text: "The Education Scorecard also highlighted improvements in reading scores, though the gains were more modest — an average of 1.5 points. The Biden administration has pointed to the $130 billion in pandemic-era school funding as a key driver, while some Republican lawmakers argue that the reforms are too slow and that parental choice initiatives deserve more credit.",
        citations: [
          { id: "c6", label: "Scorecard details", source: "NPR Up First newsletter", url: "https://www.npr.org/2026/05/13/g-s1-121812/up-first-newsletter-war-iran-marty-makary-student-education-scorecard-trump-pardons" }
        ]
      }
    ],
    timeline: [
      { date: "2019", event: "Pre-pandemic baseline — math scores at 10-year high" },
      { date: "2022", event: "Pandemic-era drop: scores fall 8 points" },
      { date: "2024", event: "Scores stabilize, no significant change" },
      { date: "2026", event: "Scores rise 4 points — first meaningful improvement" }
    ],
    dataList: [
      { label: "Average math score increase (4th & 8th grade)", value: "+4 points" },
      { label: "Top quartile gain", value: "+6 points" },
      { label: "Bottom quartile gain", value: "+2 points" },
      { label: "Reading score increase", value: "+1.5 points" }
    ],
    chartData: [
      { month: "2019", cost: 280 },
      { month: "2022", cost: 272 },
      { month: "2024", cost: 273 },
      { month: "2026", cost: 277 }
    ]
  }
];
// adjust
// works
