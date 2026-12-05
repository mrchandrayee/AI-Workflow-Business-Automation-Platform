'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { addEdge, useEdgesState, useNodesState, type Connection, type Edge, type Node } from '@xyflow/react';
import { Activity, Bot, Check, CheckCircle2, ChevronDown, GitBranch, Play, Save, Trash2, X, Zap } from 'lucide-react';
import WorkflowCanvas from '@/components/workflow/WorkflowCanvas';
import { createStarterGraph, type NodeKind, type StepData, type WorkflowGraph } from '@/lib/workflow-types';

type RunRecord = { id:string; workflow:string; status:'Success'|'Failed'; duration:string; time:string; steps:string; owner:string; detail:string };
type Props = {
  workflowId:string;
  workflowName:string;
  workflowStatus:string;
  initialGraph:WorkflowGraph;
  onRename:(name:string)=>void;
  onStatusUpdate:(status:'Active'|'Draft'|'Paused')=>void;
  onRunComplete:(run:RunRecord)=>void;
  notify:(message:string)=>void;
  onExit:()=>void;
};

const wait=(ms:number)=>new Promise(resolve=>window.setTimeout(resolve,ms));

export default function WorkflowBuilder({workflowId,workflowName,workflowStatus,initialGraph,onRename,onStatusUpdate,onRunComplete,notify,onExit}:Props) {
  const [nodes,setNodes,onNodesChange]=useNodesState<Node<StepData>>(initialGraph.nodes);
  const [edges,setEdges,onEdgesChange]=useEdgesState<Edge>(initialGraph.edges);
  const [selectedNode,setSelectedNode]=useState<string|null>(initialGraph.nodes[0]?.id||null);
  const [isRunning,setIsRunning]=useState(false);
  const [runResult,setRunResult]=useState<'idle'|'success'|'failed'>('idle');
  const [runLogs,setRunLogs]=useState<string[]>([]);
  const [simulateFailure,setSimulateFailure]=useState(false);
  const [hydrated,setHydrated]=useState(false);
  const selected=nodes.find(node=>node.id===selectedNode);
  const selectedData=selected?.data;

  useEffect(()=>{
    try {
      const saved=localStorage.getItem('iapfsai-graph-'+workflowId);
      if(saved){const graph=JSON.parse(saved) as WorkflowGraph; if(Array.isArray(graph.nodes)&&Array.isArray(graph.edges)){setNodes(graph.nodes);setEdges(graph.edges);setSelectedNode(graph.nodes[0]?.id||null);}}
    } catch { /* Ignore invalid local demo state and use the starter graph. */ }
    setHydrated(true);
  },[workflowId,setNodes,setEdges]);

  useEffect(()=>{
    if(!hydrated)return;
    try{localStorage.setItem('iapfsai-graph-'+workflowId,JSON.stringify({nodes,edges}));}catch{/* Storage may be unavailable in private browsing. */}
  },[nodes,edges,workflowId,hydrated]);

  const onConnect=useCallback((connection:Connection)=>setEdges(current=>addEdge({...connection,animated:true,style:{stroke:'#8878ec',strokeWidth:2}},current)),[setEdges]);
  const addNode=useCallback((kind:NodeKind,position?:{x:number;y:number})=>{
    const id='step-'+Date.now();
    const meta:Record<NodeKind,{title:string;description:string;app:string}>={trigger:{title:'New trigger',description:'Configure the event that starts this workflow.',app:'Webhook'},ai:{title:'AI processing step',description:'Analyse input and return a structured result.',app:'OpenAI'},condition:{title:'Business condition',description:'Choose the rule that controls the next path.',app:'Rules'},action:{title:'New action',description:'Choose an app and action to perform.',app:'Slack'}};
    const item=meta[kind];
    setNodes(current=>[...current,{id,type:'workflowStep',position:position||{x:120+(current.length%3)*80,y:120+current.length*35},data:{kind,...item,model:'gpt-4o-mini',prompt:'',status:'idle'}}]);
    setSelectedNode(id);setRunResult('idle');notify('Step added to your workflow');
  },[setNodes,notify]);

  const updateSelected=(patch:Partial<StepData>)=>{
    if(!selectedNode)return;
    setNodes(current=>current.map(node=>node.id===selectedNode?{...node,data:{...node.data,...patch}}:node));
    setRunResult('idle');
  };
  const removeSelected=()=>{
    if(!selectedNode)return;
    setNodes(current=>current.filter(node=>node.id!==selectedNode));
    setEdges(current=>current.filter(edge=>edge.source!==selectedNode&&edge.target!==selectedNode));
    setSelectedNode(null);notify('Step removed');
  };
  const save=()=>{
    try{localStorage.setItem('iapfsai-graph-'+workflowId,JSON.stringify({nodes,edges}));}catch{/* No-op */}
    notify('Workflow saved in this browser');
  };

  const runWorkflow=async()=>{
    if(isRunning||nodes.length===0)return;
    setIsRunning(true);setRunResult('idle');setRunLogs(['Execution started · Demo environment']);
    setNodes(current=>current.map(node=>({...node,data:{...node.data,status:'idle',output:''}})));
    const started=Date.now();let failed=false;
    for(let index=0;index<nodes.length;index++){
      const node=nodes[index];
      setNodes(current=>current.map(item=>item.id===node.id?{...item,data:{...item.data,status:'running'}}:item));
      setRunLogs(current=>[...current,'Running: '+node.data.title]);
      await wait(520);
      if(simulateFailure&&index===Math.min(2,nodes.length-1)){
        failed=true;
        setNodes(current=>current.map(item=>item.id===node.id?{...item,data:{...item.data,status:'failed',output:'Simulated failure: validation rule did not pass.'}}:item));
        setRunLogs(current=>[...current,'Failed: '+node.data.title+' · Simulated validation error','Execution stopped. Review the failed step and retry.']);
        break;
      }
      setNodes(current=>current.map(item=>item.id===node.id?{...item,data:{...item.data,status:'success',output:'Sample output generated successfully.'}}:item));
      setRunLogs(current=>[...current,'Completed: '+node.data.title]);
    }
    const duration=((Date.now()-started)/1000).toFixed(1)+'s';
    setRunResult(failed?'failed':'success');setIsRunning(false);
    if(!failed)setRunLogs(current=>[...current,'Workflow completed successfully · '+duration]);
    onRunComplete({id:'EX-'+String(Date.now()).slice(-6),workflow:workflowName,status:failed?'Failed':'Success',duration,time:'Just now',steps:(failed?Math.min(3,nodes.length):nodes.length)+' / '+nodes.length,owner:'Demo run',detail:failed?'Simulated failure':'All workflow steps completed in demo mode'});
  };

  const icon=selectedData?.kind==='ai'?Bot:selectedData?.kind==='condition'?GitBranch:selectedData?.kind==='trigger'?Zap:Activity;
  const SelectedIcon=icon;

  return <div className="builder-page">
    <div className="builder-heading">
      <div><button className="back-link" onClick={onExit}>← Back to workflows</button>
        <div className="builder-title-row"><input aria-label="Workflow name" value={workflowName} onChange={event=>onRename(event.target.value)} /><span className={'status-pill '+workflowStatus.toLowerCase()}>{workflowStatus}</span></div>
        <p>Design, configure and test each step. Changes are saved locally in this demo.</p>
      </div>
      <div className="builder-actions"><button className="btn secondary" onClick={save}><Save size={15}/> Save draft</button><button className="btn secondary" onClick={()=>setSimulateFailure(value=>!value)} disabled={isRunning}>{simulateFailure?'Failure test ON':'Test failure'}</button><button className="btn primary" onClick={runWorkflow} disabled={isRunning||nodes.length===0}>{isRunning?<Activity size={15}/>:<Play size={15}/>} {isRunning?'Running…':'Test workflow'}</button><button className="btn publish" onClick={()=>{save();onStatusUpdate('Active');notify('Workflow published in demo mode')}}><Check size={15}/> Publish</button></div>
    </div>
    <div className="builder-toolbar"><div><span className="toolbar-dot"/> {nodes.length} steps · {edges.length} connections</div><span className="demo-label">LOCAL DEMO · NO EXTERNAL SERVICES CALLED</span></div>
    <div className="builder-workspace">
      <WorkflowCanvas nodes={nodes} edges={edges} onNodesChange={onNodesChange} onEdgesChange={onEdgesChange} onConnect={onConnect} onNodeClick={setSelectedNode} onAddNode={addNode}/>
      <aside className="properties-panel">
        <div className="properties-head"><div><b>Step properties</b><small>Configure the selected node</small></div><button className="icon-button" onClick={()=>setSelectedNode(null)} aria-label="Clear selection"><X size={15}/></button></div>
        {selectedData?<div className="property-content">
          <div className="selected-step"><span className={'library-icon '+selectedData.kind}><SelectedIcon size={18}/></span><div><b>{selectedData.title}</b><small>{selectedData.kind.toUpperCase()}</small></div></div>
          <label>STEP NAME<input value={selectedData.title} onChange={event=>updateSelected({title:event.target.value})}/></label>
          <label>DESCRIPTION<textarea value={selectedData.description} onChange={event=>updateSelected({description:event.target.value})}/></label>
          <label>CONNECTED APP<input value={selectedData.app} onChange={event=>updateSelected({app:event.target.value})}/></label>
          {selectedData.kind==='ai'&&<><label>MODEL<select value={selectedData.model||'gpt-4o-mini'} onChange={event=>updateSelected({model:event.target.value})}><option>gpt-4o-mini</option><option>gpt-4o</option><option>claude-3-5-sonnet</option><option>claude-3-haiku</option></select></label><label>AI PROMPT<textarea className="prompt-field" value={selectedData.prompt||''} onChange={event=>updateSelected({prompt:event.target.value})} placeholder="Describe what the AI step should do…"/></label><div className="property-note">Sample AI configuration only. No provider API is called.</div></>}
          {selectedData.kind==='condition'&&<label>RULE<input defaultValue="qualification_score >= 70" onChange={()=>updateSelected({description:'Condition rule: qualification_score >= 70'})}/></label>}
          <div className="property-note">Credentials and live app connections are not configured in this frontend demo.</div>
          <button className="btn danger full-width" onClick={removeSelected}><Trash2 size={14}/> Remove step</button>
        </div>:<div className="empty-properties"><GitBranch size={24}/><b>Select a step</b><p>Choose a node on the canvas to inspect and edit its settings.</p></div>}
      </aside>
    </div>
    <div className="execution-panel">
      <div className="execution-panel-head"><div><b>Test execution</b><small>Step-by-step simulated run output</small></div><span className={'run-state '+runResult}>{isRunning?'RUNNING':runResult==='success'?'SUCCESS':runResult==='failed'?'FAILED':'READY'}</span></div>
      {runLogs.length?<div className="run-log">{runLogs.map((line,index)=><div key={index}><span>{String(index+1).padStart(2,'0')}</span>{line}</div>)}</div>:<div className="run-empty">Run the workflow to inspect node status, sample output and execution logs.</div>}
      {runResult==='failed'&&<button className="text-action" onClick={runWorkflow} disabled={isRunning}>Retry test run</button>}
      {runResult==='success'&&<div className="success-note"><CheckCircle2 size={15}/> Demo execution completed. No live external actions were performed.</div>}
    </div>
  </div>;
}
