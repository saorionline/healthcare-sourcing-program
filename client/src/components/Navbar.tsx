import { Link } from "wouter";
import { MessageSquare } from "lucide-react";

export function Navbar() {
  return (
    <nav className="navbar is-white has-shadow" role="navigation" aria-label="main navigation">
      <div className="container">
        <div className="navbar-brand">
          <Link href="/" className="navbar-item">
            <span className="icon is-medium has-text-primary mr-2">
              <MessageSquare />
            </span>
            <span className="is-size-4 has-text-weight-bold" style={{ letterSpacing: "-0.5px" }}>
              MessageBoard
            </span>
          </Link>
        </div>

        <div className="navbar-menu">
          <div className="navbar-end">
            <div className="navbar-item">
              <div className="buttons">
                <a 
                  href="https://github.com" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="button is-light"
                >
                  <strong>GitHub</strong>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
