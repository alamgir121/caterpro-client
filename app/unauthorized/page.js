export default function Unauthorized() {
  return (<div className="wrap"><h1 className="text-4xl">Access denied</h1>
    <p>You don’t have permission to view this page.</p><a href="/" className="btn mt-4">Go home</a></div>);
}