import logo from './logo.svg';
import './App.css';

import React, { Component } from 'react'
import Navbar from './Components/Navbar';
import News from './Components/News';
import {
  BrowserRouter as Router,
  Routes,
  Route
} from 'react-router-dom';

import LoadingBar from "react-top-loading-bar";



export default class App extends Component {
  // c='milly';
  apiKey=process.env.REACT_APP_NEWS_API
  state={
    progress:10
  }
  setProgress=(progress)=>{
    this.setState({progress:progress})
  }
  render() {
    return (
      <div>
        
        {/* hello {this.c} */}
        <Router>
            <Navbar/>
             <LoadingBar
             height={3}
        color="#f11946"
        progress={this.state.progress}
    
      />
<Routes>
  <Route exact path="/" element={<News setProgress={this.setProgress} apiKey={this.apiKey}  pageSize={9} country='us' 
  category='sports'/>} />
       <Route exact path="/sports" element={<News setProgress={this.setProgress} apiKey={this.apiKey}  pageSize={9} country='us' category='sports'/>} />
         <Route exact path="/about" element={<News setProgress={this.setProgress} apiKey={this.apiKey}  pageSize={9} country='us' category='General'/>} />
           <Route exact path="/Business" element={<News setProgress={this.setProgress} apiKey={this.apiKey}  pageSize={9} country='us' category='Business'/>} />  
           <Route exact path="/Entertainment" element={<News setProgress={this.setProgress} apiKey={this.apiKey}  pageSize={9} country='us' category='Entertainment'/>} /> 
            <Route exact path="/sports" element={<News setProgress={this.setProgress} apiKey={this.apiKey}  pageSize={9} country='us' category='sports'/>} /> 
             <Route exact path="/General" element={<News setProgress={this.setProgress} apiKey={this.apiKey}  pageSize={9} country='us' category='General'/>} />
             <Route exact path="/Health" element={<News setProgress={this.setProgress} apiKey={this.apiKey}  pageSize={9} country='us' category='Health'/>} />
 
             <Route exact path="/Science" element={<News setProgress={this.setProgress} apiKey={this.apiKey}  pageSize={9} country='us' category='Science'/>} />
        </Routes>
      
        
        {/* <News setProgress={setProgress}  pageSize={9} country='us' category='sports'/> */}
        </Router>
      </div>
    )
  }
}

