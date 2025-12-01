import React, {Suspense} from 'react';
const RemoteApp = React.lazy(() => import('remoteApp/App'));

const App = () => {
  return (
    <div>
      <h1>Hello from the Host!</h1>
      <Suspense fallback={<div>Loading Remote App...</div>}>
        <RemoteApp message="Hello from Host!" />
      </Suspense>
    </div>
  );
};

export default App;