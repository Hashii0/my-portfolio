export const SOFTWARE_ICONS = {
  Blender: {
    color: '#EA7600',
    icon: (
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
        <path
          fill="#EA7600"
          d="M12.7 4.2a1 1 0 0 0-1.4 1.4l2.3 2.3H6.5a1 1 0 1 0 0 2h4.2l-5.4 4.3a1 1 0 1 0 1.2 1.6l3.2-2.5a5.5 5.5 0 1 0 8.5-4.7l-5.5-4.4Zm1.8 7.3a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7Z"
        />
        <circle cx="14.5" cy="15" r="2" fill="#265787"/>
      </svg>
    ),
  },
  ZBrush: {
    color: '#E08A2B',
    icon: (
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" fill="#2B2B2B" stroke="#E08A2B" strokeWidth="1.4"/>
        <path fill="#F4EFEA" d="M7.2 7.5h9.6v2.1L10.4 15h6.4v2H7.2v-2l6.4-5.5H7.2V7.5Z"/>
      </svg>
    ),
  },
  'Substance Painter': {
    color: '#8CD600',
    icon: (
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" fill="#1E2D0A" stroke="#8CD600" strokeWidth="1.4"/>
        <text x="12" y="15.5" textAnchor="middle" fill="#8CD600" fontSize="10" fontWeight="800" fontFamily="Arial, sans-serif">Pt</text>
      </svg>
    ),
  },
  'Marvelous Designer': {
    color: '#F2C12E',
    icon: (
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" fill="#2A261B" stroke="#F2C12E" strokeWidth="1.4"/>
        <text x="12" y="15.2" textAnchor="middle" fill="#F2C12E" fontSize="8.8" fontWeight="800" fontFamily="Arial, sans-serif">MD</text>
      </svg>
    ),
  },
  Cycles: {
    color: '#FF7A2F',
    icon: (
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" fill="none" stroke="#FF7A2F" strokeWidth="1.8"/>
        <circle cx="12" cy="12" r="3.2" fill="#FF7A2F"/>
        <path stroke="#FF7A2F" strokeWidth="1.6" strokeLinecap="round" d="M12 2v3M12 19v3M2 12h3M19 12h3"/>
      </svg>
    ),
  },
  HDRI: {
    color: '#5EC2E8',
    icon: (
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" fill="none" stroke="#5EC2E8" strokeWidth="1.6"/>
        <ellipse cx="12" cy="12" rx="4" ry="8.5" fill="none" stroke="#5EC2E8" strokeWidth="1.3"/>
        <path stroke="#5EC2E8" strokeWidth="1.3" d="M3.5 12h17"/>
      </svg>
    ),
  },
  Unity: {
    color: '#FFFFFF',
    icon: (
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
        <path
          fill="currentColor"
          d="m12 2.2 6.9 4-2.6 1.5-4.3-2.5-4.3 2.5-2.6-1.5 6.9-4Zm8.2 5.4v8l-2.6-1.5V9.1l-4.3 2.5v5l-1.3.8-1.3-.8v-5L6.4 9.1v5L3.8 15.6v-8l4.3 2.5 3.9 2.2 3.9-2.2 4.3-2.5Zm-8.2 14.2-6.9-4 2.6-1.5 4.3 2.5 4.3-2.5 2.6 1.5-6.9 4Z"
        />
      </svg>
    ),
  },
  'Unreal Engine': {
    color: '#FFFFFF',
    icon: (
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" strokeWidth="1.6"/>
        <path
          fill="currentColor"
          d="M8.5 7.4v6.2c0 1.4.8 2.2 2 2.2.8 0 1.4-.4 1.8-1V8.6c0-.8-.3-1.2-.8-1.2h-.3V7h3.2v7.8c0 .5.2.8.6.8.3 0 .5-.1.8-.3l.3.5c-.6.7-1.4 1.1-2.2 1.1-.8 0-1.4-.4-1.6-1.1-.6.7-1.5 1.1-2.5 1.1-2 0-3.3-1.3-3.3-3.4V8.5c0-.6-.2-.9-.7-1l-.2-.4 2.9-.7Z"
        />
      </svg>
    ),
  },
};

/**
 * Renders software/tool badges with recognizable icons alongside each tool name.
 */
export default function SoftwareTools({tools, compact = false, className = ''}) {
  if (!tools) return null;
  const items = tools.split(/[,·]/).map(item => item.trim()).filter(Boolean);

  return (
    <span className={`tool-badges ${compact ? 'is-compact' : ''} ${className}`.trim()}>
      {items.map(name => {
        const entry = SOFTWARE_ICONS[name];
        return (
          <span key={name} className="tool-badge" title={name} aria-label={name}>
            {entry ? entry.icon : name}
          </span>
        );
      })}
    </span>
  );
}
