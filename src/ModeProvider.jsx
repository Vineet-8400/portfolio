import React, { useState } from 'react';
import ModeContext from './ModeContext';

function ModeProvider({ children }) {
  const [mode, setMode] = useState(true); // true = dark mode

  return (
    <ModeContext.Provider value={{ mode, setMode }}>
      {children}
    </ModeContext.Provider>
  );
}

export default ModeProvider;
