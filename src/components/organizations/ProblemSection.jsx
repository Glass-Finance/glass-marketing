import { payment } from "../../constants/problemPayment";
import ProblemStory, { Receipt, Reminder, StoryMessage, StoryPhone } from "../ProblemStory";

function GroupChat({ responses = false, confirm = false }) {
  return (
    <StoryPhone title={payment.community} chat>
      {!responses && <Reminder />}
      {responses && (
        <>
          {!confirm && (
            <StoryMessage sender="Chidi">Can you resend the account details?</StoryMessage>
          )}
          <StoryMessage sender={payment.member}>
            <Receipt />
          </StoryMessage>
          {confirm && (
            <StoryMessage sender={payment.member}>Has my levy been confirmed?</StoryMessage>
          )}
        </>
      )}
    </StoryPhone>
  );
}

function BankAlerts() {
  return (
    <StoryPhone title="Bank alerts">
      <div className="story-alert">
        <strong>Credit alert</strong>
        <b>₦5,000</b>
        <span>TRF: C MOKEME / DUES</span>
        <small>7:05 PM</small>
      </div>
      <div className="story-alert">
        <strong>Credit alert</strong>
        <b>{payment.amount}</b>
        <span>TRF: T AFOLAYAN / LEVY</span>
        <small>7:09 PM · {payment.reference}</small>
      </div>
    </StoryPhone>
  );
}

function Ledger({ matched = false }) {
  return (
    <div className="story-ledger">
      <div className="story-app-title">Ikeja Traders Club · Payment tracker</div>
      <table>
        <thead>
          <tr>
            <th>Member</th>
            <th>Amount</th>
            <th>Contribution</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Chidi Mokeme</td>
            <td>₦5,000</td>
            <td>Monthly dues</td>
            <td>Paid</td>
          </tr>
          <tr className="story-ledger-active">
            <td>{payment.member}</td>
            <td>{payment.amount}</td>
            <td>{payment.contribution}</td>
            <td>{matched ? "Paid" : "Checking"}</td>
          </tr>
          <tr>
            <td>Olivia Ogbaji</td>
            <td>₦10,000</td>
            <td>Reunion contribution</td>
            <td>Outstanding</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

const scenes = [
  { duration: 3200, content: <GroupChat /> },
  { duration: 1600, content: <GroupChat responses /> },
  { duration: 2600, content: <GroupChat responses confirm /> },
  { duration: 3800, content: <BankAlerts /> },
  { duration: 3800, content: <Ledger /> },
  {
    duration: 5400,
    content: (
      <div className="story-reconciliation">
        <div className="story-reconciliation-source">
          <GroupChat responses confirm />
        </div>
        <div className="story-reconciliation-source">
          <BankAlerts />
        </div>
        <Ledger matched />
      </div>
    ),
  },
];

export default function ProblemSection() {
  return (
    <ProblemStory
      heading="Monitoring Payments Shouldn't Be This Hard"
      description="Without centralized visibility, time is wasted and trust begins to weaken."
      summary="The Ikeja Traders Club administrator posts a dues reminder. After Tunde sends a ₦4,000 receipt and asks for confirmation, the administrator matches the receipt to a bank alert, then marks his development levy paid in a spreadsheet. Another member’s reunion contribution is still outstanding."
      scenes={scenes}
    />
  );
}
