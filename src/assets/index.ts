// Logo
export { default as Logo } from "./logo.webp";

// Logos For Marque
import MLogo1 from "./logos-marque/logo(1).webp";
import MLogo2 from "./logos-marque/logo(2).webp";
import MLogo3 from "./logos-marque/logo(3).webp";
import MLogo4 from "./logos-marque/logo(4).webp";
import MLogo5 from "./logos-marque/logo(5).webp";
import MLogo6 from "./logos-marque/logo(6).webp";
import MLogo7 from "./logos-marque/logo(7).webp";

export const MarqueLogos = [
  MLogo1,
  MLogo2,
  MLogo3,
  MLogo4,
  MLogo5,
  MLogo6,
  MLogo7,
];
// Trusted Users
import TrustedUser1 from "./trusted_users/trusted_user_1.webp";
import TrustedUser2 from "./trusted_users/trusted_user_2.webp";
import TrustedUser3 from "./trusted_users/trusted_user_3.webp";
import TrustedUser4 from "./trusted_users/trusted_user_4.webp";
import TrustedUser5 from "./trusted_users/trusted_user_5.webp";

export const TrustedUsers = [
  TrustedUser1,
  TrustedUser2,
  TrustedUser3,
  TrustedUser4,
  TrustedUser5,
];

// Hero Images
export { default as DesktopDashboardImg } from "./hero_imgs/dashboard.webp";
export { default as DesktopWorkSpace } from "./hero_imgs/workspace_hero_img.webp";
export { default as DesktopPersonalSpace } from "./hero_imgs/personal_chat_space.webp";
export { default as MobileDashboardImg } from "./hero_imgs/mobile-dashboard.webp";

// Closing banner decoration
export { default as CTADecorationImg } from "./cta-elements/cta-img-2.webp";

// Features Image

import contextual_communication from "./features_img/contextual_communication_img.webp";
import instant_onboarding from "./features_img/instant_onboarding.webp";
import knowledge_capture from "./features_img/knowledge_capture.webp";
import lightweight_chat from "./features_img/lightweight_chat_img.webp";
import simple_project_boards from "./features_img/simple_project_boards.webp";
import unified_workspace from "./features_img/unified_workspace.webp";

export const FeaturesBentoCardImages = [
  contextual_communication,
  lightweight_chat,
  simple_project_boards,
  unified_workspace,
  instant_onboarding,
  knowledge_capture,
];

// Team Members
// Add more photos here, then reference them by index in components/sections/Team.tsx.
// Members without a photo show an initials placeholder.
import TeamMember1 from "./TeamMembers/1.webp";
import TeamMember2 from "./TeamMembers/2.webp";

export const TeamMemberImages = [TeamMember1, TeamMember2];
