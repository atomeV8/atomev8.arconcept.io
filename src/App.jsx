import { useState } from 'react'
import { supabase } from './lib/supabaseClient'
import './App.css'

function App() {
  const [name, setName] = useState("");
  const [showName, setShowName] = useState("");
  const [idea, setIdea] = useState("");
  const [submitMessage, setSubmitMessage] = useState(null);

  function handleNameChange(e) {
    setName(e.target.value);
  }
  function handleIdeaChange(e) {
    setIdea(e.target.value);
  }
  function handleShowNameChange(e) {
    setShowName(e.target.value);
    // test
  }


  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitMessage(null);

    try {
      const { error } = await supabase.from('ideas').insert({
        id: crypto.randomUUID(),
        idea,
        author: name,
        author_shown: showName,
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
      <label>Afficher le nom:
        <input type="checkbox" value={showName} onChange={handleShowNameChange}></input>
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
    </form>
  )
}


export default App
