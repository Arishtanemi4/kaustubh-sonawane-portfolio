// Renders text where **double-asterisk** spans are highlighted.
const Highlight = ({ text }) =>
  text.split('**').map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-bold text-term-cyan">
        {part}
      </strong>
    ) : (
      part
    ),
  );

export default Highlight;
