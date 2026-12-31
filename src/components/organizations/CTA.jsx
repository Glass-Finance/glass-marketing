import "@fontsource/outfit/latin-400.css";
import { useNavigate } from "react-router-dom";
import { goToApp } from "../../utils/deviceRedirect";
import CTASection from "../common/CTASection";

export default function CTA() {
  const navigate = useNavigate();

  return (
    <CTASection
      appearance="waves"
      headline="Bring clarity to your organizational finances."
      subtext="Simplify payments. Eliminate follow-ups."
      buttonLabel="Create A Community"
      buttonHoverVariant="magnetic"
      onButtonClick={() => goToApp("/sign-up", navigate)}
    />
  );
}
