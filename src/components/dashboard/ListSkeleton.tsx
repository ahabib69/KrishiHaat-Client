type ListSkeletonProps = {
  // What is loading, for screen readers: "Loading your orders"
  label: string;
  rows?: number;
  // Height of one row as a Tailwind class
  rowClassName?: string;
};

// Grey rows shown while a list or a table of a dashboard page is loading
const ListSkeleton = ({ label, rows = 4, rowClassName = "h-16" }: ListSkeletonProps) => {
  return (
    <div className="space-y-3" role="status" aria-label={label}>
      {Array.from({ length: rows }, (_, index) => (
        <div key={index} className={`skeleton w-full ${rowClassName}`} />
      ))}
    </div>
  );
};

export default ListSkeleton;
