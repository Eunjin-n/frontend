window.global = window;
import { Component } from './pages/Component';
import { Route, Routes} from 'react-router-dom';

function App() {


  return (
    <>
      <Routes>
        <Route path='/home' Component={Component} />
      </Routes>
    </>
  )
}

export default App
