
export function Footer() {
  return (
    <footer className="bg-card border-t border-muted mt-16 py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} BioWe. All rights reserved.</p>
        <p className="text-sm mt-1">Your partner in organic gardening.</p>
      </div>
    </footer>
  );
}
