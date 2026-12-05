import type { Edge, Node } from '@xyflow/react';
export type NodeKind = 'trigger' | 'ai' | 'condition' | 'action';
export type StepStatus = 'idle' | 'running' | 'success' | 'failed';
export type StepData = { kind: NodeKind; title: string; description: string; app: string; model?: string; prompt?: string; status?: StepStatus; output?: string };
export type WorkflowGraph = { nodes: Node<StepData>[]; edges: Edge[] };
function step(id: string, kind: NodeKind, title: string, description: string, app: string, x: number, y: number, prompt?: string): Node<StepData> {
  return { id, type: 'workflowStep', position: { x, y }, data: { kind, title, description, app, model: 'gpt-4o-mini', prompt: prompt || '', status: 'idle' } };
}
export function createStarterGraph(): WorkflowGraph {
  const nodes = [
    step('trigger-1','trigger','New event received','Start when a new event arrives.','Webhook',40,150),
    step('ai-1','ai','Analyse with AI','Extract useful information from the incoming data.','OpenAI',330,150,'Analyse the incoming payload and return a concise structured summary.'),
    step('condition-1','condition','Check qualification','Continue when the lead meets the qualification rule.','Rules',620,150),
    step('action-1','action','Update business record','Write the result to your connected business app.','Google Sheets',910,70),
    step('action-2','action','Notify the team','Send a message with the result and next step.','Slack',910,270)
  ];
  return { nodes, edges: [{id:'e1',source:'trigger-1',target:'ai-1',animated:true},{id:'e2',source:'ai-1',target:'condition-1',animated:true},{id:'e3',source:'condition-1',target:'action-1',label:'Yes',animated:true},{id:'e4',source:'condition-1',target:'action-2',label:'No',animated:true}] };
}
export function createTemplateGraph(templateName: string): WorkflowGraph {
  const title = templateName.toLowerCase();
  const support = title.includes('support') || title.includes('ticket');
  const finance = title.includes('invoice') || title.includes('finance');
  const meeting = title.includes('meeting') || title.includes('notes');
  const lead = title.includes('lead') || title.includes('enrichment');
  const triggerTitle = support ? 'New support ticket' : finance ? 'Invoice overdue' : meeting ? 'Meeting transcript ready' : lead ? 'New lead captured' : 'New business event';
  const aiTitle = support ? 'Classify ticket' : finance ? 'Review payment status' : meeting ? 'Extract decisions' : lead ? 'Enrich lead profile' : 'Analyse event';
  const actionTitle = support ? 'Create suggested reply' : finance ? 'Prepare reminder' : meeting ? 'Update CRM notes' : lead ? 'Update lead record' : 'Update business app';
  const nodes = [
    step('trigger-1','trigger',triggerTitle,'A new event starts this automation.','Webhook',40,160),
    step('ai-1','ai',aiTitle,'Use an AI model to analyse and structure the event.','OpenAI',330,160,'Analyse the input. Return a concise JSON object with key fields, classification and recommended next action.'),
    step('condition-1','condition','Check business rules','Evaluate the result against the configured rules.','Rules',620,160),
    step('action-1','action',actionTitle,'Write the structured result to the selected app.',meeting?'HubSpot':'Google Sheets',910,60),
    step('action-2','action','Notify the owner','Send a summary to the responsible team member.','Slack',910,270)
  ];
  return { nodes, edges: [{id:'e1',source:'trigger-1',target:'ai-1',animated:true},{id:'e2',source:'ai-1',target:'condition-1',animated:true},{id:'e3',source:'condition-1',target:'action-1',label:'Match',animated:true},{id:'e4',source:'condition-1',target:'action-2',label:'Review',animated:true}] };
}
