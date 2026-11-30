import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import SelectMenuPlugins from './SelectMenuPlugins.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SelectMenuPlugins 
      onChange={(valeurChoisie) => console.log('Option sélectionnée :', valeurChoisie)} 
    />
  </StrictMode>,
)
