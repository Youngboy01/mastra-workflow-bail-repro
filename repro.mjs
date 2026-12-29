import { createStep, createWorkflow } from '@mastra/core/workflows';
import { z } from 'zod';

const schemas = { inputSchema: z.any(), outputSchema: z.string() };
const gate = createStep({ id: 'gate', ...schemas, execute: async ({ bail }) => bail('rejected') });
const ship = createStep({ id: 'ship', ...schemas, execute: async () => 'shipped' });

for (const mode of ['then', 'parallel', 'branch']) {
  const workflow = createWorkflow({ id: mode, ...schemas });
  if (mode === 'then') workflow.then(gate);
  if (mode === 'parallel') workflow.parallel([gate]);
  if (mode === 'branch') workflow.branch([[async () => true, gate]]);

  const run = await workflow.then(ship).commit().createRun();
  const { result } = await run.start({ inputData: 'order' });
  console.log(mode, result);
}
