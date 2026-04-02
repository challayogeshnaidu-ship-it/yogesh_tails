import AppRoutes from './routes/AppRoutes';
import { PortalProvider } from './context/PortalContext';

function App() {
  return (
    <div className="App">
      <PortalProvider>
        <AppRoutes />
      </PortalProvider>
    </div>
  );
}

export default App;
