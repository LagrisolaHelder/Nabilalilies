import React from "react";

export default function Footer() {
  return (
    <footer className="site-footer">
      <style>{`
        .site-footer {
          background: #fff;
          color: #111;
          font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif;
          font-size: 11px;
          letter-spacing: 0.02em;
          padding: 0 32px;
        }
        .footer-inner {
          max-width: 1280px;
          min-height: 96px;
          margin: 0 auto;
          border-top: 1px solid #dedede;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .footer-brand,
        .footer-meta {
          margin: 0;
        }
        .footer-brand {
          font-weight: 500;
        }
        .footer-meta {
          color: #777;
        }
        @media (max-width: 600px) {
          .site-footer { padding: 0 20px; }
          .footer-inner {
            min-height: 88px;
            align-items: flex-start;
            flex-direction: column;
            justify-content: center;
            gap: 6px;
          }
        }
      `}</style>

      <div className="footer-inner">
        <p className="footer-brand">Nabila Lilies</p>
        <p className="footer-meta">© {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
}
