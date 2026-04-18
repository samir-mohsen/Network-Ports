export interface PortData {
  port: number;
  service: string;
  protocol: 'TCP' | 'UDP' | 'TCP/UDP';
  usage: string;
  securityNotes: string;
  iconName: string;
}

export const portsData: PortData[] = [
  {
    port: 21,
    service: 'FTP',
    protocol: 'TCP',
    usage: 'File Transfer Protocol. Used for transferring files between a client and server on a computer network.',
    securityNotes: 'Insecure by default (transmits data and credentials in plaintext). Susceptible to sniffing and brute-force attacks. Anonymous FTP can lead to unauthorized file access. Prefer SFTP or FTPS.',
    iconName: 'folder-up',
  },
  {
    port: 22,
    service: 'SSH',
    protocol: 'TCP',
    usage: 'Secure Shell. Used for secure remote login and command-line execution over an unsecured network.',
    securityNotes: 'Highly secure if configured correctly. Vulnerable to brute-force if password auth is enabled without rate limiting. Always use key-based authentication and disable root login. Watch for outdated SSH versions.',
    iconName: 'terminal',
  },
  {
    port: 23,
    service: 'Telnet',
    protocol: 'TCP',
    usage: 'Teletype Network. Used for interactive, text-based communication with a remote host.',
    securityNotes: 'Completely unencrypted. All traffic, including passwords, is sent in plaintext and can be easily intercepted using packet sniffers. Should be disabled entirely and replaced with SSH.',
    iconName: 'monitor-x',
  },
  {
    port: 25,
    service: 'SMTP',
    protocol: 'TCP',
    usage: 'Simple Mail Transfer Protocol. Used for email routing and delivery between mail servers.',
    securityNotes: 'Vulnerable to email spoofing, spam relaying, and enumeration (e.g., VRFY, EXPN commands). Ensure it is configured not to act as an open relay. Use TLS (often port 587) for secure transmission.',
    iconName: 'mail',
  },
  {
    port: 53,
    service: 'DNS',
    protocol: 'TCP/UDP',
    usage: 'Domain Name System. Translates human-readable domain names into IP addresses.',
    securityNotes: 'Often targeted for DDoS attacks (DNS amplification). Vulnerable to cache poisoning/spoofing. Zone transfers (AXFR) via TCP to unauthorized hosts can leak internal network topology. Implement DNSSEC.',
    iconName: 'globe',
  },
  {
    port: 80,
    service: 'HTTP',
    protocol: 'TCP',
    usage: 'Hypertext Transfer Protocol. Used for transmitting web pages and web data.',
    securityNotes: 'Sends data in plaintext. Extremely vulnerable to MITM (Man-In-The-Middle) attacks, session hijacking, and sniffing. Should always be redirected to HTTPS (443).',
    iconName: 'layout',
  },
  {
    port: 110,
    service: 'POP3',
    protocol: 'TCP',
    usage: 'Post Office Protocol version 3. Used by local email clients to retrieve emails from a remote server.',
    securityNotes: 'Base implementation sends credentials in plaintext. Use secure versions (POP3S on port 995) wrapped in TLS.',
    iconName: 'inbox',
  },
  {
    port: 143,
    service: 'IMAP',
    protocol: 'TCP',
    usage: 'Internet Message Access Protocol. Used by email clients to retrieve and sync emails from a server.',
    securityNotes: 'Similar to POP3, sends credentials and data in plaintext. Secure alternative is IMAPS (port 993) which uses TLS.',
    iconName: 'mails',
  },
  {
    port: 443,
    service: 'HTTPS',
    protocol: 'TCP',
    usage: 'HTTP Secure. The encrypted version of HTTP, utilizing SSL/TLS for secure web browsing.',
    securityNotes: 'Generaly secure, but vulnerable if older SSL/TLS protocols (SSLv2, SSLv3, TLS 1.0) or weak ciphers are supported. Subject to misconfiguration (e.g., expired certificates, lacks HSTS).',
    iconName: 'lock',
  },
  {
    port: 3306,
    service: 'MySQL',
    protocol: 'TCP',
    usage: 'Default port for the MySQL database management system.',
    securityNotes: 'Should never be exposed directly to the internet. Vulnerable to brute-force and credential stuffing. Bind the service to localhost (127.0.0.1) or restrict access via strict firewall rules.',
    iconName: 'database',
  },
  {
    port: 3389,
    service: 'RDP',
    protocol: 'TCP',
    usage: 'Remote Desktop Protocol. Proprietary Microsoft protocol for remote graphical interface control.',
    securityNotes: 'Prime target for ransomware operators and brute-force attacks. "BlueKeep" and other critical vulnerabilities are common. Never expose to the internet; place behind a VPN and require MFA.',
    iconName: 'desktop',
  }
];
