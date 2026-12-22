export default function PageTitle({
  title,
  children,
}: {
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="bg-brand text-white">
      <div className="wrap pt-8 pb-10 sm:pt-10 sm:pb-12">
        <h1 className="text-4xl sm:text-5xl">{title}</h1>
        {children && <p className="mt-3 max-w-xl text-lg text-white/90">{children}</p>}
      </div>
    </div>
  );
}
