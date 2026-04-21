import type { ChapterContent } from "./types";

export const chapters: ChapterContent[] = [
  {
    id: "ch6",
    title: "Chapter 6 — Network Design",
    summary:
      "Network design is a building-block, iterative process. You gather needs, pick technology to satisfy them, and price it out. This is also the chapter where subnetting lives.",
    examFocus: [
      "Network architecture components (Access, Distribution, Core; LAN/BN/WAN/Internet access)",
      "BAN and WAN — where they sit and what they connect",
      "Three phases of the design process: Needs Analysis, Technology Design, Cost Assessment",
      "IP address subnetting: bits borrowed, #subnets = 2^n, usable hosts = 2^h - 2",
      "Baseline metrics and capacity planning for circuits",
    ],
    keyTerms: [
      { term: "Needs Analysis", definition: "Design phase that identifies users, applications, geographic scope, and categorizes traffic (typical vs high-volume)." },
      { term: "Technology Design", definition: "Phase that selects physical clients, servers, circuits, and devices; produces a physical network design." },
      { term: "Cost Assessment", definition: "Phase that builds the RFP, evaluates vendor proposals, and compares TCO." },
      { term: "Baseline", definition: "Snapshot of current network metrics used to compare against new design requirements." },
      { term: "Access Layer", definition: "Hierarchical layer closest to the user — typically a LAN or WLAN." },
      { term: "Distribution Layer", definition: "Connects access-layer LANs to the core within a building (building backbone)." },
      { term: "Core Layer", definition: "Connects building backbones and provides WAN/Internet access (campus backbone)." },
      { term: "Capacity Planning", definition: "Estimating the circuit size and type needed for each network component." },
      { term: "CIDR", definition: "Slash notation (e.g., /24) indicating the number of network bits in an IP address." },
      { term: "Usable Hosts", definition: "2^(host bits) - 2 — subtract network and broadcast addresses." },
    ],
    commonMistakes: [
      "Using 2^n for usable hosts instead of 2^n - 2.",
      "Forgetting that the network address and broadcast address are not usable hosts.",
      "Confusing Distribution Layer (building BN) with Core Layer (campus BN).",
      "Skipping the Needs Analysis step and jumping straight to tech selection.",
      "Treating design as linear — it is iterative: new requirements loop you back.",
    ],
    likelyQuestions: [
      "A subnet must support 30 usable hosts. How many host bits are required?",
      "Which design phase produces the RFP?",
      "Which layer connects different buildings on a campus?",
      "What is the CIDR notation for 255.255.255.192?",
      "Given /26, how many usable hosts per subnet?",
    ],
    whyItMatters:
      "Subnetting is the single most point-costly Exam 2 topic. The design phases show up in short-answer questions. If you can recite the three phases AND calculate bits/hosts cleanly, you cover a huge chunk of the exam.",
  },
  {
    id: "ch7",
    title: "Chapter 7 — Local Area Networks (LAN)",
    summary:
      "LANs connect devices in a small area. Know the devices, know the topologies, know the difference between logical and physical, and know wired vs wireless.",
    examFocus: [
      "LAN components: NIC, cabling, hub, switch, router, access point, server",
      "Hub vs Switch vs Router vs Access Point",
      "Wired vs Wireless Ethernet (CSMA/CD vs CSMA/CA)",
      "Types of wired Ethernet: logical (bus vs star) vs physical topology",
      "Topologies: Bus, Star, Mesh",
      "Wireless frequency ranges (2.4 GHz vs 5 GHz tradeoffs)",
      "Improving LAN performance (upgrade to switched, segment, increase bandwidth, manage users)",
    ],
    keyTerms: [
      { term: "NIC", definition: "Network Interface Card — operates at Layers 1 and 2; holds the MAC address." },
      { term: "Hub", definition: "Multiport repeater; logical bus topology — every device sees every frame; one collision domain." },
      { term: "Switch", definition: "Layer 2 device; forwards frames only to the destination port using MAC addresses; logical star." },
      { term: "Router", definition: "Layer 3 device; connects different networks and forwards packets by IP." },
      { term: "Access Point", definition: "Bridges wireless clients to the wired LAN." },
      { term: "CSMA/CD", definition: "Wired Ethernet media access — detects collisions after they occur." },
      { term: "CSMA/CA", definition: "Wireless Ethernet media access — avoids collisions before they occur via RTS/CTS and backoff." },
      { term: "Logical Topology", definition: "How the network works conceptually (how data flows)." },
      { term: "Physical Topology", definition: "How the network is physically laid out / cabled." },
      { term: "2.4 GHz", definition: "Longer range, more interference (microwaves, Bluetooth), fewer non-overlapping channels." },
      { term: "5 GHz", definition: "Shorter range, less interference, more bandwidth and non-overlapping channels." },
    ],
    commonMistakes: [
      "Saying a hub uses a physical bus — it uses a physical star but a LOGICAL bus.",
      "Listing 'router' as a LAN device when the question asks for LAN components.",
      "Confusing switches (Layer 2, MAC) with routers (Layer 3, IP).",
      "Forgetting APs are layer 1/2 and still require a switch/router behind them.",
      "Mixing up CSMA/CD (wired) and CSMA/CA (wireless).",
    ],
    likelyQuestions: [
      "List two differences between a hub and a switch.",
      "Why does a switch reduce collisions compared to a hub?",
      "Name two advantages of 5 GHz over 2.4 GHz Wi-Fi.",
      "Which topology has no single point of failure and why?",
      "What is the logical vs physical topology of a modern switched Ethernet LAN?",
    ],
    whyItMatters:
      "This chapter is where 'no clear device distinction' from Exam 1 bites you again. If you can cleanly separate hub/switch/router/AP and wired/wireless Ethernet, you lock in several questions.",
  },
  {
    id: "ch8",
    title: "Chapter 8 — Backbone Networks",
    summary:
      "Backbones glue LANs together. Know the three hierarchical layers, know Layer 2 vs Layer 3 switches, and know what a VLAN is and why you would use one.",
    examFocus: [
      "Layer 2 switches (MAC-based, transparent) vs Layer 3 switches (routing between VLAN subnets)",
      "Hierarchical layers: Access, Distribution, Core",
      "BN architectures: switched backbone, routed backbone, VLAN backbone",
      "VLANs — logical segmentation without physical rewiring",
      "Where backbone devices live (MDF / IDF)",
    ],
    keyTerms: [
      { term: "Layer 2 Switch", definition: "Forwards frames based on MAC addresses; does not change the message; transparent." },
      { term: "Layer 3 Switch", definition: "Combines switch and router features; enables routing between VLANs at high speed." },
      { term: "VLAN", definition: "Virtual LAN — logical grouping of ports/devices regardless of physical location." },
      { term: "Access Layer", definition: "Where users plug in (LAN/WLAN)." },
      { term: "Distribution Layer", definition: "Building backbone; connects access switches to the core." },
      { term: "Core Layer", definition: "Campus backbone; connects building BNs and the WAN/Internet." },
      { term: "Switched Backbone", definition: "Most common BN; uses Layer 2 or Layer 3 switches." },
      { term: "Routed Backbone", definition: "Older/slower; every device at the BN is a router." },
      { term: "MDF / IDF", definition: "Main / Intermediate Distribution Facility — wiring closets where backbone equipment lives." },
      { term: "802.1Q", definition: "IEEE standard for VLAN tagging on trunk links between switches." },
    ],
    commonMistakes: [
      "Saying VLANs require physical rewiring — they don't; that's the point.",
      "Calling a Layer 2 switch a router because it's 'fast' — it forwards by MAC, not IP.",
      "Swapping Distribution (within a building) and Core (between buildings).",
      "Forgetting that VLANs typically require a Layer 3 switch to route between them.",
    ],
    likelyQuestions: [
      "Name two benefits of VLANs.",
      "Where in the hierarchy does the campus backbone sit?",
      "Why are Layer 3 switches used instead of traditional routers for VLAN routing?",
      "What is the role of the MDF?",
    ],
    whyItMatters:
      "BN questions tend to be conceptual and short. Master the three layers and VLAN purpose and you pick up easy points.",
  },
  {
    id: "ch9",
    title: "Chapter 9 — Wide Area Networks (WAN)",
    summary:
      "WANs connect campuses across long distances. Know the three dedicated-circuit architectures (Ring, Star, Mesh) and be able to give at least two advantages and one disadvantage of each.",
    examFocus: [
      "Common WAN services (leased lines/T-carrier, MPLS, VPN over Internet, metro Ethernet)",
      "Ring architecture — advantages, disadvantages",
      "Star architecture — advantages, disadvantages",
      "Mesh (partial/full) — advantages, disadvantages",
      "Why detail matters: need two advantages + one disadvantage for full credit",
    ],
    keyTerms: [
      { term: "Dedicated Circuit", definition: "Leased point-to-point line between sites (e.g., T1, T3)." },
      { term: "Ring WAN", definition: "Every site connects to two neighbors forming a ring; robust to one circuit loss; latency can be high." },
      { term: "Star WAN", definition: "All remote sites connect to a central hub; simple to manage; central site is a single point of failure." },
      { term: "Full Mesh WAN", definition: "Every site connects to every other site; maximum redundancy; very expensive." },
      { term: "Partial Mesh", definition: "Only some sites are interconnected; balances cost and redundancy." },
      { term: "T-Carrier", definition: "Dedicated circuit service common for 64 Kbps – 45 Mbps rates." },
      { term: "MPLS", definition: "Carrier service using labels to route traffic across the provider network with QoS." },
    ],
    commonMistakes: [
      "Giving only one advantage when 'two advantages and one disadvantage' is asked.",
      "Confusing Star WAN with Ring WAN (Star = central hub; Ring = neighbors).",
      "Calling Mesh cheap because it is robust — it is the most expensive.",
      "Forgetting that Ring still has a single point of failure if TWO circuits fail.",
    ],
    likelyQuestions: [
      "List two advantages and one disadvantage of a Star WAN.",
      "Why is a full mesh usually not implemented for large WANs?",
      "Which architecture survives a single circuit failure but has the highest latency?",
      "Compare Star vs Mesh for a 6-site company with a strong HQ.",
    ],
    whyItMatters:
      "Exam 1 specifically penalized missing the second advantage or the disadvantage. If the prompt says 'advantages and disadvantages' — give MULTIPLE of each.",
  },
  {
    id: "ch11",
    title: "Chapter 11 — Network Security",
    summary:
      "Security asks three questions: can the wrong people see it (confidentiality)? has it been changed (integrity)? can the right people use it (availability)? Then you defend with risk assessment, firewalls, and encryption.",
    examFocus: [
      "CIA triad: Confidentiality, Integrity, Availability",
      "Five-step risk assessment",
      "Intrusion prevention: preventative, detective, corrective controls",
      "Packet-level firewall (L3/4, ACL) vs Application-level firewall (L5 stateful inspection)",
      "Symmetric vs Asymmetric encryption",
    ],
    keyTerms: [
      { term: "Confidentiality", definition: "Data is not disclosed to unauthorized parties." },
      { term: "Integrity", definition: "Data is not altered or destroyed in transit or storage." },
      { term: "Availability", definition: "Authorized users can reach data/systems when needed." },
      { term: "Risk Assessment", definition: "Five steps: 1) develop measurement criteria, 2) inventory IT assets, 3) identify threats, 4) document existing controls, 5) identify improvements." },
      { term: "Preventative Control", definition: "Stops an event before it happens (e.g., firewall, training)." },
      { term: "Detective Control", definition: "Finds an event in progress or after the fact (e.g., IDS, audit log)." },
      { term: "Corrective Control", definition: "Restores state after an event (e.g., backups, incident response)." },
      { term: "Packet-Level Firewall", definition: "Filters by source/destination IP/port using ACLs; operates L3/L4; stateless or basic stateful." },
      { term: "Application-Level Firewall", definition: "Inspects at Layer 5+ (stateful inspection, protocol awareness, anomaly detection)." },
      { term: "Symmetric Encryption", definition: "Same key encrypts and decrypts; fast; key distribution is the hard problem (e.g., AES)." },
      { term: "Asymmetric Encryption", definition: "Public/private key pair; slow; solves key distribution (e.g., RSA, ECC)." },
    ],
    commonMistakes: [
      "Mixing up the risk assessment step order — criteria come FIRST.",
      "Saying packet firewalls do stateful inspection at layer 5 — that's application-level.",
      "Calling asymmetric encryption 'faster' — it is slower per byte than symmetric.",
      "Forgetting that availability is part of CIA.",
      "Confusing detective (finds it) and corrective (fixes it).",
    ],
    likelyQuestions: [
      "Name the five steps of a risk assessment in order.",
      "Compare packet-level and application-level firewalls.",
      "Why do real systems combine symmetric and asymmetric encryption?",
      "Give an example of each: preventative, detective, corrective control.",
    ],
    whyItMatters:
      "Security questions are frequently short-answer. If you memorize CIA, the five risk steps, and the firewall/encryption distinctions, you pick up roughly a letter grade.",
  },
];

export const chapterById = (id: string) => chapters.find((c) => c.id === id);
