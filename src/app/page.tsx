import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <ol className="list-inside list-decimal text-sm/6 text-center sm:text-left font-[family-name:var(--font-geist-mono)]">
          <li>
            <Link className="underline" href="/nivel-0">
              Nivel 0
            </Link>
          </li>
          <li>
            <Link className="underline" href="/nivel-1">
              Nivel 1
            </Link>
          </li>
          <li>
            <Link className="underline" href="/nivel-2">
              Nivel 2
            </Link>
          </li>
          <li>
            <Link className="underline" href="/aula-3/server-side">
              Nivel 3 - Server-side
            </Link>
          </li>
          <li>
            <Link className="underline" href="/aula-3/client-side">
              Nivel 3 - Client-side
            </Link>
          </li>
          <li>
            <Link className="underline" href="/aula-3/comunity-libraries">
              Aula 3 - Community librar
            </Link>
          </li>
          <li>
            <Link className="underline" href="/login">
              Aula 4 - Login
            </Link>
          </li>
          <li>
            <Link className="underline" href="/teste-server">
              Aula 4 - Test-server
            </Link>
          </li>
          <li>
            <Link className="underline" href="/teste-client">
              Aula 4 - Test-client
            </Link>
          </li>
        </ol>
      </main>
      <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center">
        <p>Fundamentos de Front-End com React - 2025</p>
      </footer>
    </div>
  );
}
