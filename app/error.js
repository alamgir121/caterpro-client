"use client";
export default function ErrorPage({ reset }) {
  return (<div className="wrap space-y-4"><h1 className="text-4xl">Something went wrong</h1>
    <p>Please try again. If it keeps happening, go back to the home page.</p>
    <button className="btn" onClick={reset}>Try again</button>
    <a href="/" className="ml-4 underline">Go home</a></div>);
}