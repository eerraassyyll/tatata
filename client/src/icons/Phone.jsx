export default function Phone({ className = "w-6 h-6" }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 00-.992 1.193l1.717 9.9a1 1 0 00.99.814h5.97a1 1 0 00.99-.814l1.717-9.9A1 1 0 0018.72 3H15a2 2 0 00-2 2v3M5 15v4a2 2 0 002 2h10a2 2 0 002-2v-4" />
    </svg>
  );
}
