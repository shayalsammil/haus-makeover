const Logo = ({ compact = false }: { compact?: boolean }) => (
  <div className="logo-wrap">
    <div className="logo-mark">
      <span>haus</span>
    </div>
    {!compact && (
      <div className="logo-name">
        HAUS <b>MAKEOVER</b>
      </div>
    )}
  </div>
);

export default Logo;
