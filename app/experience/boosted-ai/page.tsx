import Link from "next/link";
import { highlights, stack, recommendationStats, pipelineStages } from "@/lib/boosted";
import { links } from "@/lib/links";

export const metadata = { title: "Boosted.ai" };

export default function Boosted() {
  return <article>
    <div className="return"><Link href="/experience#boosted-2026">Past</Link> / Winter 2026</div>
    <h1>Software engineering at Boosted.ai</h1>
    <p>For my fourth co-op term, I joined the Reliability Team at <a href="https://www.boosted.ai/company">Boosted.ai</a> as a software engineering intern from January 5 to April 24, 2026.</p>
    <p>This term shifted my engineering perspective from feature-only delivery to reliability-first product development. I learned how infrastructure decisions directly affect AI product quality, debugging speed, and iteration confidence.</p>
    <p><a href="#agent-recommendation-engine">Skip to the recommendation engine</a></p>
    <h2>Key contributions</h2>
    {highlights.map(({title,detail}) => <section key={title}><h3>{title}</h3><p>{detail}</p></section>)}
    <details><summary>Tools and infrastructure</summary><p>{stack.join(", ")}</p></details>
    <h2 id="agent-recommendation-engine">End-to-end agent recommendation engine</h2>
    <p>I built a standalone Python microservice to replace static suggestions on an investment research platform with about 24 agent templates.</p>
    <dl>{recommendationStats.map(({label,value}) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    {pipelineStages.map(({stage,detail}) => <section key={stage}><h3>{stage}</h3><p>{detail}</p></section>)}
    <h2>Engineering decisions</h2>
    <ul>
      <li>Designed independent template and stock ranking to reduce coupling and make ranking behavior easier to test.</li>
      <li>Used reason-before-score prompts and integer ID mapping to improve ranking quality while reducing token cost.</li>
      <li>Implemented continuous maturity scoring and 3-layer stock deduplication to improve personalization reliability.</li>
    </ul>
    <h2>Observed outcomes</h2>
    <ul>
      <li>Diversity improved from repetitive assignment to 20 unique stocks across 10 recommendations with mostly unique primaries.</li>
      <li>Model comparison showed top recommendations were largely consistent, enabling cost-optimized use of lower-cost models for frequent regeneration.</li>
      <li>Production integration design was approved with event-triggered background runs, append-only intermediate storage, and cooldown controls.</li>
    </ul>
    <h2>Lessons from a small team</h2>
    <p>Small-team environments compress planning and execution, so writing clear specs early has outsized leverage. Cross-functional communication is a technical skill when product, web, and reliability decisions are tightly coupled.</p>
    <p>AI coding tools increase prototyping speed, but engineering judgment is still required for correctness, reliability, and maintainability.</p>
    <p>Taking ownership from architecture to testing to integration planning accelerated my transition from implementation-focused contributor to systems-level engineer.</p>
    <p><a href={links.cv}>CV</a></p>
  </article>;
}
