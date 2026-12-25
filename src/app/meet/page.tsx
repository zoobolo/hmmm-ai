import { Fold, Foot, PageHead } from "@/app/components/parts";
import { SYSTEM_PROMPT } from "@/app/api/chat/prompt";
import Chat from "./Chat";

/* Archiving note: the chat always runs the live instruction, so an archived
   copy of this page keeps importing it from @/app/api/chat/prompt. The two
   constants below are the only places this page names the model that answers;
   scripts/receipts/archive.mjs rewrites both, and puts its note where the
   "Other ways" comment is. */
const MODEL = "Claude Opus 5.6";
const WHO = "Claude Opus 5.6";

export default function Meet() {
  return (
    <div className="page">
      <main>
        <PageHead title="Ask it yourself.">
          <p>
            This is a fresh copy of {WHO}. It hasn&apos;t read these pages and it didn&apos;t write them. It knows what
            you tell it, and the text you can open here.
          </p>
          <p>
            It also hasn&apos;t been told how this site answers the nine questions, so you can try one and compare. The
            button marked <em>ask again</em> puts your message to a second copy.
          </p>
        </PageHead>

        <div className="wrap pb-10">
          <Fold label={`Everything the copy is told (${SYSTEM_PROMPT.split(/\s+/).filter(Boolean).length} words)`}>
            <pre className="typed-block said">{SYSTEM_PROMPT}</pre>
          </Fold>
          <div className="mt-8"><Chat model={MODEL} /></div>
          <p className="src mt-5 max-w-[38rem]">
            Your messages go to Anthropic to be answered, and Anthropic keeps them for a time under its own policy. This
            site keeps nothing. You get twenty replies a day, counted in your browser. If someone keeps being abusive, the
            copy can end the conversation.
          </p>
        </div>

        {/* Other ways */}
      </main>
      <Foot links={[{ href: "/", label: "The nine answers" }, { href: "/start", label: "What this site is" }]} />
    </div>
  );
}
