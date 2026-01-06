interface HeaderProps {
  title: string;
  rightAction?: React.ReactNode;
}

export function Header({ title, rightAction }: HeaderProps) {
  return (
    <header className="h-14 flex items-center justify-between px-4 border-b border-gray-200 bg-white sticky top-0 z-10">
      <h1 className="text-lg tracking-tight text-gray-900">{title}</h1>
      {rightAction && <div>{rightAction}</div>}
    </header>
  );
}
