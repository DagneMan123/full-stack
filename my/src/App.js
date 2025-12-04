
import './App.css';
import Hi from './components/class_comp';
import Function from './components/Event_on_func';
import Class from './components/Event_on_class';
import Hello from './components/functional_comp';
import Wellcome from './components/jsx';
import Fullname from './components/propps';
import Subscribe from './components/states';
import Event from './components/Event_Bind';
import CondtionalRender from './components/condtionalRender';
import Programming from './components/Lists';
import Style from './components/style';
import Inline from './components/inline';
import './appStyle.css';
import Styles from './appStyle.module.css';
import Form from './components/Form';
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import Home from './pages/Home';

function App() {
  return (
    <div className="App">
      {/*
      <Router>
        <Routes>
          <Route path= "/" element = {<Home />}/>
        </Routes>
      </Router>
      {/*
      <h1 className="Regularcss">Regular style</h1>
      <h1 className={Styles.modulecss}>Css module style</h1>
    < Hello />
    <Hi />
    <Wellcome  />
    <Fullname name="Eyosiyas" age="23">
      <p>This is react tutorial</p>
      <button>Click me</button>
    </Fullname>
     <Fullname name="Abebe" age="28"/>
      <Fullname name="Nahom" age="21"/>
       
       <Subscribe />
       
       <Function />
       
       <Class />
       <Event/>
      <CondtionalRender />
      <Programming />*/}
      <Style heading={true} /> 
      <Inline />
      <Form />
      
    </div>
   
  );
}

export default App;
