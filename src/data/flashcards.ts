import type { Flashcard } from "./types";

export const flashcards: Flashcard[] = [
  // Chapter 6
  { id: "fc-ch6-1", chapter: "ch6", front: "Three phases of building-block design", back: "Needs Analysis → Technology Design → Cost Assessment (iterative).", tags: ["design"] },
  { id: "fc-ch6-2", chapter: "ch6", front: "Formula for usable hosts per subnet", back: "2^(host bits) - 2. Subtract network address + broadcast address.", tags: ["subnetting"] },
  { id: "fc-ch6-3", chapter: "ch6", front: "Formula for number of subnets", back: "2^(bits borrowed from the host portion).", tags: ["subnetting"] },
  { id: "fc-ch6-4", chapter: "ch6", front: "Access Layer", back: "Hierarchical layer closest to the user; typically a LAN or WLAN.", tags: ["architecture"] },
  { id: "fc-ch6-5", chapter: "ch6", front: "Distribution Layer", back: "Building backbone — connects Access Layer LANs to the Core within a building.", tags: ["architecture"] },
  { id: "fc-ch6-6", chapter: "ch6", front: "Core Layer", back: "Campus backbone — connects building BNs and provides WAN/Internet access.", tags: ["architecture"] },
  { id: "fc-ch6-7", chapter: "ch6", front: "Deliverable of Needs Analysis", back: "Logical network design (what must be supported, not yet how).", tags: ["design"] },
  { id: "fc-ch6-8", chapter: "ch6", front: "Deliverable of Technology Design", back: "Physical network design — specific clients, servers, circuits, devices.", tags: ["design"] },
  { id: "fc-ch6-9", chapter: "ch6", front: "Deliverable of Cost Assessment", back: "RFP and evaluated vendor proposals with total cost estimates.", tags: ["design"] },
  { id: "fc-ch6-10", chapter: "ch6", front: "/26 in dotted decimal", back: "255.255.255.192.", tags: ["subnetting"] },

  // Chapter 7
  { id: "fc-ch7-1", chapter: "ch7", front: "Hub vs Switch in one sentence", back: "Hub broadcasts every frame to every port (logical bus); switch forwards frames only to the destination port using MAC addresses (logical star).", tags: ["lan", "devices"] },
  { id: "fc-ch7-2", chapter: "ch7", front: "CSMA/CD vs CSMA/CA", back: "CD (wired): detect collisions after they occur. CA (wireless): avoid collisions before they occur.", tags: ["lan"] },
  { id: "fc-ch7-3", chapter: "ch7", front: "Logical vs Physical topology", back: "Logical = how data flows conceptually. Physical = how the cabling is actually laid out.", tags: ["lan"] },
  { id: "fc-ch7-4", chapter: "ch7", front: "Modern switched Ethernet topology", back: "Physical star, logical star. (Hubs were physical star, logical bus.)", tags: ["lan"] },
  { id: "fc-ch7-5", chapter: "ch7", front: "2.4 GHz vs 5 GHz Wi-Fi (one tradeoff each)", back: "2.4 GHz: longer range, more interference, fewer non-overlapping channels. 5 GHz: shorter range, less interference, more bandwidth.", tags: ["wireless"] },
  { id: "fc-ch7-6", chapter: "ch7", front: "MAC address", back: "48-bit physical hardware address on every NIC; flat address used at Layer 2.", tags: ["lan"] },
  { id: "fc-ch7-7", chapter: "ch7", front: "Access Point role", back: "Bridges wireless 802.11 clients to the wired Ethernet LAN — it's not a router.", tags: ["wireless"] },
  { id: "fc-ch7-8", chapter: "ch7", front: "Why a switch reduces collisions", back: "Each switched port is its own collision domain; only one device transmits per domain so CSMA/CD rarely triggers.", tags: ["lan"] },
  { id: "fc-ch7-9", chapter: "ch7", front: "Three ways to improve LAN performance", back: "Upgrade hub → switch, segment into smaller broadcast domains/VLANs, increase link bandwidth (e.g., 1G → 10G), manage heavy users.", tags: ["lan"] },

  // Chapter 8
  { id: "fc-ch8-1", chapter: "ch8", front: "Layer 2 Switch", back: "Transparent device that forwards frames by MAC address without modifying the message.", tags: ["bn"] },
  { id: "fc-ch8-2", chapter: "ch8", front: "Layer 3 Switch", back: "Combines switch and router — high-speed routing between VLANs at wire speed.", tags: ["bn"] },
  { id: "fc-ch8-3", chapter: "ch8", front: "VLAN purpose", back: "Logical segmentation of a LAN without physical rewiring. Users in different locations share one logical network.", tags: ["bn"] },
  { id: "fc-ch8-4", chapter: "ch8", front: "VLAN tagging standard", back: "IEEE 802.1Q.", tags: ["bn"] },
  { id: "fc-ch8-5", chapter: "ch8", front: "Three BN layers", back: "Access (user entry), Distribution (building BN), Core (campus BN).", tags: ["bn"] },
  { id: "fc-ch8-6", chapter: "ch8", front: "Most common BN architecture", back: "Switched backbone (Layer 2 or Layer 3 switches).", tags: ["bn"] },
  { id: "fc-ch8-7", chapter: "ch8", front: "MDF", back: "Main Distribution Facility — central wiring closet where the backbone equipment lives.", tags: ["bn"] },

  // Chapter 9
  { id: "fc-ch9-1", chapter: "ch9", front: "Ring WAN advantages", back: "Survives any single circuit failure; symmetric design; relatively simple.", tags: ["wan"] },
  { id: "fc-ch9-2", chapter: "ch9", front: "Ring WAN disadvantage", back: "Higher latency — traffic may traverse many hops; two simultaneous failures split the ring.", tags: ["wan"] },
  { id: "fc-ch9-3", chapter: "ch9", front: "Star WAN advantages", back: "Simple management; low hop count (1-2 hops); clear failure isolation.", tags: ["wan"] },
  { id: "fc-ch9-4", chapter: "ch9", front: "Star WAN disadvantage", back: "Central site is a single point of failure; also a congestion hotspot.", tags: ["wan"] },
  { id: "fc-ch9-5", chapter: "ch9", front: "Mesh WAN advantages", back: "Maximum redundancy; short routes between any two sites; excellent performance under failure.", tags: ["wan"] },
  { id: "fc-ch9-6", chapter: "ch9", front: "Mesh WAN disadvantage", back: "Very expensive — circuit count grows O(n^2) for full mesh.", tags: ["wan"] },
  { id: "fc-ch9-7", chapter: "ch9", front: "T-Carrier", back: "Dedicated leased-line service (T1 = 1.544 Mbps, T3 = 44.7 Mbps).", tags: ["wan"] },
  { id: "fc-ch9-8", chapter: "ch9", front: "MPLS", back: "Carrier service that uses labels for fast routing with QoS guarantees across the provider's network.", tags: ["wan"] },

  // Chapter 11
  { id: "fc-ch11-1", chapter: "ch11", front: "CIA Triad", back: "Confidentiality, Integrity, Availability.", tags: ["security"] },
  { id: "fc-ch11-2", chapter: "ch11", front: "Five risk assessment steps", back: "1) Develop measurement criteria, 2) Inventory IT assets, 3) Identify threats, 4) Document existing controls, 5) Identify improvements.", tags: ["security"] },
  { id: "fc-ch11-3", chapter: "ch11", front: "Packet-level firewall", back: "Filters by source/dest IP and ports using ACLs; operates at L3/L4.", tags: ["security"] },
  { id: "fc-ch11-4", chapter: "ch11", front: "Application-level firewall", back: "Performs stateful inspection at Layer 5+; understands protocols and can flag anomalous behavior.", tags: ["security"] },
  { id: "fc-ch11-5", chapter: "ch11", front: "Symmetric encryption", back: "Same key encrypts and decrypts. Fast. Key distribution is the hard problem. (AES, 3DES).", tags: ["security"] },
  { id: "fc-ch11-6", chapter: "ch11", front: "Asymmetric encryption", back: "Public/private key pair. Slow. Solves key distribution. (RSA, ECC).", tags: ["security"] },
  { id: "fc-ch11-7", chapter: "ch11", front: "Preventative control example", back: "Firewall, MFA, security training — stops the event from happening.", tags: ["security"] },
  { id: "fc-ch11-8", chapter: "ch11", front: "Detective control example", back: "IDS, audit logs, SIEM alerts — finds an event in progress or after.", tags: ["security"] },
  { id: "fc-ch11-9", chapter: "ch11", front: "Corrective control example", back: "Backups, incident response plan, patching — restores state after an event.", tags: ["security"] },
  { id: "fc-ch11-10", chapter: "ch11", front: "Hybrid crypto in practice", back: "Asymmetric exchanges a session key; symmetric does the bulk encryption. Best of both.", tags: ["security"] },

  // Repair cards
  { id: "fc-rep-1", chapter: "mta-vs-mua", front: "MTA", back: "Mail Transfer Agent — server software (Postfix, Sendmail, Exchange). Moves mail server-to-server via SMTP.", tags: ["repair", "email"] },
  { id: "fc-rep-2", chapter: "mta-vs-mua", front: "MUA", back: "Mail User Agent — end-user client (Outlook, Thunderbird, Apple Mail). Fetches mail via IMAP/POP, sends via SMTP.", tags: ["repair", "email"] },
  { id: "fc-rep-3", chapter: "osi-vs-internet", front: "OSI layer count", back: "7 layers: Physical, Data Link, Network, Transport, Session, Presentation, Application.", tags: ["repair", "models"] },
  { id: "fc-rep-4", chapter: "osi-vs-internet", front: "Internet model layer count", back: "5 layers (Physical, Data Link, Network, Transport, Application). Session + Presentation + Application of OSI collapse into Application.", tags: ["repair", "models"] },
  { id: "fc-rep-5", chapter: "tcp-vs-udp", front: "TCP in one line", back: "Connection-oriented, reliable, ordered, flow/congestion-controlled — L4.", tags: ["repair", "transport"] },
  { id: "fc-rep-6", chapter: "tcp-vs-udp", front: "UDP in one line", back: "Connectionless, unreliable, lightweight — L4.", tags: ["repair", "transport"] },
  { id: "fc-rep-7", chapter: "binary-to-decimal", front: "Octet bit values (left→right)", back: "128, 64, 32, 16, 8, 4, 2, 1.", tags: ["repair", "binary"] },
  { id: "fc-rep-8", chapter: "decimal-to-binary", front: "Convert 192 to binary", back: "11000000.", tags: ["repair", "binary"] },
  { id: "fc-rep-9", chapter: "subnetting-basics", front: "/27 usable hosts", back: "2^5 - 2 = 30.", tags: ["repair", "subnetting"] },
  { id: "fc-rep-10", chapter: "device-id", front: "Hub vs Switch (device-id quick)", back: "Hub: L1, broadcasts. Switch: L2, forwards by MAC to one port.", tags: ["repair", "devices"] },
];
