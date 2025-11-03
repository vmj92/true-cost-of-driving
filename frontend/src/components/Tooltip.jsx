function Tooltip({ children, content }) {
  if (!content) return children;

  const { title, icon, details, source } = content;

  return (
    <div className="tooltip">
      {children}
      <div className="tooltip-content">
        <div className="flex items-center mb-2">
          {icon && <span className="text-2xl mr-2">{icon}</span>}
          <h4 className="font-bold text-lg">{title}</h4>
        </div>
        <div className="text-sm space-y-1 mb-3">
          {details.map((detail, index) => (
            <p key={index} className={detail === '' ? 'h-2' : ''}>
              {detail}
            </p>
          ))}
        </div>
        {source && (
          <div className="text-xs opacity-75 pt-2 border-t border-gray-600">
            Source: {source}
          </div>
        )}
      </div>
    </div>
  );
}

export default Tooltip;
