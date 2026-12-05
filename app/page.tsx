'use client';

import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { Activity, ArrowRight, Bell, Bot, Check, CheckCircle2, ChevronDown, CircleHelp, Clock3, Copy, FileText, GitBranch, Globe2, LayoutDashboard, Mail, Menu, MoreHorizontal, Pause, Play, Plus, Search, Settings, ShieldCheck, Sparkles, Users, Workflow, X, Zap } from 'lucide-react';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import '@xyflow/react/dist/style.css';
import { workflows as seedWorkflows, integrations as seedIntegrations, executions as seedExecutions, templates } from '@/lib/demo-data';
import { createStarterGraph, createTemplateGraph, type WorkflowGraph } from '@/lib/workflow-types';
import WorkflowBuilder from '@/components/workflow/WorkflowBuilder';

type Page='Overview'|'Workflows'|'Builder'|'Templates'|'Integrations'|'Executions'|'Team'|'Settings';
type WorkflowItem={id:string;name:string;description:string;status:'Active'|'Draft'|'Paused';trigger:string;runs:number;success:number;updated:string;category:string};
type IntegrationItem=(typeof seedIntegrations)[number];
type RunItem={id:string;workflow:string;status:'Success'|'Failed'|'Needs review';duration:string;time:string;steps:string;owner:string;detail?:string};
type TeamMember={name:string;email:string;role:string;status:string;lastActive:string};
const navItems:{label:Page;icon:typeof LayoutDashboard;group:string}[]=[
 {label:'Overview',icon:LayoutDashboard,group:'WORKSPACE'},{label:'Workflows',icon:Workflow,group:'WORKSPACE'},{label:'Templates',icon:FileText,group:'WORKSPACE'},{label:'Integrations',icon:Globe2,group:'WORKSPACE'},{label:'Executions',icon:Activity,group:'MONITOR'},{label:'Team',icon:Users,group:'MANAGE'},{label:'Settings',icon:Settings,group:'MANAGE'}
];
const chartData=[{day:'Mon',runs:320,success:300},{day:'Tue',runs:420,success:402},{day:'Wed',runs:380,success:360},{day:'Thu',runs:510,success:492},{day:'Fri',runs:460,success:445},{day:'Sat',runs:590,success:570},{day:'Sun',runs:680,success:660}];
const initialTeam:TeamMember[]=[
 {name:'Chand Rayee',email:'chand@iapfsai.com',role:'Owner',status:'Active',lastActive:'Now'},
 {name:'Aarav Mehta',email:'aarav@iapfsai.com',role:'Admin',status:'Active',lastActive:'12 min ago'},
 {name:'Sana Khan',email:'sana@iapfsai.com',role:'Editor',status:'Active',lastActive:'1 hour ago'},
 {name:'Jamie Davis',email:'jamie@example.com',role:'Viewer',status:'Active',lastActive:'Yesterday'}
];
const initialRuns=seedExecutions as RunItem[];

function Status({value}:{value:string}){return <span className={'status-pill '+value.toLowerCase().replaceAll(' ','-')}>{value}</span>;}
function Metric({label,value,detail,icon:Icon}:{label:string;value:string;detail:string;icon:typeof Activity}){return <div className="metric-card"><div className="metric-top"><span>{label}</span><span className="metric-icon"><Icon size={17}/></span></div><strong>{value}</strong><small>{detail}</small></div>;}
function SectionHeading({eyebrow,title,description,action}:{eyebrow:string;title:string;description:string;action?:ReactNode}){return <div className="page-heading"><div><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{description}</p></div>{action}</div>;}

export default function Home(){
 const [page,setPage]=useState<Page>('Overview');
 const [workflows,setWorkflows]=useState<WorkflowItem[]>(seedWorkflows as WorkflowItem[]);
 const [integrations,setIntegrations]=useState<IntegrationItem[]>(seedIntegrations);
 const [team,setTeam]=useState<TeamMember[]>(initialTeam);
 const [extraRuns,setExtraRuns]=useState<RunItem[]>([]);
 const [activeWorkflow,setActiveWorkflow]=useState<WorkflowItem|null>(null);
 const [query,setQuery]=useState('');
 const [workflowFilter,setWorkflowFilter]=useState('All');
 const [runFilter,setRunFilter]=useState('All');
 const [integrationFilter,setIntegrationFilter]=useState('All');
 const [dark,setDark]=useState(false);
 const [workspace,setWorkspace]=useState('Acme Studio');
 const [workspaceMenu,setWorkspaceMenu]=useState(false);
 const [mobileMenu,setMobileMenu]=useState(false);
 const [modal,setModal]=useState<'create'|'invite'|'integration'|null>(null);
 const [selectedIntegration,setSelectedIntegration]=useState<IntegrationItem|null>(null);
 const [newName,setNewName]=useState('');
 const [inviteEmail,setInviteEmail]=useState('');
 const [inviteRole,setInviteRole]=useState('Editor');
 const [toast,setToast]=useState('');
 const [hydrated,setHydrated]=useState(false);

 useEffect(()=>{
   try{
     const savedWorkflows=localStorage.getItem('iapfsai-workflows');if(savedWorkflows)setWorkflows(JSON.parse(savedWorkflows));
     const savedIntegrations=localStorage.getItem('iapfsai-integrations');if(savedIntegrations)setIntegrations(JSON.parse(savedIntegrations));
     const savedTeam=localStorage.getItem('iapfsai-team');if(savedTeam)setTeam(JSON.parse(savedTeam));
     const savedRuns=localStorage.getItem('iapfsai-runs');if(savedRuns)setExtraRuns(JSON.parse(savedRuns));
     const savedTheme=localStorage.getItem('iapfsai-theme');if(savedTheme)setDark(savedTheme==='dark');
     const savedWorkspace=localStorage.getItem('iapfsai-workspace');if(savedWorkspace)setWorkspace(savedWorkspace);
   }catch{/* Invalid local demo data is ignored. */}
   setHydrated(true);
 },[]);
 useEffect(()=>{if(!hydrated)return;try{localStorage.setItem('iapfsai-workflows',JSON.stringify(workflows));localStorage.setItem('iapfsai-integrations',JSON.stringify(integrations));localStorage.setItem('iapfsai-team',JSON.stringify(team));localStorage.setItem('iapfsai-runs',JSON.stringify(extraRuns));localStorage.setItem('iapfsai-theme',dark?'dark':'light');localStorage.setItem('iapfsai-workspace',workspace);}catch{/* Local persistence is best-effort. */}},[workflows,integrations,team,extraRuns,dark,workspace,hydrated]);
 useEffect(()=>{if(!toast)return;const timer=window.setTimeout(()=>setToast(''),2800);return()=>window.clearTimeout(timer);},[toast]);
 const notify=(message:string)=>setToast(message);

 const totalRuns=useMemo(()=>workflows.reduce((sum,item)=>sum+item.runs,0)+extraRuns.length,[workflows,extraRuns]);
 const activeCount=workflows.filter(item=>item.status==='Active').length;
 const connectedCount=integrations.filter(item=>item.connected).length;
 const filteredWorkflows=workflows.filter(item=>(item.name.toLowerCase().includes(query.toLowerCase())||item.description.toLowerCase().includes(query.toLowerCase()))&&(workflowFilter==='All'||item.status===workflowFilter));
 const allRuns=[...extraRuns,...initialRuns];
 const filteredRuns=allRuns.filter(item=>(runFilter==='All'||item.status===runFilter)&&(item.workflow.toLowerCase().includes(query.toLowerCase())||item.id.toLowerCase().includes(query.toLowerCase())));
 const filteredIntegrations=integrations.filter(item=>(item.name.toLowerCase().includes(query.toLowerCase())||item.description.toLowerCase().includes(query.toLowerCase()))&&(integrationFilter==='All'||item.category===integrationFilter));

 const openWorkflow=(item:WorkflowItem)=>{setActiveWorkflow(item);setPage('Builder');setMobileMenu(false);};
 const createWorkflow=(templateName?:string)=>{
   const name=(templateName||newName).trim();if(!name)return;
   const id='WF-'+String(Date.now()).slice(-6);
   const item:WorkflowItem={id,name,description:templateName?'Created from the '+templateName+' template.':'A new business automation. Configure the trigger and actions to get started.',status:'Draft',trigger:'Not configured',runs:0,success:0,updated:'Just now',category:templateName?'Template':'General'};
   const graph:WorkflowGraph=templateName?createTemplateGraph(templateName):createStarterGraph();
   try{localStorage.setItem('iapfsai-graph-'+id,JSON.stringify(graph));}catch{/* Best-effort demo storage. */}
   setWorkflows(current=>[item,...current]);setActiveWorkflow(item);setNewName('');setModal(null);setPage('Builder');notify(templateName?'Template loaded into a new workflow':'Workflow created');
 };
 const updateWorkflow=(id:string,patch:Partial<WorkflowItem>)=>{
   setWorkflows(current=>current.map(item=>item.id===id?{...item,...patch}:item));
   setActiveWorkflow(current=>current?.id===id?{...current,...patch}:current);
 };
 const duplicateWorkflow=(item:WorkflowItem)=>{
   const id='WF-'+String(Date.now()).slice(-6);const copy={...item,id,name:item.name+' copy',status:'Draft' as const,runs:0,success:0,updated:'Just now'};
   try{const raw=localStorage.getItem('iapfsai-graph-'+item.id);localStorage.setItem('iapfsai-graph-'+id,raw||JSON.stringify(createStarterGraph()));}catch{/* Best-effort demo storage. */}
   setWorkflows(current=>[copy,...current]);notify('Workflow duplicated');
 };
 const handleRunComplete=(run:RunItem)=>setExtraRuns(current=>[run,...current]);
 const openIntegration=(item:IntegrationItem)=>{setSelectedIntegration(item);setModal('integration');};
 const toggleIntegration=()=>{
   if(!selectedIntegration)return;
   setIntegrations(current=>current.map(item=>item.name===selectedIntegration.name?{...item,connected:!item.connected}:item));
   notify(selectedIntegration.connected?'Demo connection disconnected':'Demo connection enabled');
   setModal(null);
 };
 const inviteMember=()=>{
   if(!inviteEmail.trim()||!inviteEmail.includes('@')){notify('Enter a valid email address');return;}
   setTeam(current=>[{name:inviteEmail.split('@')[0],email:inviteEmail,role:inviteRole,status:'Invited',lastActive:'Invitation pending'},...current]);
   setInviteEmail('');setInviteRole('Editor');setModal(null);notify('Demo team invitation added');
 };

 return <div className={'app-shell '+(dark?'dark':'')}>
   <aside className={'sidebar '+(mobileMenu?'mobile-open':'')}>
     <div className="brand"><div className="brand-mark"><span/><span/><span/><span/></div><div><b>IAPFSAI</b><small>AUTOMATION STUDIO</small></div><button className="icon-button sidebar-close" onClick={()=>setMobileMenu(false)}><X size={17}/></button></div>
     <div className="workspace-wrap"><button className="workspace-switch" onClick={()=>setWorkspaceMenu(value=>!value)}><span className="workspace-avatar">{workspace.slice(0,1)}</span><span><b>{workspace}</b><small>Business workspace</small></span><ChevronDown size={15}/></button>
       {workspaceMenu&&<div className="workspace-menu">{['Acme Studio','Northstar Labs','Demo Workspace'].map(name=><button key={name} onClick={()=>{setWorkspace(name);setWorkspaceMenu(false);notify('Switched demo workspace')}}>{name}{workspace===name&&<Check size={14}/>}</button>)}</div>}
     </div>
     <nav className="nav-scroll">{['WORKSPACE','MONITOR','MANAGE'].map(group=><div className="nav-group" key={group}><span className="nav-label">{group}</span>{navItems.filter(item=>item.group===group).map(item=>{const Icon=item.icon;return <button key={item.label} className={'nav-item '+(page===item.label?'active':'')} onClick={()=>{setPage(item.label);setMobileMenu(false);setQuery('');}}><Icon size={17}/><span>{item.label}</span>{item.label==='Executions'&&extraRuns.length>0&&<em>{extraRuns.length}</em>}</button>;})}</div>)}
       <div className="sidebar-promo"><span><Sparkles size={16}/></span><b>Make work flow.</b><p>Turn repetitive work into reliable, intelligent workflows.</p><button onClick={()=>setPage('Templates')}>Explore templates <ArrowRight size={13}/></button></div>
     </nav>
     <div className="sidebar-bottom"><div className="demo-plan"><span className="plan-dot"/> <span>Frontend demo</span><b>Local data</b></div><div className="user-row"><div className="user-avatar">CR</div><div><b>Chand Rayee</b><small>Workspace owner · Demo</small></div><button className="icon-button" onClick={()=>setPage('Settings')} aria-label="Settings"><Settings size={16}/></button></div></div>
   </aside>
   {mobileMenu&&<button className="mobile-scrim" onClick={()=>setMobileMenu(false)} aria-label="Close navigation"/>}
   <main className="main-area">
     <header className="topbar"><div className="top-left"><button className="icon-button mobile-menu" onClick={()=>setMobileMenu(true)} aria-label="Open navigation"><Menu size={19}/></button><div className="breadcrumbs">Workspace <span>/</span> <b>{page==='Builder'?'Workflow builder':page}</b></div></div><div className="top-actions"><div className="global-search"><Search size={15}/><input value={query} onChange={event=>setQuery(event.target.value)} placeholder="Search this view…"/></div><button className="icon-button" onClick={()=>notify('Help centre is part of the demo')} aria-label="Help"><CircleHelp size={18}/></button><button className="icon-button" onClick={()=>notify('You are all caught up')} aria-label="Notifications"><Bell size={18}/></button><div className="top-avatar">CR</div></div></header>
     <div className="page-content">
       {page==='Overview'&&<div className="page-stack">
         <SectionHeading eyebrow="WORKSPACE OVERVIEW · DEMO DATA" title="Good afternoon, Chand" description="A clear view of your sample automations, activity and connected apps." action={<div className="heading-actions"><button className="btn secondary" onClick={()=>setPage('Templates')}><Sparkles size={15}/> Browse templates</button><button className="btn primary" onClick={()=>{setNewName('');setModal('create');}}><Plus size={16}/> Create workflow</button></div>}/>
         <div className="metric-grid"><Metric label="Workflows" value={String(workflows.length)} detail={activeCount+' active · '+(workflows.length-activeCount)+' draft or paused'} icon={Workflow}/><Metric label="Sample executions" value={totalRuns.toLocaleString('en-IN')} detail="Historical demo records + test runs" icon={Activity}/><Metric label="Connected apps" value={connectedCount+' / '+integrations.length} detail="Local demo connection state" icon={Globe2}/><Metric label="Success rate" value="98.2%" detail="Illustrative sample metric" icon={CheckCircle2}/></div>
         <div className="overview-grid"><section className="panel chart-panel"><div className="panel-heading"><div><h2>Execution activity</h2><p>Illustrative sample activity · last 7 days</p></div><span className="chart-tag">DEMO DATA</span></div><div className="chart-legend"><span><i className="legend-purple"/> Total runs</span><span><i className="legend-mint"/> Successful runs</span></div><div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><AreaChart data={chartData} margin={{top:12,right:8,left:-20,bottom:0}}><defs><linearGradient id="runsFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#5b8f68" stopOpacity={.22}/><stop offset="95%" stopColor="#5b8f68" stopOpacity={0}/></linearGradient><linearGradient id="successFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#d18a69" stopOpacity={.15}/><stop offset="95%" stopColor="#d18a69" stopOpacity={0}/></linearGradient></defs><CartesianGrid strokeDasharray="3 5" vertical={false} stroke="var(--line)"/><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fontSize:11,fill:'#929bad'}}/><YAxis axisLine={false} tickLine={false} tick={{fontSize:11,fill:'#929bad'}}/><Tooltip contentStyle={{border:'1px solid var(--line)',borderRadius:12,fontSize:12}}/><Area type="monotone" dataKey="runs" stroke="#5b8f68" strokeWidth={2.4} fill="url(#runsFill)"/><Area type="monotone" dataKey="success" stroke="#d18a69" strokeWidth={2} fill="url(#successFill)"/></AreaChart></ResponsiveContainer></div></section>
           <section className="panel health-panel"><div className="panel-heading"><div><h2>Workspace health</h2><p>Demo configuration summary</p></div><ShieldCheck size={20}/></div><div className="health-score"><div className="health-ring"><div><b>{Math.round((connectedCount/Math.max(integrations.length,1))*100)}%</b><small>apps connected</small></div></div></div><div className="health-list"><div><span><i className="health-dot mint"/> Workflow records</span><b>{workflows.length}</b></div><div><span><i className="health-dot mint"/> Connected integrations</span><b>{connectedCount}</b></div><div><span><i className="health-dot purple"/> Pending invitations</span><b>{team.filter(member=>member.status==='Invited').length}</b></div></div><div className="demo-note">This is a frontend-only demo. No live services are connected.</div></section></div>
         <section className="panel table-panel"><div className="panel-heading"><div><h2>Recent workflows</h2><p>Your latest automation projects</p></div><button className="text-action" onClick={()=>setPage('Workflows')}>View all <ArrowRight size={14}/></button></div><div className="table-scroll"><table><thead><tr><th>WORKFLOW</th><th>TRIGGER</th><th>STATUS</th><th>RUNS</th><th>UPDATED</th><th/></tr></thead><tbody>{workflows.slice(0,5).map(item=><tr key={item.id}><td><div className="workflow-cell"><span className="table-workflow-icon"><Workflow size={16}/></span><span><b>{item.name}</b><small>{item.id} · {item.category}</small></span></div></td><td>{item.trigger}</td><td><Status value={item.status}/></td><td>{item.runs.toLocaleString('en-IN')}</td><td>{item.updated}</td><td><button className="icon-button" onClick={()=>openWorkflow(item)} aria-label="Open workflow"><ArrowRight size={15}/></button></td></tr>)}</tbody></table></div></section>
       </div>}

       {page==='Workflows'&&<div className="page-stack">
         <SectionHeading eyebrow="WORKSPACE / AUTOMATIONS" title="Workflows" description="Create, edit and organise your business automations." action={<button className="btn primary" onClick={()=>{setNewName('');setModal('create');}}><Plus size={16}/> New workflow</button>}/>
         <div className="toolbar"><div className="filter-tabs">{['All','Active','Draft','Paused'].map(value=><button key={value} className={workflowFilter===value?'chosen':''} onClick={()=>setWorkflowFilter(value)}>{value}</button>)}</div><span className="result-count">{filteredWorkflows.length} workflows</span></div>
         <section className="panel table-panel"><div className="table-scroll"><table><thead><tr><th>WORKFLOW</th><th>TRIGGER</th><th>STATUS</th><th>RUNS</th><th>SUCCESS</th><th>UPDATED</th><th>ACTIONS</th></tr></thead><tbody>{filteredWorkflows.map(item=><tr key={item.id}><td><div className="workflow-cell"><span className="table-workflow-icon"><Workflow size={16}/></span><span><b>{item.name}</b><small>{item.id} · {item.category}</small></span></div></td><td>{item.trigger}</td><td><Status value={item.status}/></td><td>{item.runs.toLocaleString('en-IN')}</td><td>{item.success?item.success+'%':'—'}</td><td>{item.updated}</td><td><div className="row-actions"><button className="icon-button" onClick={()=>openWorkflow(item)} title="Edit"><GitBranch size={15}/></button><button className="icon-button" onClick={()=>updateWorkflow(item.id,{status:item.status==='Active'?'Paused':'Active'})} title={item.status==='Active'?'Pause':'Activate'}>{item.status==='Active'?<Pause size={15}/>:<Play size={15}/>}</button><button className="icon-button" onClick={()=>duplicateWorkflow(item)} title="Duplicate"><Copy size={15}/></button></div></td></tr>)}</tbody></table></div>{filteredWorkflows.length===0&&<div className="empty-state">No workflows match the selected filter.</div>}</section>
         <div className="inline-tip"><Sparkles size={16}/><span><b>Build faster with templates.</b> Start from a ready-made automation and customise every step.</span><button className="text-action" onClick={()=>setPage('Templates')}>Explore templates <ArrowRight size={14}/></button></div>
       </div>}

       {page==='Builder'&&activeWorkflow&&<WorkflowBuilder key={activeWorkflow.id} workflowId={activeWorkflow.id} workflowName={activeWorkflow.name} workflowStatus={activeWorkflow.status} initialGraph={createTemplateGraph(activeWorkflow.name)} onRename={name=>updateWorkflow(activeWorkflow.id,{name})} onStatusUpdate={status=>updateWorkflow(activeWorkflow.id,{status})} onRunComplete={handleRunComplete} notify={notify} onExit={()=>{setPage('Workflows');setActiveWorkflow(null);}}/>}
       {page==='Builder'&&!activeWorkflow&&<div className="empty-state large"><GitBranch size={28}/><b>No workflow selected</b><p>Choose a workflow or create a new one to open the builder.</p><button className="btn primary" onClick={()=>setPage('Workflows')}>Go to workflows</button></div>}

       {page==='Templates'&&<div className="page-stack">
         <SectionHeading eyebrow="GET STARTED FASTER" title="Workflow templates" description="Start with a practical workflow blueprint, then customise its nodes and connections."/>
         <div className="template-hero"><div><span className="hero-kicker"><Sparkles size={14}/> TEMPLATE LIBRARY</span><h2>Good workflows start<br/>with a great template.</h2><p>Each template creates its own editable workflow graph in your demo workspace.</p><button className="btn white" onClick={()=>document.getElementById('template-grid')?.scrollIntoView({behavior:'smooth'})}>Explore templates <ArrowRight size={15}/></button></div><div className="hero-art"><div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="art-center"><Bot size={32}/></div><span className="art-chip chip-one"><Mail size={16}/></span><span className="art-chip chip-two"><Zap size={16}/></span><span className="art-chip chip-three"><GitBranch size={16}/></span></div></div>
         <div className="section-title-row" id="template-grid"><div><h2>Popular templates</h2><p>Choose a use case to create a workflow.</p></div><span className="chart-tag">{templates.length} STARTER FLOWS</span></div>
         <div className="template-grid">{templates.map((item,index)=><article className="template-card" key={item.name}><div className="template-card-top"><span className={'template-art '+item.color}>{item.icon}</span>{item.popular&&<span className="popular-label">POPULAR</span>}</div><span className="template-category">{item.category}</span><h3>{item.name}</h3><p>{item.description}</p><div className="template-meta"><span><GitBranch size={13}/>{item.steps} steps</span><span>Editable graph</span></div><button className="template-use" onClick={()=>createWorkflow(item.name)}>Use template <ArrowRight size={14}/></button></article>)}</div>
       </div>}

       {page==='Integrations'&&<div className="page-stack">
         <SectionHeading eyebrow="CONNECTED ECOSYSTEM" title="Integrations" description="Manage demo connection states and configure how workflow steps map to external apps."/>
         <div className="integration-summary"><div><span className="integration-summary-icon"><Globe2 size={18}/></span><div><b>{connectedCount} demo connections enabled</b><small>Connection state is stored in this browser only. No OAuth credentials are requested.</small></div></div><div className="summary-progress"><div><span>Catalogue coverage</span><b>{Math.round(connectedCount/integrations.length*100)}%</b></div><div className="progress-track"><i style={{width:(connectedCount/integrations.length*100)+'%'}}/></div></div></div>
         <div className="toolbar"><div className="filter-tabs">{['All','AI','Communication','Productivity','CRM','Finance','Developer tools'].map(value=><button key={value} className={integrationFilter===value?'chosen':''} onClick={()=>setIntegrationFilter(value)}>{value}</button>)}</div><span className="result-count">{filteredIntegrations.length} apps</span></div>
         <div className="integration-grid">{filteredIntegrations.map(item=><article className="integration-card" key={item.name}><div className="integration-card-top"><span className={'integration-logo '+item.tone}>{item.initials}</span>{item.connected?<span className="connected-label"><i/> Demo enabled</span>:<span className="available-label">Not connected</span>}</div><h3>{item.name}</h3><p>{item.description}</p><div className="integration-card-bottom"><span>{item.category}</span><button className={'btn compact '+(item.connected?'secondary':'primary')} onClick={()=>openIntegration(item)}>{item.connected?'Configure':'Connect'}</button></div></article>)}</div>
         <div className="demo-note">Demo connections only · Production OAuth, API credentials and webhook delivery require a backend integration.</div>
       </div>}

       {page==='Executions'&&<div className="page-stack">
         <SectionHeading eyebrow="OBSERVABILITY / RUN HISTORY" title="Executions" description="Inspect sample history and test runs created from the workflow builder." action={<span className="chart-tag">LOCAL DEMO LOGS</span>}/>
         <div className="metric-grid three"><Metric label="Visible runs" value={String(allRuns.length)} detail="Sample history + your test runs" icon={Activity}/><Metric label="Successful" value={String(allRuns.filter(item=>item.status==='Success').length)} detail="Recorded success outcomes" icon={CheckCircle2}/><Metric label="Failed / review" value={String(allRuns.filter(item=>item.status!=='Success').length)} detail="Inspect test output in the builder" icon={ShieldCheck}/></div>
         <div className="toolbar"><div className="filter-tabs">{['All','Success','Failed','Needs review'].map(value=><button key={value} className={runFilter===value?'chosen':''} onClick={()=>setRunFilter(value)}>{value}</button>)}</div><span className="result-count">{filteredRuns.length} records</span></div>
         <section className="panel table-panel"><div className="table-scroll"><table><thead><tr><th>EXECUTION</th><th>WORKFLOW</th><th>STATUS</th><th>STEPS</th><th>DURATION</th><th>STARTED</th><th>TRIGGERED BY</th></tr></thead><tbody>{filteredRuns.map(item=><tr key={item.id}><td><b className="mono">{item.id}</b></td><td><b>{item.workflow}</b><small className="table-sub">{item.detail||'Sample execution record'}</small></td><td><Status value={item.status}/></td><td>{item.steps}</td><td>{item.duration}</td><td>{item.time}</td><td>{item.owner}</td></tr>)}</tbody></table></div>{filteredRuns.length===0&&<div className="empty-state">No execution records found.</div>}</section>
       </div>}

       {page==='Team'&&<div className="page-stack">
         <SectionHeading eyebrow="WORKSPACE / PEOPLE" title="Team members" description="Review demo members and invitation states. Role permissions are illustrative only." action={<button className="btn primary" onClick={()=>{setInviteEmail('');setModal('invite');}}><Plus size={16}/> Invite member</button>}/>
         <div className="team-summary"><div><b>{team.length} members</b><small>{team.filter(item=>item.role==='Admin'||item.role==='Owner').length} admins / owners · {team.filter(item=>item.role==='Editor').length} editors · {team.filter(item=>item.role==='Viewer').length} viewers</small></div><div className="avatar-stack">{team.slice(0,4).map(item=><span key={item.email}>{item.name.slice(0,1).toUpperCase()}</span>)}</div></div>
         <section className="panel table-panel"><div className="table-scroll"><table><thead><tr><th>MEMBER</th><th>ROLE</th><th>STATUS</th><th>LAST ACTIVE</th></tr></thead><tbody>{team.map(item=><tr key={item.email}><td><div className="workflow-cell"><span className="user-avatar small-avatar">{item.name.slice(0,2).toUpperCase()}</span><span><b>{item.name}</b><small>{item.email}</small></span></div></td><td>{item.role}</td><td><Status value={item.status}/></td><td>{item.lastActive}</td></tr>)}</tbody></table></div></section>
         <div className="demo-note">This page demonstrates the team management UI. Real invitations, authentication and role enforcement are not connected.</div>
       </div>}

       {page==='Settings'&&<div className="page-stack">
         <SectionHeading eyebrow="PREFERENCES / CONFIGURATION" title="Workspace settings" description="Manage local demo preferences and workspace presentation."/>
         <section className="panel settings-panel"><div className="settings-row"><div><b>Workspace name</b><small>Displayed in the navigation switcher.</small></div><input value={workspace} onChange={event=>setWorkspace(event.target.value)} aria-label="Workspace name"/></div><div className="settings-row"><div><b>Appearance</b><small>Switch between light and dark workspace themes.</small></div><button className="btn secondary" onClick={()=>setDark(value=>!value)}>{dark?'Use light theme':'Use dark theme'}</button></div><div className="settings-row"><div><b>Local demo data</b><small>Workflows, graph edits, integrations and invitations are stored in this browser.</small></div><button className="btn danger-outline" onClick={()=>{['iapfsai-workflows','iapfsai-integrations','iapfsai-team','iapfsai-runs'].forEach(key=>localStorage.removeItem(key));window.location.reload();}}>Reset demo data</button></div><div className="settings-row"><div><b>Backend connectivity</b><small>Authentication, database, live AI and OAuth are not configured.</small></div><Status value="Frontend demo"/></div></section>
       </div>}
     </div>
   </main>

   {modal&&<div className="modal-backdrop" onMouseDown={event=>{if(event.target===event.currentTarget)setModal(null);}}><section className="modal-card">
     <div className="modal-head"><div><span className="eyebrow">IAPFSAI AUTOMATION STUDIO</span><h2>{modal==='create'?'Create a workflow':modal==='invite'?'Invite a team member':'Integration setup'}</h2></div><button className="icon-button" onClick={()=>setModal(null)} aria-label="Close"><X size={18}/></button></div>
     {modal==='create'&&<><label className="modal-label">WORKFLOW NAME<input autoFocus value={newName} onChange={event=>setNewName(event.target.value)} onKeyDown={event=>{if(event.key==='Enter')createWorkflow();}} placeholder="e.g. Customer onboarding"/></label><p className="modal-hint">A starter graph will be created. You can configure triggers, AI steps, conditions and actions in the builder.</p><div className="modal-actions"><button className="btn secondary" onClick={()=>setModal(null)}>Cancel</button><button className="btn primary" onClick={()=>createWorkflow()} disabled={!newName.trim()}><Plus size={15}/> Create workflow</button></div></>}
     {modal==='invite'&&<><label className="modal-label">EMAIL ADDRESS<input autoFocus type="email" value={inviteEmail} onChange={event=>setInviteEmail(event.target.value)} placeholder="teammate@company.com"/></label><label className="modal-label">ROLE<select value={inviteRole} onChange={event=>setInviteRole(event.target.value)}><option>Admin</option><option>Editor</option><option>Viewer</option></select></label><p className="modal-hint">This adds a pending invitation to the local demo team list. No email will be sent.</p><div className="modal-actions"><button className="btn secondary" onClick={()=>setModal(null)}>Cancel</button><button className="btn primary" onClick={inviteMember}>Add invitation</button></div></>}
     {modal==='integration'&&selectedIntegration&&<><div className="integration-modal-app"><span className={'integration-logo '+selectedIntegration.tone}>{selectedIntegration.initials}</span><div><b>{selectedIntegration.name}</b><small>{selectedIntegration.category}</small></div></div><p className="modal-hint">{selectedIntegration.description}</p><div className="demo-note">Demo mode: this action only changes the local connection indicator. OAuth, tokens and external API requests are not used.</div><div className="modal-actions"><button className="btn secondary" onClick={()=>setModal(null)}>Cancel</button><button className="btn primary" onClick={toggleIntegration}>{selectedIntegration.connected?'Disconnect demo app':'Enable demo connection'}</button></div></>}
   </section></div>}
   {toast&&<div className="toast"><CheckCircle2 size={16}/>{toast}</div>}
 </div>;
}
