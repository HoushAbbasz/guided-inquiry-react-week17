import React from 'react';
import './App.css';
import BasicInfo from './basicInfo';

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      people: [
        {
          fName: 'Housh',
          lName: 'Abbaszadeh',
          email: 'abbaszhoushmand@gmail.com',
          location: 'Charlotte, NC'
        },
        {
          fName: 'John',
          lName: 'Smith',
          email: 'john.smith@gmail.com',
          location: 'Charlotte, NC'
        },
        {
          fName: 'Jane Doe',
          lName: 'Doe',
          email: 'jane.doe@email.com',
          location: 'Charlotte, NC'
        },
        {
          fName: 'Jordan',
          lName: 'Michael',
          email: 'mj@hotmail.com',
          location: 'Boone, NC'
        }
      ]
    };
  }

  render() {
    return (
      <div className="App">
        <h1>Contact List</h1>
        {this.state.people.map((person, index) => (
          <BasicInfo key={index} person={person} />
        ))}
      </div>
    );
  }
}

export default App;