export const metadata = { title: "People" };

type Person = { name: string; href?: string; sentence: string };

const friends: Person[] = [
  { name: "Tim", sentence: "A truly brave and free soul. His courage and the way he approaches life have always inspired me." },
  { name: "Sylvia", sentence: "Just knowing she’s in the world gives me more faith in humanity." },
];

const inspirations: Person[] = [
  { name: "Stefanos", href: "https://www.math.toronto.edu/aretakis/", sentence: "A mathematician at heart. The kindest and most inspiring professor I met during my undergrad." },
];

function Names({ people }: { people: Person[] }) {
  return (
    <dl className="people">
      {people.map(({ name, href, sentence }) => (
        <div key={name}>
          <dt>{href ? <a href={href}>{name}</a> : name}</dt>
          <dd>{sentence}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function People() {
  return <>
    <h1>People</h1>
    <p>People are our greatest asset. Always. Tell them how much you appreciate them.</p>
    <h2>Friends</h2>
    <Names people={friends}/>
    <h2>People who inspired me</h2>
    <Names people={inspirations}/>
  </>;
}
