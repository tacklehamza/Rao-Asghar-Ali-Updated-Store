const Container = ({ children, className = '', maxWidth = 'default' }) => {
  const widthClass = {
    small: 'container-sm',
    default: 'container',
    large: 'container-lg',
    full: 'container-full'
  }[maxWidth];

  return (
    <div className={`${widthClass} ${className}`}>
      {children}
    </div>
  );
};

export default Container;