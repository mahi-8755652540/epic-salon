const Footer = () => {
  return (
    <footer className="bg-secondary border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <a href="#hero" className="font-display text-2xl font-bold tracking-wider text-primary">
            EPIC SALON
          </a>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Epic Salon. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Instagram", "Facebook", "Twitter"].map((s) => (
              <a key={s} href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors uppercase tracking-wider">
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
