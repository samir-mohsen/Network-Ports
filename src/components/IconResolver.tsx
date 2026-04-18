import { FolderUp, Terminal, MonitorX, Mail, Globe, Layout, Inbox, Mails, Lock, Database, Monitor, HelpCircle } from 'lucide-react';

export const getIconByName = (name: string, className?: string, size = 20) => {
  const props = { className, size };
  switch (name) {
    case 'folder-up': return <FolderUp {...props} />;
    case 'terminal': return <Terminal {...props} />;
    case 'monitor-x': return <MonitorX {...props} />;
    case 'mail': return <Mail {...props} />;
    case 'globe': return <Globe {...props} />;
    case 'layout': return <Layout {...props} />;
    case 'inbox': return <Inbox {...props} />;
    case 'mails': return <Mails {...props} />;
    case 'lock': return <Lock {...props} />;
    case 'database': return <Database {...props} />;
    case 'desktop': return <Monitor {...props} />;
    default: return <HelpCircle {...props} />;
  }
};
