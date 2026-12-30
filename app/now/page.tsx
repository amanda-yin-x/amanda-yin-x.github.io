import Link from "next/link";
import { links } from "@/lib/links";

export const metadata = { title: "Now" };

export default function Now() {
  return (
    <article>
      <h1>Now</h1>
      <p className="quiet"><time dateTime="2026-12-30">December 30, 2026</time></p>
      <h2>Work</h2>
      <p>I work on AI safety with short timelines in mind.</p>
      <p>In January, I’ll mentor a team at the <a href={links.aisci}>AI Safety Collective at Irvine</a>. We’ll study whether a model is more likely to spot an audit after a stretch of ordinary work.</p>
      <p>I’m also working on public communication and advocacy around AI safety. I want as many people as possible, especially those outside tech, to understand the risks of AI advancing so quickly while so much power rests with so few companies.</p>
      <p>A scammer could call you in a loved one’s voice. An automated screening tool could reject your résumé before a person ever reads it. I want people to know when AI is involved and how to question decisions that affect them.</p>
      <p>I recently finished <Link href="/experience#arena-9">ARENA 9.0</Link>, where I explored homeostasis as an approach to AI alignment for my capstone project.</p>
      <h2 id="research-news">Research news</h2>
      <ul className="news">
        <li>Our paper on <Link href="/experience#marl-2026">multi-agent reinforcement learning</Link> was accepted to AAMAS 2027 Findings!</li>
        <li>Our <a href={links.paper}>paper on quantizing language models</a> won the <a href={links.award}>Best Paper Award at ICAART 2026</a>!</li>
      </ul>
      <h2>School</h2>
      <p>I just finished my undergrad in <a href="https://utsc.calendar.utoronto.ca/section/Computer-Science">Computer Science</a> and <a href="https://utsc.calendar.utoronto.ca/major-program-statistics-science-scmaj2289">Statistics</a> at the University of Toronto.</p>
    </article>
  );
}
