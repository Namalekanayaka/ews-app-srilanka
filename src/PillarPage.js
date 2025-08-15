// ==============================================================================
// src/PillarPage.js
// A reusable component for displaying the four EWS pillar pages.
// ==============================================================================
import React from "react";
import {
  BarChart,
  CloudLightning,
  Megaphone,
  CheckCircle2,
  Info,
} from "lucide-react";
import {
  introContent,
  riskKnowledgeContent,
  monitoringContent,
  communicationContent,
  preparednessContent,
} from "./Content";
import { PillarPageContent } from "./Components";

function PillarPage({ title, icon: Icon, pillarKey }) {
  let content;
  switch (pillarKey) {
    case "risk_knowledge":
      content = riskKnowledgeContent;
      break;
    case "monitoring":
      content = monitoringContent;
      break;
    case "communication":
      content = communicationContent;
      break;
    case "preparedness":
      content = preparednessContent;
      break;
    default:
      content = introContent;
  }

  return <PillarPageContent title={title} icon={Icon} content={content} />;
}

export default PillarPage;
