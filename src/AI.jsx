import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import { ArrowUpRight, ArrowRight } from 'lucide-react'
import './ai.css'

const steps = [
  ['Define', 'Start with a testable outcome', 'I write down what the user should be able to do and what needs to keep working. For a voice editor, that includes what happens if the user cancels.', 'Keep the original selection when dictation is cancelled.'],
  ['Build', 'Split up independent tasks', 'I give each agent a specific piece to own. One can trace how the app stores a selection while another checks what the speech engine sends back.', 'Trace selection state. Check the empty transcript case.'],
  ['Verify', 'Exercise the failure case', 'I read the diff and try the interaction myself. If I can’t explain why it works, I go back through the code before shipping it.', 'Select text → start dictation → cancel → compare the text.'],
]
export function AIPage() {
  const [active, setActive] = useState(0)
  return <div className="wrap page ai-page">
    <div className="page-heading"><h1>AI lab</h1>
      <p>I build the parts people interact with, from streaming chat replies to voice controls. I’m especially interested in how much of that can run locally on my Mac.</p>
    </div>
    <div className="lab-window">
      <div className="lab-bar"><i aria-hidden="true"/>Fleet · My development workflow</div>
      <div className="lab-body">
        <div className="lab-stage">
          <div role="group" aria-label="Workflow stage">
            {steps.map(([label], i) => <button key={label} onClick={() => setActive(i)} aria-pressed={i === active}>{label}</button>)}
          </div>
          <div key={active} aria-live="polite">
            <h2>{steps[active][1]}</h2>
            <p>{steps[active][2]}</p>
          </div>
          <Link to="/writing/$slug" params={{slug:'fleet-a-working-system'}}>Read about Fleet <ArrowRight size={17}/></Link>
        </div>
        <div className="lab-example">
          <svg viewBox="0 0 30 24" width="94" fill="currentColor" aria-hidden="true" shapeRendering="crispEdges">
            <path d="M13 0h4v4h-1v2h9v2h2v3h3v8h-3v3h-2v2H5v-2H3v-3H0v-8h3V8h2V6h9V4h-1Z"/>
            <path fill="#131629" d="M6 10h18v10H6z"/>
            <path d={['M9 12h3v5H9zm9 0h3v5h-3z','M8 12h2v1h2v1h2v2h-2v1h-2v1H8v-2h2v-2H8zm8 4h6v2h-6z','M10 14h2v1h2v1h1v-2h2v-2h2v-1h2v3h-2v2h-2v2h-4v-1h-2v-1h-1z'][active]}/>
          </svg>
          <small>Voice editor example · 0{active+1}/03</small>
          <p key={active}>{steps[active][3]}</p>
        </div>
      </div>
    </div>
    <section>
      <h2>Local experiments</h2>
      <div className="lab-row">
        <h3>Fine-tuning Qwen</h3>
        <div><p>My first local model ran in Ollama. I moved to LM Studio and then MLX on Apple silicon. For my Qwen coding experiment, I put together 331 examples covering React, Python, JavaScript, system design and tool use.</p>
        <a href="https://huggingface.co/nachikethreddyy/qwen3.5-8b-distilled-MLX" target="_blank" rel="noopener noreferrer">Model on Hugging Face <ArrowUpRight size={17}/></a>
        <a href="https://github.com/NachikethReddyY/qwen3-distill" target="_blank" rel="noopener noreferrer">Training code <ArrowUpRight size={17}/></a></div>
      </div>
      <div className="lab-row">
        <h3>Local Agent Harness</h3>
        <div><p>Two friends and I built LAH to see what happens between a prompt and a reply. We’ve been working on tool calls, memory and the handoff between agents. I’m exploring whether a small specialist model can beat a larger general model on one well-defined task.</p>
        <Link to="/writing/$slug" params={{slug:'currently-building-lah'}}>Inside the harness <ArrowRight size={17}/></Link></div>
      </div>
    </section>
  </div>
}
