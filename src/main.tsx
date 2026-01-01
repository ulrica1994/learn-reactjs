import { StrictMode } from 'react';
import ReactDom from 'react-dom/client';

//Difine an App component
const App = () =>{
  return (
    <h1>Your First Component</h1>
  );
}
// Export the App component
export default App;

//Create the root element
const root = ReactDom.createRoot(document.getElementById('root') as HTMLElement);

//Render the App component
root.render(
// Wrap the App component with StrictMode，非必须
  <StrictMode>
    <App />
  </StrictMode>
);