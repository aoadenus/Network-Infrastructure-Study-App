import type { ChapterId, GameQuestion, RepairId } from "./types";

export interface PacManRound {
  id: string;
  title: string;
  prompt: string;
  lesson: string;
  confusion: string;
  debrief: string;
  correctSet: string[];
  wrongSet: string[];
  ordered?: boolean;
  chapter: ChapterId | RepairId;
  route: string;
}

export interface GameIdea {
  id: string;
  title: string;
  genre: string;
  focus: string;
  pitch: string;
}

export const pacmanRounds: PacManRound[] = [
  {
    id: "maze-design-phases",
    title: "Design Process Run",
    prompt: "Collect the network design phases in the correct order.",
    lesson:
      "Network design is iterative, but the classic study order is Needs Analysis, Technology Design, then Cost Assessment.",
    confusion:
      "Students often jump straight to devices and circuits, which skips the needs analysis stage.",
    debrief:
      "If you can say the phase names in order and state what each phase produces, you are ready for a common Exam 2 short-answer.",
    correctSet: ["Needs Analysis", "Technology Design", "Cost Assessment"],
    wrongSet: ["Install cables", "Write ACLs", "Reset routers", "Patch servers", "Buy APs"],
    ordered: true,
    chapter: "ch6",
    route: "/study/ch6",
  },
  {
    id: "maze-subnet-facts",
    title: "Subnet Fact Chase",
    prompt: "Collect facts that belong to a /27 subnet.",
    lesson:
      "A /27 leaves 5 host bits, so it supports 30 usable hosts and uses mask 255.255.255.224.",
    confusion:
      "The common mistake is forgetting usable hosts are 2^hostBits - 2, not just 2^hostBits.",
    debrief:
      "This round ties prefix length, host bits, usable hosts, and dotted-decimal mask together. That exact chain shows up on the exam.",
    correctSet: ["5 host bits", "30 hosts", "255.255.255.224", "8 subnets in /24"],
    wrongSet: ["6 host bits", "62 hosts", "255.255.255.192", "4 subnets in /24"],
    chapter: "ch6",
    route: "/subnetting",
  },
  {
    id: "maze-lan-components",
    title: "LAN Device Sort",
    prompt: "Collect LAN components and avoid WAN-only services.",
    lesson:
      "Know the difference between end-user LAN devices and WAN services. That device-role clarity was one of the documented weak spots.",
    confusion:
      "Students often list MPLS or leased lines when the question is really asking about a LAN.",
    debrief:
      "Hub, switch, NIC, Ethernet cable, and AP are LAN-side concepts. MPLS and leased lines belong to WAN service discussions.",
    correctSet: ["NIC", "Switch", "Access Point", "Hub", "Ethernet cable"],
    wrongSet: ["MPLS", "T-Carrier", "Leased line", "Metro Ethernet", "VPN tunnel"],
    chapter: "ch7",
    route: "/compare/hub-switch-router-ap",
  },
  {
    id: "maze-backbone-layers",
    title: "Backbone Builder",
    prompt: "Collect backbone-layer components and avoid access-layer distractors.",
    lesson:
      "Backbone questions usually hinge on the difference between Access, Distribution, and Core.",
    confusion:
      "A workstation NIC or AP is not a backbone component, even though it touches the network.",
    debrief:
      "Distribution switches, core routing, and MDF equipment belong in the backbone discussion. Access devices belong at the edge.",
    correctSet: ["Layer 3 switch", "Distribution switch", "Core router", "MDF equipment"],
    wrongSet: ["Workstation NIC", "USB hub", "VoIP handset", "Student laptop"],
    chapter: "ch8",
    route: "/study/ch8",
  },
  {
    id: "maze-wan-star",
    title: "WAN Tradeoff Hunt",
    prompt: "Collect true STAR WAN traits and avoid mesh or ring claims.",
    lesson:
      "Star WANs are easy to manage and usually have low hop counts, but the central site is a single point of failure.",
    confusion:
      "Students mix star and mesh by saying star is the most redundant. It is not.",
    debrief:
      "To earn full credit, give at least two advantages and one disadvantage. This round makes you rehearse that pattern.",
    correctSet: ["Simple management", "1-2 hops", "Central site SPOF"],
    wrongSet: ["Most redundant", "O(n^2) circuits", "Survives any single circuit loss", "No central dependency"],
    chapter: "ch9",
    route: "/study/ch9",
  },
  {
    id: "maze-cia",
    title: "CIA Sweep",
    prompt: "Collect the CIA triad and avoid nearby security buzzwords.",
    lesson:
      "Confidentiality, Integrity, and Availability are the security goals your professor expects you to state exactly.",
    confusion:
      "Authenticity sounds security-related, but it is not part of the CIA triad.",
    debrief:
      "Memorizing the exact CIA wording helps you answer security definitions cleanly and quickly.",
    correctSet: ["Confidentiality", "Integrity", "Availability"],
    wrongSet: ["Authenticity", "Authority", "Auditability", "Anonymity", "Throughput"],
    chapter: "ch11",
    route: "/study/ch11",
  },
  {
    id: "maze-risk-steps",
    title: "Risk Assessment Route",
    prompt: "Collect the risk assessment steps in the correct order.",
    lesson:
      "The formal order is measurement criteria, inventory assets, identify threats, document controls, then identify improvements.",
    confusion:
      "People often start with threats, but the grading order begins with the measurement criteria.",
    debrief:
      "Order matters here because the criteria define how later risks are scored. This is a memorization-heavy exam item.",
    correctSet: [
      "Develop criteria",
      "Inventory assets",
      "Identify threats",
      "Document controls",
      "Identify improvements",
    ],
    wrongSet: ["Encrypt data", "Install IDS", "Patch servers", "Train staff", "Buy firewall"],
    ordered: true,
    chapter: "ch11",
    route: "/study/ch11",
  },
  {
    id: "maze-mta-mua",
    title: "Mail Agent Match",
    prompt: "Collect MUAs and avoid MTAs.",
    lesson:
      "An MUA is the end-user client. An MTA is the server software that moves mail between servers.",
    confusion:
      "If a human opens it, it is probably an MUA. If the mail pipeline hands off to it, it is probably an MTA.",
    debrief:
      "Outlook and Thunderbird are MUAs. Postfix and Sendmail are MTAs. That distinction cost points before, so this round keeps drilling it.",
    correctSet: ["Outlook", "Thunderbird", "Apple Mail", "Gmail Web UI"],
    wrongSet: ["Postfix", "Sendmail", "Exchange Server", "Qmail"],
    chapter: "mta-vs-mua",
    route: "/repair/mta-vs-mua",
  },
  {
    id: "maze-transport-layer",
    title: "Transport Layer Hunt",
    prompt: "Collect transport-layer protocols and avoid other layers.",
    lesson:
      "TCP and UDP are transport-layer protocols. IP is network layer. HTTP and SMTP are application layer.",
    confusion:
      "Students confuse protocols they use often with the transport layer they ride on top of.",
    debrief:
      "When asked about layers, match the protocol to its actual layer instead of the app you associate it with.",
    correctSet: ["TCP", "UDP"],
    wrongSet: ["IP", "HTTP", "Ethernet", "ARP", "SMTP", "DNS"],
    chapter: "tcp-vs-udp",
    route: "/repair/tcp-vs-udp",
  },
];

export const flappyQuestions: GameQuestion[] = [
  {
    id: "flight-mask-26",
    prompt: "Which subnet mask matches /26?",
    correct: "255.255.255.192",
    wrong: ["255.255.255.224", "255.255.255.128", "255.255.255.240"],
    explanation: "/26 means 26 network bits and 6 host bits, which converts to 255.255.255.192.",
    misconception:
      "The common trap is picking /27's mask 255.255.255.224 because the last octet values look similar.",
    chapter: "ch6",
    route: "/subnetting",
  },
  {
    id: "flight-hosts-24",
    prompt: "How many usable hosts does /24 provide?",
    correct: "254",
    wrong: ["256", "255", "253"],
    explanation: "/24 leaves 8 host bits, so usable hosts = 2^8 - 2 = 254.",
    misconception:
      "Do not forget to subtract the network and broadcast addresses. That is why 256 is wrong.",
    chapter: "ch6",
    route: "/subnetting",
  },
  {
    id: "flight-prefix-50-hosts",
    prompt: "What is the minimum prefix for at least 50 usable hosts?",
    correct: "/26",
    wrong: ["/27", "/25", "/28"],
    explanation: "You need 6 host bits because 2^6 - 2 = 62. That leaves a /26 prefix.",
    misconception:
      "/27 only gives 30 hosts, so it is too small even though it feels close.",
    chapter: "ch6",
    route: "/subnetting",
  },
  {
    id: "flight-switch-mac",
    prompt: "Which device forwards frames by MAC address?",
    correct: "Switch",
    wrong: ["Router", "Hub", "Access Point"],
    explanation: "A Layer 2 switch learns MAC-to-port mappings and forwards each frame to the correct port.",
    misconception:
      "A router forwards by IP, not MAC. A hub does not make selective forwarding decisions at all.",
    chapter: "ch7",
    route: "/compare/hub-switch-router-ap",
  },
  {
    id: "flight-router-networks",
    prompt: "Which device connects different IP networks?",
    correct: "Router",
    wrong: ["Switch", "Hub", "NIC"],
    explanation: "Routers operate at Layer 3 and forward packets between different IP networks.",
    misconception:
      "Switches move traffic within a LAN segment. They are not the same as inter-network routing.",
    chapter: "ch7",
    route: "/compare/hub-switch-router-ap",
  },
  {
    id: "flight-wireless-access",
    prompt: "Which media access method belongs to wireless Ethernet?",
    correct: "CSMA/CA",
    wrong: ["CSMA/CD", "Token passing", "Polling"],
    explanation: "Wireless Ethernet avoids collisions before they occur, so it uses CSMA/CA.",
    misconception:
      "CSMA/CD belongs to wired Ethernet, where collisions can be detected directly on the medium.",
    chapter: "ch7",
    route: "/study/ch7",
  },
  {
    id: "flight-vlan-routing",
    prompt: "What is best for routing traffic between VLANs?",
    correct: "Layer 3 switch",
    wrong: ["Layer 2 switch", "Hub", "Access Point"],
    explanation:
      "A Layer 3 switch combines switching with routing and is commonly used for inter-VLAN routing.",
    misconception:
      "A Layer 2 switch can switch inside a VLAN but cannot route between VLAN subnets by itself.",
    chapter: "ch8",
    route: "/study/ch8",
  },
  {
    id: "flight-vlan-tagging",
    prompt: "Which standard tags VLAN traffic on trunk links?",
    correct: "802.1Q",
    wrong: ["802.11", "802.3", "802.1X"],
    explanation: "IEEE 802.1Q is the trunk tagging standard for VLAN traffic between switches.",
    misconception:
      "802.11 is Wi-Fi, 802.3 is Ethernet in general, and 802.1X is for access control.",
    chapter: "ch8",
    route: "/study/ch8",
  },
  {
    id: "flight-wan-star",
    prompt: "Which WAN architecture has the lowest cost per site but a central point of failure?",
    correct: "Star",
    wrong: ["Mesh", "Ring", "Full Mesh"],
    explanation: "A star WAN is cheaper because each remote site needs only one link to the hub.",
    misconception:
      "The tradeoff is that the hub site becomes a single point of failure, so it is not the most robust design.",
    chapter: "ch9",
    route: "/study/ch9",
  },
  {
    id: "flight-wan-mesh",
    prompt: "Which WAN architecture is the most redundant and most expensive?",
    correct: "Full Mesh",
    wrong: ["Star", "Ring", "Partial Mesh"],
    explanation: "Full mesh connects every site to every other site, maximizing redundancy and cost.",
    misconception:
      "If the prompt asks for both robust and expensive, full mesh is usually the answer.",
    chapter: "ch9",
    route: "/study/ch9",
  },
  {
    id: "flight-firewall-layer",
    prompt: "Which firewall type inspects at Layer 5 and above?",
    correct: "Application-level",
    wrong: ["Packet-level", "NAT", "ARP"],
    explanation:
      "Application-level firewalls understand the application protocol and can inspect higher-layer behavior.",
    misconception:
      "Packet-level filtering mostly checks IPs, ports, and protocols at Layers 3 and 4.",
    chapter: "ch11",
    route: "/compare/firewalls",
  },
  {
    id: "flight-crypto-speed",
    prompt: "Which encryption type is fastest for bulk data?",
    correct: "Symmetric",
    wrong: ["Asymmetric", "Hash", "RSA"],
    explanation:
      "Symmetric encryption uses one shared key and is much faster for large amounts of data.",
    misconception:
      "Asymmetric encryption helps with key exchange, but it is slower and not used for bulk payload encryption by itself.",
    chapter: "ch11",
    route: "/compare/sym-asym",
  },
  {
    id: "flight-cia-trap",
    prompt: "Which term is NOT part of the CIA triad?",
    correct: "Authenticity",
    wrong: ["Confidentiality", "Integrity", "Availability"],
    explanation: "The CIA triad is Confidentiality, Integrity, and Availability.",
    misconception:
      "Authenticity matters in security, but it is not one of the three letters in the CIA triad.",
    chapter: "ch11",
    route: "/study/ch11",
  },
  {
    id: "flight-risk-step",
    prompt: "What is the first step of a formal risk assessment?",
    correct: "Develop criteria",
    wrong: ["Inventory assets", "Identify threats", "Identify improvements"],
    explanation:
      "You start by developing measurement criteria so every later step can be evaluated on a consistent scale.",
    misconception:
      "Students often jump to threats first, but the grading order starts with criteria.",
    chapter: "ch11",
    route: "/study/ch11",
  },
  {
    id: "flight-outlook",
    prompt: "Outlook is what kind of mail component?",
    correct: "MUA",
    wrong: ["MTA", "MDA", "MX"],
    explanation: "Outlook is a Mail User Agent because it is the client a person opens and uses.",
    misconception:
      "If a human clicks it to read mail, it is an MUA, not a server-side transfer agent.",
    chapter: "mta-vs-mua",
    route: "/repair/mta-vs-mua",
  },
  {
    id: "flight-sendmail",
    prompt: "Sendmail is what kind of mail component?",
    correct: "MTA",
    wrong: ["MUA", "MDA", "POP"],
    explanation: "Sendmail is a Mail Transfer Agent, which is server software that moves mail between systems.",
    misconception:
      "MTA is the server role. MUA is the user-facing mail client.",
    chapter: "mta-vs-mua",
    route: "/repair/mta-vs-mua",
  },
  {
    id: "flight-dns-udp",
    prompt: "DNS normally uses which transport protocol?",
    correct: "UDP",
    wrong: ["TCP", "ICMP", "ARP"],
    explanation: "DNS queries are usually small request-response exchanges, so UDP is the default transport.",
    misconception:
      "DNS can use TCP for zone transfers or large responses, but the default expectation is UDP.",
    chapter: "tcp-vs-udp",
    route: "/repair/tcp-vs-udp",
  },
  {
    id: "flight-bin-to-dec",
    prompt: "What is binary 11000000 in decimal?",
    correct: "192",
    wrong: ["128", "224", "240"],
    explanation: "11000000 means 128 + 64 = 192.",
    misconception:
      "Only the bits set to 1 count toward the sum. The trailing zeros contribute nothing.",
    chapter: "binary-to-decimal",
    route: "/repair/binary-to-decimal",
  },
  {
    id: "flight-dec-to-bin",
    prompt: "What is decimal 224 in binary?",
    correct: "11100000",
    wrong: ["11000000", "11110000", "10100000"],
    explanation: "224 = 128 + 64 + 32, so the first three bits are 1 and the rest are 0.",
    misconception:
      "11110000 would equal 240, not 224, because it adds the 16 column too.",
    chapter: "decimal-to-binary",
    route: "/repair/decimal-to-binary",
  },
];

export const gameIdeas: GameIdea[] = [
  {
    id: "idea-subnet-sprint",
    title: "Subnet Sprint",
    genre: "Timed runner",
    focus: "Chapter 6 subnetting",
    pitch:
      "Dash between lanes labeled with masks or host counts while solving a stream of subnet sizing prompts under a short timer.",
  },
  {
    id: "idea-firewall-frenzy",
    title: "Firewall Frenzy",
    genre: "Traffic sorting",
    focus: "Chapter 11 security distinctions",
    pitch:
      "Route incoming traffic to packet-level or application-level defenses before bad requests reach the server, with feedback on why each filter is correct.",
  },
  {
    id: "idea-topology-architect",
    title: "Topology Architect",
    genre: "Constraint puzzle",
    focus: "Chapter 9 WAN tradeoffs",
    pitch:
      "Build a WAN for different business scenarios by balancing budget, redundancy, and latency, then justify the design for full-credit style reasoning.",
  },
];
