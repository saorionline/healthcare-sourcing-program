import { Navbar } from "@/components/Navbar";
import { MessageForm } from "@/components/MessageForm";
import { MessageList } from "@/components/MessageList";

export default function Home() {
  return (
    <>
      <Navbar />
      
      {/* Hero Section */}
      <section className="hero is-primary is-medium">
        <div className="hero-body">
          <div className="container has-text-centered">
            <h1 className="title is-1 is-size-2-mobile">
              Community Board
            </h1>
            <p className="subtitle is-4 is-size-5-mobile opacity-90">
              Share your thoughts, ideas, and messages with everyone.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="section" style={{ marginTop: "-4rem" }}>
        <div className="container">
          <div className="columns is-centered">
            <div className="column is-10">
              
              {/* Messages Grid */}
              <div className="mb-6">
                <MessageList />
              </div>

              {/* Input Form Area - Centered and constrained width */}
              <div className="columns is-centered">
                <div className="column is-8">
                  <MessageForm />
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer has-background-white mt-6">
        <div className="content has-text-centered">
          <p className="has-text-grey-light is-size-7">
            <strong>MessageBoard</strong> built with React, Bulma & TypeScript.
          </p>
        </div>
      </footer>
    </>
  );
}
