import SolutionSection from "../common/SolutionSection";
import {
  RecurringIcon,
  OutstandingIcon,
  HistoryIcon,
  MemberManagementIcon,
} from "../common/SolutionIcons";

// Copy, icons and artwork follow the Figma "organizations" solution frame.
//
// illustration: { publicId, width, left, w, h, visibleHeight? }
//   width  – Cloudinary delivery width (drives the srcSet)
//   left/w/h – the artwork's box in Figma px on a 592-wide card (bottom-anchored)
//   visibleHeight – where the card's bottom edge clips the artwork
const features = [
  {
    Icon: RecurringIcon,
    title: "Set Up Recurring Payment Plans",
    desc: ["Set up recurring dues and let Glass handle", "scheduled collections."],
    illustration: {
      publicId: "glass/solution/org-recurring-plans-review",
      width: 884,
      left: 78,
      w: 435.5,
      h: 418.4,
      visibleHeight: 222,
      alt: "The Create Payment Plan review screen showing a recurring monthly dues plan",
    },
  },
  {
    Icon: OutstandingIcon,
    title: "Stay on Top of Outstanding Payments",
    desc: [
      "Easily identify unpaid contributions and follow up",
      "with members who still need to pay.",
    ],
    illustration: {
      publicId: "glass/solution/org-outstanding",
      width: 971,
      left: 64,
      w: 485.5,
      h: 232,
    },
  },
  {
    Icon: HistoryIcon,
    title: "Track Each Member Payment History",
    desc: ["Review individual member payments and total", "collections per plan."],
    illustration: {
      publicId: "glass/solution/org-payment-history",
      width: 982,
      left: 48,
      w: 491,
      h: 225,
    },
  },
  {
    Icon: MemberManagementIcon,
    iconPx: 32,
    title: "Manage All Your Members in One Place",
    desc: ["Organise your members, access their details and", "manage their payment obligations."],
    illustration: {
      publicId: "glass/solution/org-member-management",
      width: 956,
      left: 60.2,
      w: 471.6,
      h: 437.1,
      visibleHeight: 220,
      alt: "The Members dashboard with member counts, a search bar, and payment status filters",
    },
  },
];

export default function OurSolution() {
  return (
    <SolutionSection
      variant="orgs"
      headline="Built-In Transparency for Every Transaction"
      subtext="Centralize payments, records, and visibility in one shared system, so your team stops chasing and starts leading."
      subtextMaxWidth="640px"
      features={features}
    />
  );
}
