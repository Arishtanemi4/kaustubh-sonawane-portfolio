import CopyButton from './CopyButton';
import { contact } from '../data/portfolio';

const asBlock = () => contact.map((c) => `${c.label}: ${c.value}`).join('\n');

// `ids` limits which rows show (used for the compact bar near the top).
const ContactList = ({ ids, showCopyAll = false }) => {
  const rows = ids ? contact.filter((c) => ids.includes(c.id)) : contact;

  return (
    <div className="space-y-2">
      {rows.map((c) => (
        <div key={c.id} className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="w-28 shrink-0 text-term-gray"># {c.label}:</span>
          <a
            href={c.href}
            {...(c.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="min-w-0 break-all text-term-white hover:text-term-cyan transition-colors"
          >
            {c.value}
          </a>
          <CopyButton value={c.value} label={c.label} />
        </div>
      ))}
      {showCopyAll && (
        <div className="pt-2">
          <CopyButton value={asBlock()} label="all contact details">
            copy all
          </CopyButton>
        </div>
      )}
    </div>
  );
};

export default ContactList;
