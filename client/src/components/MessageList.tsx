import { useMessages } from "@/hooks/use-messages";
import { Loader2, MessageCircle } from "lucide-react";

export function MessageList() {
  const { data: messages, isLoading, error } = useMessages();

  if (isLoading) {
    return (
      <div className="section has-text-centered py-6">
        <span className="icon is-large has-text-grey-light">
          <Loader2 className="animate-spin" size={48} />
        </span>
        <p className="has-text-grey mt-2">Loading messages...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="notification is-danger is-light">
        Failed to load messages. Please try again later.
      </div>
    );
  }

  if (!messages?.length) {
    return (
      <div className="section has-text-centered py-6">
        <div className="container is-max-desktop">
          <div className="box has-background-white-ter">
            <span className="icon is-large has-text-grey-light mb-2">
              <MessageCircle size={48} />
            </span>
            <p className="title is-5 has-text-grey">No messages yet</p>
            <p className="subtitle is-6 has-text-grey-light">Be the first to say hello!</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="columns is-multiline">
      {messages.map((message) => (
        <div key={message.id} className="column is-one-third-desktop is-half-tablet">
          <div className="card h-full">
            <div className="card-content">
              <div className="content">
                <p className="is-size-5 mb-4" style={{ minHeight: '3em' }}>
                  "{message.content}"
                </p>
                <div className="is-flex is-justify-content-space-between is-align-items-center mt-4">
                  <span className="tag is-light is-rounded">
                    #{message.id}
                  </span>
                  <span className="is-size-7 has-text-grey">
                    Just now
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
