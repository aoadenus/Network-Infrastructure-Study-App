import type { ChapterId, RepairId } from "./types";

export const NOTEBOOK_LM_URL =
  "https://notebooklm.google.com/notebook/cd5ac0b9-1839-4119-bc65-09eaba72e46b";

export interface StudyResource {
  id: string;
  title: string;
  description: string;
  href: string;
}

export interface StudyCompanion {
  title: string;
  summary: string;
  tips: string[];
  resources: StudyResource[];
  notebookUrl?: string;
}

export const chapterCompanions: Record<ChapterId, StudyCompanion> = {
  ch6: {
    title: "Chapter 6 companion",
    summary:
      "Use the slide deck for definitions and the review packet for worked subnetting examples. If you only have 20 minutes, focus on subnet masks, host counts, and the design-phase order.",
    tips: [
      "Pause after each subnetting example and say the host-bit formula out loud.",
      "Match each design phase to what it produces: logical design, physical design, then cost/RFP work.",
    ],
    resources: [
      {
        id: "ch6-slides",
        title: "Chapter 6 slide deck",
        description: "Primary lecture PDF for network design and subnetting.",
        href: "materials/ch6-network-design.pdf",
      },
      {
        id: "hoa5d",
        title: "Annotated subnetting repair sheet",
        description: "Earlier repair material focused on borrowed bits and hosts per subnet.",
        href: "materials/repair-subnetting-hoa5d.pdf",
      },
      {
        id: "exam2-review",
        title: "Exam 2 review packet",
        description: "General exam review PDF with overlap for subnetting and design topics.",
        href: "materials/exam2-review.pdf",
      },
    ],
    notebookUrl: NOTEBOOK_LM_URL,
  },
  ch7: {
    title: "Chapter 7 companion",
    summary:
      "Read this deck with device roles in mind. The main goal is to stop mixing up hubs, switches, routers, and access points.",
    tips: [
      "When a question names a frame, think Layer 2 and MAC addresses.",
      "When a question names a packet between networks, think Layer 3 and routing.",
    ],
    resources: [
      {
        id: "ch7-slides",
        title: "Chapter 7 slide deck",
        description: "LAN devices, topologies, wired and wireless Ethernet.",
        href: "materials/ch7-lan.pdf",
      },
      {
        id: "exam2-review",
        title: "Exam 2 review packet",
        description: "Review material with device-role questions and LAN distinctions.",
        href: "materials/exam2-review.pdf",
      },
    ],
    notebookUrl: NOTEBOOK_LM_URL,
  },
  ch8: {
    title: "Chapter 8 companion",
    summary:
      "Focus on the hierarchy and VLAN purpose. This chapter is less about memorizing every vendor term and more about knowing what belongs at Access, Distribution, and Core.",
    tips: [
      "If the question asks about routing between VLANs, think Layer 3 switch.",
      "If the question asks about logical grouping without rewiring, think VLAN.",
    ],
    resources: [
      {
        id: "ch8-slides",
        title: "Chapter 8 slide deck",
        description: "Backbone architecture, layer hierarchy, and VLANs.",
        href: "materials/ch8-backbone-networks.pdf",
      },
      {
        id: "exam2-review",
        title: "Exam 2 review packet",
        description: "Quick exam review support for backbone and VLAN topics.",
        href: "materials/exam2-review.pdf",
      },
    ],
    notebookUrl: NOTEBOOK_LM_URL,
  },
  ch9: {
    title: "Chapter 9 companion",
    summary:
      "Use the WAN deck to build comparison language. The exam expects multiple advantages and at least one disadvantage, not just a one-line definition.",
    tips: [
      "Practice saying two strengths and one weakness for star, ring, and mesh.",
      "Tie your answer to cost, redundancy, latency, and management simplicity.",
    ],
    resources: [
      {
        id: "ch9-slides",
        title: "Chapter 9 slide deck",
        description: "WAN services and topology tradeoffs.",
        href: "materials/ch9-wan.pdf",
      },
      {
        id: "exam2-review",
        title: "Exam 2 review packet",
        description: "Review PDF with WAN architecture comparison support.",
        href: "materials/exam2-review.pdf",
      },
    ],
    notebookUrl: NOTEBOOK_LM_URL,
  },
  ch11: {
    title: "Chapter 11 companion",
    summary:
      "Use this chapter deck to memorize the CIA triad, the risk-assessment order, and the firewall/encryption distinctions that repeatedly show up in short-answer form.",
    tips: [
      "Say the five risk-assessment steps in order every time you open this chapter.",
      "Pair each security mechanism with its layer and primary job.",
    ],
    resources: [
      {
        id: "ch11-slides",
        title: "Chapter 11 slide deck",
        description: "Security goals, risk assessment, controls, firewalls, and encryption.",
        href: "materials/ch11-network-security.pdf",
      },
      {
        id: "exam2-review",
        title: "Exam 2 review packet",
        description: "Review PDF with CIA and firewall distinctions.",
        href: "materials/exam2-review.pdf",
      },
    ],
    notebookUrl: NOTEBOOK_LM_URL,
  },
};

export const repairCompanions: Partial<Record<RepairId, StudyCompanion>> = {
  "osi-vs-internet": {
    title: "OSI and Internet model repair companion",
    summary:
      "Use the earlier chapter slides to map each protocol and device to the correct layer family. The goal is clear layer vocabulary, not just memorizing numbers.",
    tips: [
      "Always pair a protocol with its layer and its PDU.",
      "If you can explain what a router or switch does, you usually know the layer too.",
    ],
    resources: [
      {
        id: "ch1",
        title: "Chapter 1 intro data communications",
        description: "Background deck with model and architecture foundations.",
        href: "materials/ch1-intro.pdf",
      },
      {
        id: "ch4",
        title: "Chapter 4 data link layer",
        description: "Layer 2 focus that helps distinguish switches and frames.",
        href: "materials/ch4-data-link-layer.pdf",
      },
      {
        id: "ch5",
        title: "Chapter 5 network and transport layers",
        description: "Layer 3 and Layer 4 repair deck.",
        href: "materials/ch5-network-transport.pdf",
      },
    ],
    notebookUrl: NOTEBOOK_LM_URL,
  },
  "mta-vs-mua": {
    title: "Mail agent repair companion",
    summary:
      "This repair pack is here specifically because MTA vs MUA confusion already cost points. Keep the client/server distinction front and center.",
    tips: [
      "If a user opens it, it is probably an MUA.",
      "If it relays mail between servers, it is an MTA.",
    ],
    resources: [
      {
        id: "ch2",
        title: "Chapter 2 application layer",
        description: "Email architecture, SMTP, POP, and IMAP context.",
        href: "materials/ch2-application-layer.pdf",
      },
      {
        id: "exam1-review",
        title: "Exam 1 review packet",
        description: "Earlier review material that overlaps with MTA and MUA repair.",
        href: "materials/exam1-review.pdf",
      },
    ],
    notebookUrl: NOTEBOOK_LM_URL,
  },
  "device-id": {
    title: "Device identification companion",
    summary:
      "Use these PDFs when you need to reset the difference between hub, switch, router, AP, and LAN-vs-backbone equipment.",
    tips: [
      "Listen for the PDU in the question: frames point to Layer 2, packets point to Layer 3.",
      "Do not answer with WAN services when the prompt is about LAN devices.",
    ],
    resources: [
      {
        id: "ch4",
        title: "Chapter 4 data link layer",
        description: "Layer 2 device behavior and frame handling.",
        href: "materials/ch4-data-link-layer.pdf",
      },
      {
        id: "ch7",
        title: "Chapter 7 LAN deck",
        description: "Hub, switch, router, and AP distinctions.",
        href: "materials/ch7-lan.pdf",
      },
    ],
    notebookUrl: NOTEBOOK_LM_URL,
  },
  "tcp-vs-udp": {
    title: "Transport protocol repair companion",
    summary:
      "This pair is foundational for later exam questions. The goal is to stop mixing up transport behavior with application protocols.",
    tips: [
      "TCP means reliability and ordering.",
      "UDP means lower overhead and lower latency.",
    ],
    resources: [
      {
        id: "ch5",
        title: "Chapter 5 network and transport layers",
        description: "Primary repair deck for TCP vs UDP and Layer 4 behavior.",
        href: "materials/ch5-network-transport.pdf",
      },
      {
        id: "exam1-review",
        title: "Exam 1 review packet",
        description: "Earlier review questions that overlap with transport-layer basics.",
        href: "materials/exam1-review.pdf",
      },
    ],
    notebookUrl: NOTEBOOK_LM_URL,
  },
  "binary-to-decimal": {
    title: "Binary conversion repair companion",
    summary:
      "Use these PDFs for the background, but do the actual learning in the drill and game modes. Conversion skill grows through repetition.",
    tips: [
      "Memorize the 128 64 32 16 8 4 2 1 pattern.",
      "Sum only the bit columns set to 1.",
    ],
    resources: [
      {
        id: "ch5",
        title: "Chapter 5 network and transport layers",
        description: "Addressing and binary context that supports subnetting repair.",
        href: "materials/ch5-network-transport.pdf",
      },
      {
        id: "hoa5d",
        title: "Annotated subnetting repair sheet",
        description: "Worked conversion and subnetting repair examples.",
        href: "materials/repair-subnetting-hoa5d.pdf",
      },
    ],
    notebookUrl: NOTEBOOK_LM_URL,
  },
  "decimal-to-binary": {
    title: "Decimal conversion repair companion",
    summary:
      "Use this alongside the subnetting drill. Conversions become exam-safe when you can reproduce the bits without hesitation.",
    tips: [
      "Walk from 128 downward and subtract what fits.",
      "Write all eight bits every time.",
    ],
    resources: [
      {
        id: "ch5",
        title: "Chapter 5 network and transport layers",
        description: "Addressing and binary background deck.",
        href: "materials/ch5-network-transport.pdf",
      },
      {
        id: "hoa5d",
        title: "Annotated subnetting repair sheet",
        description: "Worked practice on binary and subnetting.",
        href: "materials/repair-subnetting-hoa5d.pdf",
      },
    ],
    notebookUrl: NOTEBOOK_LM_URL,
  },
  "subnetting-basics": {
    title: "Subnetting repair companion",
    summary:
      "This is the highest-priority repair pack. Use the chapter deck for the rules and the annotated worksheet for the step-by-step work.",
    tips: [
      "Always solve hosts first using 2^hostBits - 2.",
      "Then convert host bits back into the prefix and dotted mask.",
    ],
    resources: [
      {
        id: "ch6",
        title: "Chapter 6 subnetting deck",
        description: "Primary chapter PDF for subnetting and design.",
        href: "materials/ch6-network-design.pdf",
      },
      {
        id: "hoa5d",
        title: "Annotated subnetting repair sheet",
        description: "Worked bits-borrowed and hosts-per-subnet examples.",
        href: "materials/repair-subnetting-hoa5d.pdf",
      },
      {
        id: "exam1-review",
        title: "Exam 1 review packet",
        description: "Earlier review packet showing where subnetting gaps appeared.",
        href: "materials/exam1-review.pdf",
      },
    ],
    notebookUrl: NOTEBOOK_LM_URL,
  },
  "network-vs-transport": {
    title: "Layer 3 vs Layer 4 companion",
    summary:
      "This repair pack exists to separate IP routing from TCP and UDP process delivery. That distinction supports later firewall and protocol questions too.",
    tips: [
      "Layer 3 answers which host.",
      "Layer 4 answers which process on that host.",
    ],
    resources: [
      {
        id: "ch5",
        title: "Chapter 5 network and transport layers",
        description: "Primary repair deck for Layer 3 and Layer 4.",
        href: "materials/ch5-network-transport.pdf",
      },
      {
        id: "ch4",
        title: "Chapter 4 data link layer",
        description: "Helpful contrast when separating frames from packets and segments.",
        href: "materials/ch4-data-link-layer.pdf",
      },
    ],
    notebookUrl: NOTEBOOK_LM_URL,
  },
};
