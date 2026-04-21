import type { RepairModule } from "./types";

export const repairModules: RepairModule[] = [
  {
    id: "osi-vs-internet",
    title: "OSI vs Internet Model",
    teaching:
      "The OSI model has 7 layers (Physical, Data Link, Network, Transport, Session, Presentation, Application). The Internet (TCP/IP) model collapses these into 5 (Physical, Data Link, Network, Transport, Application) or 4 depending on the source. Session + Presentation + Application of OSI map to Application in the Internet model. They describe the same networking reality at different resolutions — don't treat them as different worlds.",
    workedExample:
      "You see a question asking what layer HTTP operates at. In OSI it is Layer 7 (Application). In the Internet model it is also 'Application'. TCP is Layer 4 (Transport) in both. IP is Layer 3 (Network) in both. An Ethernet frame is Layer 2. A copper wire is Layer 1.",
    quickChecks: [
      { q: "Which OSI layers collapse into the Internet Application layer?", a: "Application + Presentation + Session." },
      { q: "At what layer does a router primarily operate?", a: "Layer 3 (Network)." },
      { q: "At what layer does a switch primarily operate?", a: "Layer 2 (Data Link)." },
      { q: "Is HTTP at Layer 5 or Layer 7 in OSI?", a: "Layer 7." },
      { q: "What layer does IP operate at in the Internet model?", a: "Network (Layer 3)." },
    ],
    challenge: {
      q: "A packet is traveling from your laptop to a web server. Trace which layer processes it at each hop: NIC, switch, router, server's TCP stack, server's HTTP process.",
      a: "NIC: L1/L2. Switch: L2. Router: L3. Server TCP stack: L4. Server HTTP process: L7 (OSI) / Application (Internet).",
    },
  },
  {
    id: "mta-vs-mua",
    title: "MTA vs MUA",
    teaching:
      "MUA (Mail User Agent) is the CLIENT — what the user opens. Outlook, Thunderbird, Apple Mail, Gmail web UI. MTA (Mail Transfer Agent) is the SERVER — what moves mail between servers. Sendmail, Postfix, Exchange Server. The user never directly touches an MTA; the MUA talks to it on the user's behalf via SMTP (to send) and IMAP/POP (to fetch).",
    workedExample:
      "You click 'Send' in Outlook. Outlook (MUA) hands the message to your organization's mail server (MTA) using SMTP. Your MTA looks up the recipient's MX record, connects to THEIR MTA, and relays the message via SMTP. The recipient's Outlook (MUA) later fetches it from their server using IMAP or POP.",
    quickChecks: [
      { q: "Is Outlook an MTA or MUA?", a: "MUA (client)." },
      { q: "Is Sendmail an MTA or MUA?", a: "MTA (server)." },
      { q: "What protocol does an MUA use to fetch mail?", a: "IMAP or POP." },
      { q: "What protocol moves mail between MTAs?", a: "SMTP." },
      { q: "If the MTA is down, what happens when I click Send?", a: "The MUA cannot hand off the message — it queues or errors, but the message does not leave your machine." },
    ],
    challenge: {
      q: "Explain in 2-3 sentences why MTA and MUA are not interchangeable, and give one example of each.",
      a: "The MUA is the end-user client (e.g., Outlook) that the person interacts with to read and compose mail. The MTA is the server software (e.g., Postfix) that routes mail between mail servers using SMTP. They are different because they sit at different layers of the mail pipeline: the MUA never directly delivers mail — it hands off to an MTA, which does the actual inter-server transfer.",
    },
  },
  {
    id: "device-id",
    title: "Device Identification",
    teaching:
      "Network devices are often confused because they all 'move traffic.' But they operate at different layers and do different jobs. Hub: L1, dumb repeater, broadcasts everything. Switch: L2, learns MACs, forwards to one port. Router: L3, forwards by IP, connects different networks. Access Point: bridges wireless clients to a wired LAN. Gateway: translates between protocols/networks; often a router in practice.",
    workedExample:
      "Question: Which device forwards frames only to the destination port? Walk through the layers: L1 (hub, broadcasts) → no. L2 (switch, uses MAC table) → yes. L3 (router, uses IP) → also correct but 'frame' is the L2 PDU, so switch is the precise answer.",
    quickChecks: [
      { q: "Which device operates at Layer 1?", a: "Hub (and repeaters, media converters)." },
      { q: "Which device uses a MAC address table?", a: "Switch." },
      { q: "Which device connects two different IP networks?", a: "Router." },
      { q: "Which device is typically a wireless-to-wired bridge?", a: "Access point." },
      { q: "Is an access point a router?", a: "No — an AP bridges wireless clients to a wired LAN; a router routes between networks." },
    ],
    challenge: {
      q: "List three LAN components and their primary function in one sentence each.",
      a: "NIC: gives a device a network identity at L1/L2 via its MAC. Switch: forwards frames to the correct port using a MAC table. Access Point: converts between wireless (802.11) and wired Ethernet so wireless clients can reach the LAN.",
    },
  },
  {
    id: "tcp-vs-udp",
    title: "TCP vs UDP",
    teaching:
      "TCP and UDP both sit at Layer 4 (Transport). TCP is connection-oriented, reliable (acks, retransmits), ordered, flow-controlled, congestion-controlled. UDP is connectionless, unreliable, unordered, lightweight. Use TCP when you need it all to arrive in order (web, email, file transfer). Use UDP when speed matters more than perfect delivery (DNS, VoIP, video streaming, games).",
    workedExample:
      "A DNS lookup uses UDP port 53. Why? A DNS query is one tiny request/response. Setting up a TCP handshake would double the time. If the response is lost, the client just retries. A 1 GB file download uses TCP — losing a byte means the whole file is corrupt, so reliability wins.",
    quickChecks: [
      { q: "Which is connection-oriented?", a: "TCP." },
      { q: "Which has lower overhead?", a: "UDP." },
      { q: "What layer are TCP and UDP at?", a: "Layer 4 (Transport)." },
      { q: "Name a protocol that uses UDP.", a: "DNS, DHCP, VoIP (RTP), many games." },
      { q: "Name a protocol that uses TCP.", a: "HTTP/HTTPS, SMTP, FTP, SSH." },
    ],
    challenge: {
      q: "Why does HTTPS streaming video sometimes use TCP (HLS) and sometimes UDP (WebRTC)?",
      a: "HLS is stored video delivered over TCP because reliability matters more than real-time: a few seconds of buffering is fine. WebRTC is live conversational video where a late packet is useless; UDP drops it and moves on, preserving low latency.",
    },
  },
  {
    id: "binary-to-decimal",
    title: "Binary → Decimal Conversion",
    teaching:
      "Each bit in an 8-bit octet represents a power of 2, left to right: 128, 64, 32, 16, 8, 4, 2, 1. Sum the values under every bit that is a 1. That's the decimal value. Memorize that column header.",
    workedExample:
      "Convert 11010110 to decimal. Write the powers: 128 64 32 16 8 4 2 1. Bits: 1 1 0 1 0 1 1 0. Sum the columns where the bit is 1: 128 + 64 + 16 + 4 + 2 = 214.",
    quickChecks: [
      { q: "11111111 in decimal?", a: "255 (128+64+32+16+8+4+2+1)." },
      { q: "10000000 in decimal?", a: "128." },
      { q: "11000000 in decimal?", a: "192." },
      { q: "11110000 in decimal?", a: "240." },
      { q: "10101010 in decimal?", a: "170 (128+32+8+2)." },
    ],
    challenge: {
      q: "Convert the subnet mask 11111111.11111111.11111111.11100000 to dotted decimal.",
      a: "255.255.255.224 (last octet: 128+64+32 = 224).",
    },
  },
  {
    id: "decimal-to-binary",
    title: "Decimal → Binary Conversion",
    teaching:
      "Work through the powers of 2 from 128 down to 1. For each, ask 'does it fit in what's left?' If yes, write 1 and subtract it. If no, write 0. You will always produce exactly 8 bits for a single octet (0-255).",
    workedExample:
      "Convert 214. 214 >= 128? Yes → 1, remainder 86. 86 >= 64? Yes → 1, remainder 22. 22 >= 32? No → 0. 22 >= 16? Yes → 1, remainder 6. 6 >= 8? No → 0. 6 >= 4? Yes → 1, remainder 2. 2 >= 2? Yes → 1, remainder 0. 0 >= 1? No → 0. Result: 11010110.",
    quickChecks: [
      { q: "192 in binary?", a: "11000000." },
      { q: "255 in binary?", a: "11111111." },
      { q: "128 in binary?", a: "10000000." },
      { q: "170 in binary?", a: "10101010." },
      { q: "224 in binary?", a: "11100000." },
    ],
    challenge: {
      q: "Convert 172.16.5.130 to binary (all four octets).",
      a: "10101100.00010000.00000101.10000010.",
    },
  },
  {
    id: "subnetting-basics",
    title: "Subnetting Basics",
    teaching:
      "Subnetting borrows bits from the host portion of an address to create more networks. Two formulas: #subnets = 2^(bits borrowed). Usable hosts per subnet = 2^(host bits) - 2 (minus network + broadcast). CIDR /N means N network bits and 32-N host bits. To find a subnet mask in binary, write N ones then (32-N) zeros. Convert each octet to decimal.",
    workedExample:
      "You need at least 30 usable hosts per subnet. Solve 2^h - 2 >= 30 → h = 5 (2^5 - 2 = 30). So 5 host bits, meaning 32 - 5 = 27 network bits → /27. Subnet mask: 11111111.11111111.11111111.11100000 = 255.255.255.224. Number of /27 subnets inside a /24 = 2^(27-24) = 8.",
    quickChecks: [
      { q: "/24 has how many usable hosts?", a: "2^8 - 2 = 254." },
      { q: "How many bits to borrow for 14 usable hosts per subnet?", a: "4 host bits (2^4 - 2 = 14) — you borrow (original host bits − 4) from the old host portion." },
      { q: "What is the mask for /26?", a: "255.255.255.192." },
      { q: "How many /28 subnets fit in a /24?", a: "2^(28-24) = 16." },
      { q: "/30 usable hosts?", a: "2^2 - 2 = 2 (classic point-to-point)." },
    ],
    challenge: {
      q: "Given 192.168.10.0/24, subnet into networks that each support at least 50 hosts. What mask, how many subnets, and list the first two network addresses.",
      a: "Need h bits where 2^h - 2 >= 50 → h = 6 (2^6 - 2 = 62). Mask = /26 (255.255.255.192). Subnets = 2^(26-24) = 4. First two networks: 192.168.10.0/26 and 192.168.10.64/26.",
    },
  },
  {
    id: "network-vs-transport",
    title: "Network vs Transport Layer",
    teaching:
      "The Network layer (L3, IP) delivers packets between hosts across networks — its job is addressing and routing. The Transport layer (L4, TCP/UDP) delivers data between PROCESSES on those hosts — its job is ports, reliability (TCP only), and multiplexing. L3 answers 'which machine?' L4 answers 'which program on that machine?'",
    workedExample:
      "A browser on 10.0.0.5 opens https://example.com. The packet has a source IP (10.0.0.5) and dest IP (93.184.216.34) — that's L3. Inside, the TCP segment has source port 54321 (the browser) and dest port 443 (HTTPS) — that's L4. IP got the packet to the right computer; TCP+port got it to the right program.",
    quickChecks: [
      { q: "What is the PDU at Layer 3?", a: "Packet." },
      { q: "What is the PDU at Layer 4?", a: "Segment (TCP) or datagram (UDP)." },
      { q: "Which layer uses ports?", a: "Transport (L4)." },
      { q: "Which layer uses IP addresses?", a: "Network (L3)." },
      { q: "Does a router care about port numbers for basic forwarding?", a: "No — it forwards by destination IP (L3). Port-aware routing only happens with NAT/firewall features." },
    ],
    challenge: {
      q: "Explain in one paragraph how Layer 3 and Layer 4 work together to get an HTTP request to the right browser tab.",
      a: "Layer 3 (IP) routes the packet from your machine to the web server's IP across the Internet, hop by hop. Once the packet arrives at the server, Layer 4 (TCP) uses the destination port (443) to hand the payload to the HTTPS listener, and the TCP connection's source/dest port pair lets the server distinguish your request from all the others. Without L3 the packet never arrives; without L4 the server could not multiplex thousands of simultaneous clients.",
    },
  },
];

export const repairById = (id: string) => repairModules.find((r) => r.id === id);
