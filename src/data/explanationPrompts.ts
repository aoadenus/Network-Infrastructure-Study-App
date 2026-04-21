import type { ExplanationPrompt } from "./types";

export const explanationPrompts: ExplanationPrompt[] = [
  {
    id: "exp-hub-switch",
    chapter: "ch7",
    question: "Explain the difference between a hub and a switch in 2-4 sentences.",
    weakAnswer:
      "A hub and a switch both connect computers to the network. Hubs are older. Switches are faster and newer.",
    strongAnswer:
      "A hub is a Layer 1 multiport repeater: every frame it receives is broadcast out every other port, meaning the whole hub is a single collision domain (logical bus). A switch operates at Layer 2, learning MAC-to-port mappings and forwarding each frame only to the destination port — so every port is its own collision domain. The practical consequence is that switches almost eliminate collisions and scale far better than hubs under load.",
    rubric: [
      "Names the layer (L1 vs L2).",
      "Describes forwarding behavior (broadcast vs targeted).",
      "Gives a consequence (collision domains, performance, logical topology).",
      "Avoids vague wording like 'newer' or 'faster' with no reason.",
    ],
  },
  {
    id: "exp-star-mesh",
    chapter: "ch9",
    question: "Explain why a star topology may be preferred over a full mesh for a multi-site university WAN.",
    weakAnswer: "Mesh is too complicated and star is simpler.",
    strongAnswer:
      "A full mesh requires a circuit between every pair of sites, which grows O(n^2) and becomes cost-prohibitive as the campus count grows; a star only requires one circuit per remote site, typically terminated at a data-center hub. For a university where most traffic is administrative and already flows through central systems (SIS, email, library), the star matches the actual traffic pattern and is far easier to monitor and secure. The tradeoff is that the central hub becomes a single point of failure, which can be mitigated with dual circuits or redundant hubs.",
    rubric: [
      "Names the cost driver (O(n^2) circuits vs O(n)).",
      "Ties topology to actual traffic pattern.",
      "Names the star's key weakness (SPoF) and a mitigation.",
      "Gives at least two distinct reasons and one disadvantage.",
    ],
  },
  {
    id: "exp-mta-mua",
    chapter: "mta-vs-mua",
    question: "Explain why MTA and MUA are not the same thing and give one example of each.",
    weakAnswer: "MTA and MUA are both used for email. Outlook is both.",
    strongAnswer:
      "An MUA (Mail User Agent) is the end-user CLIENT — software a person opens to read and compose mail, like Outlook or Thunderbird. An MTA (Mail Transfer Agent) is the SERVER that moves mail between mail servers using SMTP — for example Postfix or Sendmail. They are not interchangeable because they sit at different points in the pipeline: the MUA hands a message to its MTA, which relays it across the Internet to the recipient's MTA, which the recipient's MUA later fetches from via IMAP or POP.",
    rubric: [
      "MUA is the client; MTA is the server.",
      "Names at least one example of each.",
      "Describes the handoff (MUA → MTA via SMTP → MTA → MUA via IMAP/POP).",
      "Does not mix examples (e.g., does not call Outlook an MTA).",
    ],
  },
  {
    id: "exp-subnet-choice",
    chapter: "subnetting-basics",
    question: "Explain how you chose the subnet size for a department that needs 45 hosts.",
    weakAnswer: "I used /27 because that's a good size for a department.",
    strongAnswer:
      "I need at least 45 usable hosts per subnet, so I solved 2^h - 2 >= 45 and found h = 6 gives 62 (h = 5 only gives 30). With 6 host bits, the network prefix is 32 - 6 = /26, and the subnet mask is 255.255.255.192. This leaves headroom (62 - 45 = 17 free hosts) for growth without over-allocating a /25 (126 hosts), which would waste address space.",
    rubric: [
      "Uses the formula 2^h - 2.",
      "Shows why the smaller option doesn't fit.",
      "States prefix AND dotted-decimal mask.",
      "Mentions growth headroom / right-sizing.",
    ],
  },
  {
    id: "exp-packet-app-fw",
    chapter: "ch11",
    question: "Explain the difference between a packet-level firewall and an application-level firewall.",
    weakAnswer: "Packet firewalls are basic. App firewalls are better.",
    strongAnswer:
      "A packet-level firewall operates at Layers 3-4 and filters traffic by source/destination IP, port, and protocol using an access control list — it is fast and cheap, but it cannot see inside the application payload, so it cannot distinguish legitimate HTTP from an SQL injection attempt. An application-level firewall operates at Layer 5+ and performs stateful inspection of the application protocol, meaning it understands HTTP verbs, SQL queries, and mail commands and can flag anomalous behavior. Real deployments use both: packet filtering at the edge and application-aware controls in front of specific apps.",
    rubric: [
      "Names the layer for each.",
      "Describes what each can see/decide on.",
      "Gives a concrete example of what only the app firewall catches.",
      "Notes that real systems use both, not one or the other.",
    ],
  },
  {
    id: "exp-vlan",
    chapter: "ch8",
    question: "Explain why an organization would deploy VLANs rather than physically rewiring the LAN.",
    weakAnswer: "VLANs are virtual so they are easier.",
    strongAnswer:
      "VLANs let the organization group users logically regardless of physical port, which means a user moving between floors keeps the same network access profile without an IT work order. They also create smaller broadcast domains on the same hardware, which improves performance, and they enforce segmentation (e.g., guest Wi-Fi vs internal) without running separate cables. The underlying cost is the need for VLAN-aware switches and usually a Layer 3 switch to route between VLANs.",
    rubric: [
      "Mentions logical grouping without physical moves.",
      "Mentions broadcast domain reduction / performance.",
      "Mentions security/segmentation benefit.",
      "Acknowledges the cost (L3 switch, 802.1Q trunking).",
    ],
  },
  {
    id: "exp-risk",
    chapter: "ch11",
    question: "Describe the five steps of a formal risk assessment in order and why the order matters.",
    weakAnswer: "Find threats, do controls, and measure risk.",
    strongAnswer:
      "1) Develop measurement criteria so every later step is scored on the same scale. 2) Inventory IT assets so you know what is being protected. 3) Identify threats against those assets. 4) Document existing controls so you understand current residual risk. 5) Identify improvements that close the biggest gaps first. The order matters because criteria must exist before you can score threats consistently, and you cannot identify missing controls before you know what controls you already have.",
    rubric: [
      "Correct five steps in correct order.",
      "Explains why the order is not arbitrary.",
      "Names at least one dependency between steps.",
    ],
  },
];
