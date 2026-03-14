const Footer = () => {
  return (
    <footer className="px-6 py-10 text-center border-t border-foreground/5">
      <p className="text-sm text-muted-foreground">
        © {new Date().getFullYear()} AIBeast. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
