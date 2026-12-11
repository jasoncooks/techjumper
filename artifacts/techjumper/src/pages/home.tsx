import { useEffect } from 'react';

export default function Home() {
  useEffect(() => {
    document.title = 'TechJumper';
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center bg-background">
      <h1 className="font-normal text-foreground">TechJumper</h1>
    </main>
  );
}
