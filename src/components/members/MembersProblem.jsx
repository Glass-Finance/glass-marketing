import { payment } from "../../constants/problemPayment";
import ProblemStory, { Receipt, Reminder, StoryMessage, StoryPhone } from "../ProblemStory";

function MemberChat({ step }) {
  return (
    <StoryPhone title={payment.community} chat>
      {step === "reminder" && <Reminder />}
      {step === "thread" && (
        <>
          <StoryMessage sender="Admin">
            Please include the contribution name in your transfer description.
          </StoryMessage>
          <StoryMessage sender="Chidi">Can you resend the account details?</StoryMessage>
          <StoryMessage outgoing>Where should I send my levy?</StoryMessage>
        </>
      )}
      {step === "search" && (
        <>
          <div className="story-field">⌕ &nbsp; Account details</div>
          <StoryMessage sender="Admin">
            <p>Access Bank · {payment.account}</p>
            <p>{payment.community}</p>
            <p>Add the contribution name when you transfer.</p>
          </StoryMessage>
        </>
      )}
      {step === "request" && (
        <StoryMessage sender="Admin">
          Tunde, can you resend your development levy receipt? I’m checking the payment tracker.
        </StoryMessage>
      )}
      {(step === "sent" || step === "resent") && (
        <>
          {step === "resent" && (
            <StoryMessage sender="Admin">
              Tunde, can you resend your development levy receipt?
            </StoryMessage>
          )}
          <StoryMessage outgoing>
            <Receipt />
            {step === "resent" ? "Resending my levy receipt." : "Here’s my levy receipt."}
          </StoryMessage>
        </>
      )}
    </StoryPhone>
  );
}

function Transfer({ step }) {
  return (
    <StoryPhone title={step === "recipient" ? "Choose recipient" : "Enter amount"}>
      <div className="story-form">
        <div className="story-form-progress" data-step={step} />
        {step === "recipient" ? (
          <>
            <div>
              Recipient bank<div className="story-field">Access Bank</div>
            </div>
            <div>
              Account number<div className="story-field">{payment.account}</div>
            </div>
            <strong>{payment.community}</strong>
          </>
        ) : (
          <>
            <div className="story-field">
              <strong>{payment.community}</strong>
              <p>Access Bank · {payment.account}</p>
            </div>
            <div>
              Amount<div className="story-field">{payment.amount}</div>
            </div>
            <div>
              Description<div className="story-field">{payment.contribution}</div>
            </div>
          </>
        )}
        <span className="story-action">{step === "recipient" ? "Continue" : "Send ₦4,000"}</span>
      </div>
    </StoryPhone>
  );
}

function Gallery({ selected = false }) {
  return (
    <StoryPhone title="Screenshots">
      <div className="story-gallery">
        {[
          "₦5,000|Monthly dues",
          "₦10,000|Reunion",
          "₦4,000|Development levy",
          "₦5,000|Monthly dues",
        ].map((item, index) => {
          const [amount, label] = item.split("|");
          return (
            <div key={index} className={selected && index === 2 ? "story-gallery-selected" : ""}>
              <span>✓</span>
              <b>{amount}</b>
              <small>{label}</small>
            </div>
          );
        })}
      </div>
    </StoryPhone>
  );
}

const scenes = [
  { duration: 2200, content: <MemberChat step="reminder" /> },
  { duration: 1400, content: <MemberChat step="thread" /> },
  { duration: 2400, content: <MemberChat step="search" /> },
  { duration: 2000, content: <Transfer step="recipient" /> },
  { duration: 2400, content: <Transfer step="amount" /> },
  {
    duration: 1900,
    content: (
      <StoryPhone title="Transfer details">
        <Receipt />
        <span className="story-action">Receipt saved</span>
      </StoryPhone>
    ),
  },
  { duration: 1700, content: <MemberChat step="sent" /> },
  { duration: 2000, content: <MemberChat step="request" /> },
  { duration: 900, content: <Gallery /> },
  { duration: 1400, content: <Gallery selected /> },
  { duration: 3500, content: <MemberChat step="resent" /> },
];

export default function MembersProblem() {
  return (
    <ProblemStory
      heading="Paying Dues Shouldn’t Be A Hassle"
      description="From searching group chats for payment details to switching apps and keeping receipts, a simple payment becomes unnecessarily complicated."
      summary="Tunde finds Ikeja Traders Club’s account details in the group chat, switches to his bank, and manually enters the account, ₦4,000 amount, and development levy description. He saves and sends the receipt. When the admin asks for proof again, Tunde finds the same screenshot among several receipts and sends it again."
      scenes={scenes}
    />
  );
}
