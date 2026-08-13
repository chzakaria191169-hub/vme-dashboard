export type MailboxGroup = 'PERMANENT_ANCHOR_247' | 'SHIFT_1' | 'SHIFT_2' | 'SHIFT_3';
export type MailboxStatus = 'ACTIVE' | 'PAUSED' | 'ERROR';
export type HealthState = 'HEALTHY' | 'WARNING' | 'ERROR' | 'PAUSED';
export type ProviderType = 'GMAIL' | 'OUTLOOK' | 'ZOHO' | 'CUSTOM_SMTP_IMAP';

export interface Mailbox {
  id: string;
  workspaceId: string;
  domainId?: string;
  email: string;
  displayName?: string;
  provider: ProviderType;
  group: MailboxGroup;
  status: MailboxStatus;
  healthState: HealthState;
  healthScore: number;
  smtpConnected: boolean;
  imapConnected: boolean;
  smtpHost: string;
  smtpPort: number;
  imapHost: string;
  imapPort: number;
  dailyMaxLimit: number;
  currentDaySent: number;
  bouncesCount: number;
  errorsCount: number;
  lastSyncAt?: string;
  lastSentAt?: string;
  lastReceivedAt?: string;
  lastError?: string;
  createdAt: string;
  updatedAt: string;
}

export interface MailboxCredential {
  id: string;
  mailboxId: string;
  smtpHost: string;
  smtpPort: number;
  smtpUser: string;
  smtpSecure: boolean;
  imapHost: string;
  imapPort: number;
  imapUser: string;
  imapSecure: boolean;
}

export type MessageStatus = 'QUEUED' | 'SENT' | 'DELIVERED' | 'BOUNCED' | 'SPAM_DETECTED' | 'SPAM_RESCUED' | 'REPLIED';

export interface Message {
  id: string;
  providerMsgId?: string;
  threadId?: string;
  fromMailboxId: string;
  toMailboxId?: string;
  fromEmail: string;
  toEmail: string;
  subject: string;
  body: string;
  direction: 'SENT' | 'RECEIVED';
  folder: 'INBOX' | 'SPAM' | 'SENT' | 'JUNK';
  status: MessageStatus;
  isSpamRescued: boolean;
  sentAt?: string;
  receivedAt?: string;
  rescuedAt?: string;
  repliedAt?: string;
  createdAt: string;
}

export type EventType = 
  | 'MESSAGE_SENT'
  | 'MESSAGE_SYNCED'
  | 'MESSAGE_DETECTED_IN_SPAM'
  | 'MESSAGE_MOVED_TO_INBOX'
  | 'SMTP_ERROR'
  | 'IMAP_ERROR'
  | 'SHIFT_SWAPPED'
  | 'BOUNCE_DETECTED'
  | 'MAILBOX_CREATED'
  | 'MAILBOX_PAUSED';

export interface EventLog {
  id: string;
  workspaceId: string;
  mailboxId?: string;
  mailboxEmail?: string;
  eventType: EventType;
  level: 'INFO' | 'WARN' | 'ERROR' | 'DEBUG';
  message: string;
  metadata?: Record<string, any>;
  createdAt: string;
}

export interface MailboxMetric {
  id: string;
  mailboxId: string;
  date: string;
  sentCount: number;
  receivedCount: number;
  inboxCount: number;
  spamCount: number;
  rescuedCount: number;
  bounceCount: number;
  errorCount: number;
}

export interface DomainMetric {
  id: string;
  domainId: string;
  domainName: string;
  date: string;
  totalSent: number;
  totalReceived: number;
  totalSpam: number;
  totalRescued: number;
}

export interface WorkspaceMetric {
  id: string;
  workspaceId: string;
  date: string;
  activeMailboxes: number;
  totalMessages: number;
  totalEvents: number;
}

export interface SystemServiceStatus {
  name: string;
  layer: string;
  endpoint: string;
  latencyMs: number;
  status: 'OPERATIONAL' | 'DEGRADED' | 'DOWN';
  lastCheck: string;
}

export interface N8nWorkflowStatus {
  id: string;
  name: string;
  description: string;
  triggerType: string;
  status: 'ACTIVE' | 'INACTIVE';
  lastRunAt: string;
  successRate: number;
  activeJobsCount: number;
  connectedBackendAction: string;
}
