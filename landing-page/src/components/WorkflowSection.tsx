import React from 'react';

const WORKFLOW_STEPS = [
  {
    num: '01',
    title: 'Initialize a local repository',
    body: (
      <>
        <code>relio init</code> creates <code>.relio/project.relio</code> and builds the initial working-tree snapshot. There is no separate <code>relio analyze</code> command.
      </>
    ),
  },
  {
    num: '02',
    title: 'Sync or watch for changes',
    body: (
      <>
        <code>relio sync</code> rebuilds the working-tree graph on demand. <code>relio watch</code> incrementally updates as files change.
      </>
    ),
  },
  {
    num: '03',
    title: 'Inspect services and blast radius',
    body: (
      <>
        <code>relio status</code> and <code>relio impact &lt;symbol&gt;</code> surface nodes, edges, cross-service hops, and unresolved references.
      </>
    ),
  },
  {
    num: '04',
    title: 'Check changes before committing',
    body: (
      <>
        <code>relio check</code> compares <code>HEAD</code> against <code>WORKTREE</code>, <code>--staged</code> index, <code>--incoming</code> pulls, or explicit revisions.
      </>
    ),
  },
  {
    num: '05',
    title: 'Identify tests worth running',
    body: (
      <>
        <code>relio test</code> prints statically linked test files and runnable commands for the detected runner without executing your suite for you.
      </>
    ),
  },
  {
    num: '06',
    title: 'Enforce optional Git guards',
    body: (
      <>
        <code>relio guard install --strict</code> blocks CRITICAL and HIGH findings on staged changes while composing cleanly with existing shell hooks.
      </>
    ),
  },
  {
    num: '07',
    title: 'Explore visually on loopback',
    body: (
      <>
        <code>relio serve</code> binds strictly to <code>127.0.0.1</code> and launches the WebGL Explorer with Live Change Radar and Time Machine.
      </>
    ),
  },
  {
    num: '08',
    title: 'Connect MCP agents by choice',
    body: (
      <>
        <code>relio mcp</code> serves stdio JSON-RPC. <code>relio mcp install</code> and <code>relio mcp skills</code> preview configs and write only after confirmation.
      </>
    ),
  },
];

export function WorkflowSection() {
  return (
    <ol className="steps-grid">
      {WORKFLOW_STEPS.map((step) => (
        <li key={step.num} className="step-card">
          <div className="step-top">
            <span className="step-num">{step.num}</span>
            <h3 style={{ margin: 0 }}>{step.title}</h3>
          </div>
          <p style={{ margin: 0 }}>{step.body}</p>
        </li>
      ))}
    </ol>
  );
}
