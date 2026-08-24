import React from "react";
import ReactDom from "react-dom/client";
import {Provider} from "react-redux";
import {BrowserRouter} from "react-router";
import {store} from "./app/store"; 
import App from './App.jsx'
import './index.css'

ReactDom.createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <BrowserRouter>
    <App />
    </BrowserRouter>
  </Provider>
)
