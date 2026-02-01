import React from 'react';
import './App.css';
import BasicInfo from './basicInfo';

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
        person : {
          fName: 'Housh',
          lName: 'Abbaszadeh',
          email: 'abbaszhoushmand@gmail.com',
          location: 'Charlotte, NC'
        }
    };
  }

  render() {
    return (
      <div className="App">
          <BasicInfo person={this.state.person} />
      </div>
    );
  }
}

export default App;