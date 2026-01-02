import { useState } from "react";
import { useCreateMessage } from "@/hooks/use-messages";
import { Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function MessageForm() {
  const [content, setContent] = useState("");
  const createMessage = useCreateMessage();
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    createMessage.mutate({ content }, {
      onSuccess: () => {
        setContent("");
        toast({
          title: "Success",
          description: "Your message has been posted.",
        });
      },
      onError: (error) => {
        toast({
          title: "Error",
          description: error.message,
          variant: "destructive",
        });
      }
    });
  };

  return (
    <div className="box mt-6">
      <h3 className="title is-4 mb-4">Post a Message</h3>
      <form onSubmit={handleSubmit}>
        <div className="field">
          <label className="label">What's on your mind?</label>
          <div className="control">
            <textarea
              className="textarea"
              placeholder="Share your thoughts with the community..."
              rows={3}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              disabled={createMessage.isPending}
            />
          </div>
        </div>

        <div className="field">
          <div className="control">
            <button 
              type="submit" 
              className={`button is-primary ${createMessage.isPending ? 'is-loading' : ''}`}
              disabled={createMessage.isPending || !content.trim()}
            >
              <span className="icon is-small mr-1">
                <Send size={16} />
              </span>
              <span>Post Message</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
