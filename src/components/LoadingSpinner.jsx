export default function LoadingSpinner({ size = 'md', text = '' }) {
  const sizes = { sm: 'w-4 h-4', md: 'w-7 h-7', lg: 'w-10 h-10' };
  return (
    <div className="flex flex-col items-center justify-center gap-2">
      <div className={`${sizes[size]} border-[3px] border-coral-500 border-t-transparent rounded-full animate-spin`} />
      {text && <span className="text-sm text-gray-400 dark:text-gray-500">{text}</span>}
    </div>
  );
}
