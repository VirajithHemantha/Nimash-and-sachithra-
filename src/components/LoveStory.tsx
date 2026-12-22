import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Heart, X } from 'lucide-react';
import { coupleNames, wedding } from '../wedding';
import './LoveStory.css';

const chapters = [
  {
    title: 'One More Minute',
    words: 'We would say goodbye, then find one more thing to talk about. Somewhere in those extra minutes, we began to fall in love.',
    focus: '50% 0%',
  },
  {
    title: 'The Little Things',
    words: 'A familiar laugh. A quiet moment side by side. The little things became our favourite part of being together.',
    focus: '50% 42%',
  },
  {
    title: 'A Lifetime of Us',
    words: 'On 22 January 2027, we chose a lifetime of those ordinary days. And with everyone we love beside us, we made that promise out loud.',
    focus: '50% 87%',
  },
];

const artwork = '/couple/garden-story.webp';

export function LoveStory() {
  const [chapter, setChapter] = useState(0);
  const letter = useRef<HTMLDialogElement>(null);
  const current = chapters[chapter];
  const turn = (step: number) => setChapter(i => (i + step + chapters.length) % chapters.length);

  return (
    <section className="love-story" aria-labelledby="love-title">
      <h2 id="love-title">Our Love Story</h2>
      <p>Tap a heart to read each chapter</p>
      <div className="garden-path">
        <img src={artwork} width="941" height="1672" loading="lazy"
          alt={`A garden path follows ${wedding.groomName} and ${wedding.brideName} from tea for two to a lakeside sunset and their Kandyan wedding.`} />
        {chapters.map(({title}, i) => (
          <button key={title} className="garden-chapter" aria-haspopup="dialog"
            onClick={() => { setChapter(i); letter.current?.showModal(); }}>
            <span><Heart fill="currentColor" strokeWidth={1} /><b>{i+1}</b></span>
            {title}
          </button>
        ))}
        <div className="garden-lights" aria-hidden="true"><i/><i/><i/><i/><i/></div>
      </div>
      <dialog className="story-letter" ref={letter} aria-labelledby="story-heading"
        onClick={event => { if (event.target === event.currentTarget) letter.current?.close(); }}>
        <div>
          <button className="story-close" style={{left: chapter === 1 ? 'auto' : '.65rem'}}
            aria-label="Close story" onClick={() => letter.current?.close()}><X size={20} /></button>
          <article key={chapter} aria-live="polite">
            <img src={artwork} alt="" loading="lazy" style={{objectPosition: current.focus}} />
            <small>Chapter {chapter + 1} of {chapters.length}</small>
            <h3 id="story-heading">{current.title}</h3>
            <p>{current.words}</p>
          </article>
          <nav aria-label="Story chapters">
            <button aria-label="Previous chapter" onClick={() => turn(-1)}><ArrowLeft size={20}/></button>
            <span>{coupleNames}</span>
            <button aria-label="Next chapter" onClick={() => turn(1)}><ArrowRight size={20}/></button>
          </nav>
        </div>
      </dialog>
    </section>
  );
}
