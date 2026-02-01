import React from 'react';
import './App.css';

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      person: {}
    };
  }

  render() {
    return (
        <div style={{
            border: '2px solid #3498db',
            borderRadius: '10px',
            padding: '20px',
            margin: '20px auto',
            maxWidth: '500px',
            backgroundColor: '#f8f9fa',
            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)' }}>
            
            <h1 style={{
            color: '#2c3e50',
            borderBottom: '3px solid #3498db',
            paddingBottom: '10px',
            marginBottom: '20px'
            }}>Personal Information</h1>
            
            <p style={{ fontSize: '16px', margin: '10px 0' }}>
            <strong>First Name:</strong> Housh
            </p>
            <p style={{ fontSize: '16px', margin: '10px 0' }}>
            <strong>Last Name:</strong> Abbaszadeh
            </p>
            <p style={{ fontSize: '16px', margin: '10px 0' }}>
            <strong>Email:</strong> AbbaszHoushmand@gmail.com
            </p>
            <p style={{ fontSize: '16px', margin: '10px 0' }}>
            <strong>Location:</strong> Charlotte, NC
            </p>
        </div>
);
  }
}

export default App;