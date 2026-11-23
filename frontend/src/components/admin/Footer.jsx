export default function Footer() {
  return (
    <footer className="bg-white border-top px-3 px-md-4 py-3 small text-secondary">
      &copy; {new Date().getFullYear()} MaliCrest. All rights reserved.
    </footer>
  );
}