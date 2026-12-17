import { BrowserRouter } from 'react-router-dom';
import AppRouter from './routes/AppRouter';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';

import { store, persistor } from './redux/store';


function App() {

    return (

        <BrowserRouter>
            <AppRouter />
        </BrowserRouter>,
        <Provider store={store}>
            <PersistGate loading={null} persistor={persistor}>
                <AppRouter />
            </PersistGate>
        </Provider>

)}

export default App;
