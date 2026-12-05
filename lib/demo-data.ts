export type WorkflowStatus = 'Active' | 'Draft' | 'Paused';
export const workflows = [
 {id:'WF-1042',name:'New lead enrichment',description:'Enrich inbound leads and route qualified prospects to sales.',status:'Active' as WorkflowStatus,trigger:'New form submission',runs:1284,success:98.4,updated:'4 min ago',category:'Sales'},
 {id:'WF-1041',name:'Invoice follow-up assistant',description:'Detect overdue invoices and prepare contextual reminders.',status:'Active' as WorkflowStatus,trigger:'Invoice overdue',runs:846,success:96.8,updated:'22 min ago',category:'Finance'},
 {id:'WF-1039',name:'Support ticket triage',description:'Classify incoming tickets and suggest priority and responses.',status:'Active' as WorkflowStatus,trigger:'New support ticket',runs:2156,success:99.1,updated:'1 hour ago',category:'Support'},
 {id:'WF-1037',name:'Weekly performance digest',description:'Summarise business KPIs and send a Monday morning digest.',status:'Paused' as WorkflowStatus,trigger:'Every Monday',runs:42,success:100,updated:'Yesterday',category:'Operations'},
 {id:'WF-1035',name:'Customer onboarding',description:'Coordinate welcome email, CRM updates and internal handoff.',status:'Draft' as WorkflowStatus,trigger:'New customer',runs:0,success:0,updated:'2 days ago',category:'Customer success'},
 {id:'WF-1032',name:'Purchase order approval',description:'Route purchase requests through policy checks and approvals.',status:'Active' as WorkflowStatus,trigger:'PO submitted',runs:392,success:97.2,updated:'3 days ago',category:'Operations'},
 {id:'WF-1028',name:'Meeting notes to CRM',description:'Extract decisions and action items from meeting notes.',status:'Active' as WorkflowStatus,trigger:'Recording ready',runs:617,success:98.9,updated:'4 days ago',category:'Sales'},
 {id:'WF-1021',name:'Inventory low-stock alert',description:'Watch stock levels and notify the relevant owner.',status:'Paused' as WorkflowStatus,trigger:'Stock threshold',runs:204,success:95.6,updated:'1 week ago',category:'Operations'},
 {id:'WF-1019',name:'Candidate profile summary',description:'Summarise candidate profiles and prepare recruiter briefs.',status:'Draft' as WorkflowStatus,trigger:'New application',runs:0,success:0,updated:'1 week ago',category:'People'},
 {id:'WF-1014',name:'Refund risk review',description:'Flag unusual refund requests for manual review.',status:'Active' as WorkflowStatus,trigger:'Refund requested',runs:173,success:99.4,updated:'2 weeks ago',category:'Finance'},
 {id:'WF-1008',name:'Daily sales snapshot',description:'Compile daily sales totals and post a team update.',status:'Active' as WorkflowStatus,trigger:'Every day at 6 PM',runs:91,success:100,updated:'2 weeks ago',category:'Sales'},
 {id:'WF-1002',name:'Website feedback classifier',description:'Group customer feedback into themes and sentiment.',status:'Draft' as WorkflowStatus,trigger:'New feedback',runs:0,success:0,updated:'3 weeks ago',category:'Support'}
];
export const integrations = [
 {name:'Slack',category:'Communication',description:'Send messages, alerts and approval requests.',connected:true,initials:'S',tone:'violet'},
 {name:'Google Sheets',category:'Productivity',description:'Read, append and update spreadsheet rows.',connected:true,initials:'G',tone:'green'},
 {name:'HubSpot',category:'CRM',description:'Sync contacts, companies, deals and activities.',connected:true,initials:'H',tone:'orange'},
 {name:'Gmail',category:'Communication',description:'Send, label and organise email conversations.',connected:true,initials:'M',tone:'red'},
 {name:'OpenAI',category:'AI',description:'Use language models for extraction and reasoning.',connected:true,initials:'AI',tone:'dark'},
 {name:'Anthropic Claude',category:'AI',description:'Build thoughtful AI steps with Claude models.',connected:false,initials:'C',tone:'amber'},
 {name:'Stripe',category:'Finance',description:'React to payments, invoices and subscriptions.',connected:false,initials:'St',tone:'blue'},
 {name:'Notion',category:'Productivity',description:'Create and update pages and databases.',connected:false,initials:'N',tone:'dark'},
 {name:'Airtable',category:'Productivity',description:'Connect records and automate base workflows.',connected:false,initials:'A',tone:'pink'},
 {name:'Webhook',category:'Developer tools',description:'Receive events from any external application.',connected:true,initials:'↗',tone:'slate'},
 {name:'Linear',category:'Developer tools',description:'Create issues and keep product work in sync.',connected:false,initials:'L',tone:'violet'},
 {name:'Google Drive',category:'Productivity',description:'Find, read and organise business documents.',connected:false,initials:'D',tone:'green'}
];
export const executions = [
 {id:'EX-83921',workflow:'New lead enrichment',status:'Success',duration:'2.4s',time:'Just now',steps:'5 / 5',owner:'Automation'},
 {id:'EX-83920',workflow:'Support ticket triage',status:'Success',duration:'4.8s',time:'3 min ago',steps:'6 / 6',owner:'Automation'},
 {id:'EX-83919',workflow:'Invoice follow-up assistant',status:'Needs review',duration:'8.1s',time:'8 min ago',steps:'4 / 5',owner:'Finance team'},
 {id:'EX-83918',workflow:'Meeting notes to CRM',status:'Success',duration:'3.2s',time:'14 min ago',steps:'4 / 4',owner:'Automation'},
 {id:'EX-83917',workflow:'New lead enrichment',status:'Failed',duration:'1.1s',time:'21 min ago',steps:'2 / 5',owner:'Automation'},
 {id:'EX-83916',workflow:'Purchase order approval',status:'Success',duration:'5.7s',time:'32 min ago',steps:'7 / 7',owner:'Operations'},
 {id:'EX-83915',workflow:'Daily sales snapshot',status:'Success',duration:'2.9s',time:'1 hour ago',steps:'3 / 3',owner:'Automation'},
 {id:'EX-83914',workflow:'Refund risk review',status:'Success',duration:'6.4s',time:'2 hours ago',steps:'5 / 5',owner:'Finance team'},
 {id:'EX-83913',workflow:'Inventory low-stock alert',status:'Success',duration:'1.8s',time:'3 hours ago',steps:'3 / 3',owner:'Automation'},
 {id:'EX-83912',workflow:'Support ticket triage',status:'Success',duration:'4.2s',time:'4 hours ago',steps:'6 / 6',owner:'Automation'}
];
export const templates = [
 {name:'Lead enrichment & routing',category:'Sales',description:'Enrich new leads, score fit and notify the right sales owner.',steps:5,icon:'✳',color:'purple',popular:true},
 {name:'AI support ticket triage',category:'Support',description:'Classify tickets, detect urgency and draft a suggested reply.',steps:6,icon:'◈',color:'blue',popular:true},
 {name:'Invoice reminder assistant',category:'Finance',description:'Find overdue invoices and prepare polite follow-up emails.',steps:5,icon:'▤',color:'orange',popular:false},
 {name:'Weekly business digest',category:'Operations',description:'Collect KPIs, summarise changes and send a weekly report.',steps:4,icon:'▥',color:'green',popular:false},
 {name:'Customer onboarding',category:'Customer success',description:'Coordinate welcome messages, CRM records and handoffs.',steps:7,icon:'◎',color:'pink',popular:true},
 {name:'Meeting notes to CRM',category:'Sales',description:'Extract decisions, action items and update deal records.',steps:4,icon:'⌁',color:'slate',popular:false}
];
