'use client';
import { useCallback } from 'react';
import { ReactFlow, Background, Controls, MiniMap, Handle, Position, type Node, type Edge, type NodeProps, type Connection } from '@xyflow/react';
import { Bot, GitBranch, Mail, Zap, Database, Plus, Search, Workflow } from 'lucide-react';
import type { NodeKind, StepData } from '@/lib/workflow-types';
const kindMeta: Record<NodeKind, { label: string; icon: typeof Zap }> = { trigger:{label:'Trigger',icon:Zap}, ai:{label:'AI action',icon:Bot}, condition:{label:'Condition',icon:GitBranch}, action:{label:'Action',icon:Database} };
function WorkflowStepNode({ data, selected }: NodeProps<Node<StepData>>) {
  const meta = kindMeta[data.kind]; const Icon = meta.icon;
  return <div className={'workflow-node '+data.kind+(selected?' selected':'')+(data.status?' status-'+data.status:'')}>
    <Handle type="target" position={Position.Top}/>
    <div className="workflow-node-head"><span className={'workflow-node-icon '+data.kind}><Icon size={15}/></span><span className="workflow-node-kind">{meta.label}</span><span className={'node-status-dot '+(data.status||'idle')}/></div>
    <strong>{data.title}</strong><p>{data.description}</p>
    <div className="workflow-node-app"><span>{data.app.slice(0,2).toUpperCase()}</span>{data.app}</div>
    <Handle type="source" position={Position.Bottom}/>
  </div>;
}
const nodeTypes = { workflowStep: WorkflowStepNode };
type Props = { nodes:Node<StepData>[]; edges:Edge[]; onNodesChange:(changes:any)=>void; onEdgesChange:(changes:any)=>void; onConnect:(connection:Connection)=>void; onNodeClick:(id:string)=>void; onAddNode:(kind:NodeKind,position?:{x:number;y:number})=>void };
export default function WorkflowCanvas({nodes,edges,onNodesChange,onEdgesChange,onConnect,onNodeClick,onAddNode}:Props) {
  const onDragOver=useCallback((event:React.DragEvent)=>{event.preventDefault();event.dataTransfer.dropEffect='move';},[]);
  const onDrop=useCallback((event:React.DragEvent<HTMLDivElement>)=>{event.preventDefault();const kind=event.dataTransfer.getData('application/workflow-node') as NodeKind;if(!kind||!['trigger','ai','condition','action'].includes(kind))return;const bounds=event.currentTarget.getBoundingClientRect();onAddNode(kind,{x:event.clientX-bounds.left-90,y:event.clientY-bounds.top-35});},[onAddNode]);
  const palette=[{kind:'trigger' as NodeKind,label:'App event',detail:'Start an automation',icon:Zap},{kind:'trigger' as NodeKind,label:'Schedule',detail:'Run at a set time',icon:Workflow},{kind:'ai' as NodeKind,label:'AI action',detail:'Generate or analyse',icon:Bot},{kind:'condition' as NodeKind,label:'Condition',detail:'Branch on a rule',icon:GitBranch},{kind:'action' as NodeKind,label:'Send message',detail:'Email or chat',icon:Mail},{kind:'action' as NodeKind,label:'Update record',detail:'Write to an app',icon:Database}];
  return <div className="builder-layout">
    <aside className="node-library"><div className="library-title"><div><b>Step library</b><small>Drag a step to the canvas</small></div><Search size={15}/></div>
      {['TRIGGERS','AI & LOGIC','ACTIONS'].map((group,index)=><div className="library-group" key={group}><span className="library-group-label">{group}</span>
        {palette.filter(item=>index===0?item.kind==='trigger':index===1?item.kind==='ai'||item.kind==='condition':item.kind==='action').map(item=>{const Icon=item.icon;return <button className="library-item" key={item.label} draggable onDragStart={event=>event.dataTransfer.setData('application/workflow-node',item.kind)} onClick={()=>onAddNode(item.kind)}><span className={'library-icon '+item.kind}><Icon size={15}/></span><span><b>{item.label}</b><small>{item.detail}</small></span><Plus size={14}/></button>;})}
      </div>)}
      <div className="library-tip">Tip: connect steps by dragging from one handle to another.</div>
    </aside>
    <div className="flow-canvas" onDragOver={onDragOver} onDrop={onDrop}>
      <div className="canvas-topline"><span><i/> WORKFLOW CANVAS</span><span>{nodes.length} steps · {edges.length} connections</span></div>
      <ReactFlow nodes={nodes} edges={edges} nodeTypes={nodeTypes} onNodesChange={onNodesChange} onEdgesChange={onEdgesChange} onConnect={onConnect} onNodeClick={(_,node)=>onNodeClick(node.id)} fitView fitViewOptions={{padding:0.25}} minZoom={0.25} maxZoom={1.5}>
        <Background color="#dfe5ef" gap={22} size={1}/><Controls/>
        <MiniMap nodeColor={node=>{const kind=(node.data as StepData).kind;return kind==='ai'?'#8979ed':kind==='trigger'?'#32a98c':kind==='condition'?'#d99b43':'#6e91d7';}} maskColor="rgba(247,249,252,.75)"/>
      </ReactFlow>
      <div className="canvas-footnote">Demo mode · Workflow steps are simulated locally</div>
    </div>
  </div>;
}
