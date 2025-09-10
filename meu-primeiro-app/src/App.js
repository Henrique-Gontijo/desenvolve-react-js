import React, { useState, useEffect } from "react";

import UseProvider from './contexts/user.js';
import Students from './Components/students';
import "./style.css";

function App()
{
  return (
    <UseProvider>
      <div>
        <h3>Escola:</h3>
        <Students />
      </div>
    </UseProvider>
  );
}

export default App;