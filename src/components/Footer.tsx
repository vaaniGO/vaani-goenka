const Footer = () => {
  return (
    <footer className="py-10">
      <div className="page-container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="meta-text">
            The background artwork is a work of{' '}
            <a
              href="https://www.bireswarsenart.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="link"
            >
              Bireswar Sen
            </a>, a Bengali artist whose finesse continues to inspire.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
