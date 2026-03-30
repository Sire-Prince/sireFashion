import clsx from 'clsx';

const Logo = ({ size, className }: { size: 'sm' | 'md' | 'lg'; className?: string }) => {
  const textSize = size === 'md' ? 'text-2xl' : 'text-5xl';
  return <span className={clsx('font-bold text-gray-700', textSize, className)}>sireFashion</span>;
};

export default Logo;
