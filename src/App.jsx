import { useState } from 'react'
import { supabase } from './lib/supabaseClient'
import './App.css'

function App() {
  const [name, setName] = useState("");
  const [idea, setIdea] = useState("");
  const [submitMessage, setSubmitMessage] = useState(null);

  function handleNameChange(e) {
    setName(e.target.value);
  }
  function handleIdeaChange(e) {
    setIdea(e.target.value);
  }

  async function getInstruments() {
    /*const { data, error } = await supabase.from('ideas').select('*')
    if (error) {
      console.error(error)
      return
    }
    console.log(data)*/
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitMessage(null);

    try {
      const { error } = await supabase.from('ideas').insert({
        id: crypto.randomUUID(),
        idea,
        author: name,
        author_shown: false,
        status: 0,
      });
      if (error) throw error;

      setSubmitMessage({ text: "Idée envoyée.", isError: false });
    } catch (error) {
      console.error(error);
      setSubmitMessage({
        text: `Erreur lors de l'envoi : ${error?.message || 'erreur inconnue'}`,
        isError: true,
      });
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>Nom (optionel):
        <input
          type="text"
          value={name}
          onChange={handleNameChange}
        />
      </label>
      <p />
      <label>Idée:
        <input
          type="text"
          value={idea}
          onChange={handleIdeaChange}
          required={true}
        />
      </label>
      <p />
      <input type="submit" />
      {submitMessage && (
        <p role={submitMessage.isError ? 'alert' : 'status'}>{submitMessage.text}</p>
      )}
      <button type="button" onClick={getInstruments}>test</button>
    </form>
  )
}


export default App
