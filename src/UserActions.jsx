import { Component } from 'react';

class UserActions extends Component {
  render() {
    const { 
      isOnline, 
      isDarkMode, 
      likes, 
      onToggleOnline, 
      onToggleDarkMode, 
      onIncrementLikes 
    } = this.props;

    return (
      <div className="user-actions">
        <div className="button-group">
          <button className="btn" onClick={onToggleOnline}>
            {isOnline ? 'Go Offline' : 'Go Online'}
          </button>
          
          <button className="btn btn-theme" onClick={onToggleDarkMode}>
            {isDarkMode ? 'Light Mode' : 'Dark Mode'}
          </button>
        </div>

        <div className="like-section" style={{ marginTop: '25px', paddingTop: '15px' }}>
          <button 
            className="btn" 
            style={{ backgroundColor: '#474aff' }} 
            onClick={onIncrementLikes}
          >
             Like
          </button>
          
          <p style={{ marginTop: '10px', fontSize: '18px', fontWeight: 'bold' }}>
            So Like: {likes}
          </p>
        </div>
      </div>
    );
  }
}

export default UserActions;