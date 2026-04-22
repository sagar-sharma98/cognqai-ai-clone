export const modalMessages = {
  default: {
    title: "Coming Soon",
    message:
      "We are polishing this part of the experience right now. For the moment, you can keep exploring the homepage and we can wire this section next.",
  },
  contact: {
    title: "Let's Build Something Smart",
    message:
      "This contact flow is not wired yet, but the design is ready. We can connect a real form, calendar, or WhatsApp flow next.",
  },
  exploreSolutions: {
    title: "Explore Solutions",
    message:
      "This CTA can open a deeper solutions page or lead form next. Right now, we are keeping the flow lightweight with this modal.",
  },
  strategyCall: {
    title: "Strategy Call Coming Next",
    message:
      "This CTA is ready visually. We can connect it to a booking flow, meeting link, or custom form whenever you want.",
  },
  roadmapStrategyCall: {
    title: "Strategy Call Coming Next",
    message:
      "This call-to-action is ready for a real booking flow. We can connect it to Calendly, a custom form, or a direct outreach option next.",
  },
  aboutExpansion: {
    title: "About Section Expansion",
    message:
      "This button is a nice spot for a deeper company story. We can connect it to an About page or a richer modal next.",
  },
  servicesOverview: {
    title: "All Services",
    message:
      "The service overview is ready visually. We can turn this into a full services page or a conversion-focused modal whenever you want.",
  },
  placeholderContact: {
    title: "Contact Flow Coming Next",
    message:
      "We can connect this placeholder page to a real enquiry or booking flow next. The UI is ready for that last step.",
  },
};

export function createPageModal(label) {
  return {
    title: `${label} Is On The Way`,
    message:
      "That page is being prepared right now. We can keep using the homepage as the main experience until the inner page is ready.",
  };
}

export function createSocialModal(label) {
  return {
    title: `${label} Link Coming Next`,
    message:
      "This social link is ready to be connected once you want to plug in the final destination.",
  };
}

export function createFooterColumnModal(columnTitle) {
  return {
    title: `${columnTitle} Link Coming Next`,
    message:
      "This footer destination is ready to connect to a proper page whenever you want to build it next.",
  };
}

export const legalModalMessages = {
  terms: {
    title: "Terms of Service",
    message:
      "We can add the full legal page here once you want to wire the production content.",
  },
  privacy: {
    title: "Privacy Policy",
    message:
      "This link is ready for your final privacy content whenever you want to connect it.",
  },
};
