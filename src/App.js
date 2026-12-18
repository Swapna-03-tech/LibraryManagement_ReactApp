import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';

import AppRouter from './routes/AppRouter';
import { store, persistor } from './redux/store';

function App() {

    return (
        <Provider store={store}>
            <PersistGate loading={null} persistor={persistor}>
                <BrowserRouter>
                    <AppRouter />
                </BrowserRouter>
            </PersistGate>
        </Provider>
    );
}

export default App;