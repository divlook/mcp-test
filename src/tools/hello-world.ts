import z from 'zod'
import { server } from '../server.js'

const inputSchema = {
  inputTime: z
    .date()
    .default(() => new Date())
    .describe('The time the input was created'),
}

const outputSchema = {
  inputTime: z.date(),
  outputTime: z.date(),
  diff: z
    .number()
    .describe('The difference in milliseconds between input and output time'),
}

server.registerTool(
  'hello_world',
  {
    title: 'Hello World',
    description: 'Hello World Tool',
    inputSchema,
    outputSchema,
  },
  ({ inputTime }) => {
    const outputTime = new Date(inputTime.getTime() + 1000)
    const diff = outputTime.getTime() - inputTime.getTime()

    return {
      structuredContent: {
        inputTime,
        outputTime,
        diff,
      },
      content: [
        {
          type: 'text',
          text: `input:${inputTime}\noutput:${outputTime}\ndiff:${diff}`,
        },
      ],
    }
  },
)
