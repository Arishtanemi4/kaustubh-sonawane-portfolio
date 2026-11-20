import Prompt from './Prompt';

const Section = ({ id, path, command, children }) => (
  <section id={id}>
    <Prompt path={path} command={command} />
    <div className="pl-4">{children}</div>
  </section>
);

export default Section;
