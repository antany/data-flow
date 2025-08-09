import React from 'react';
import useAuth from '../hooks/useAuth';

const Home = ()s => {
  const { user } = useAuth();

  const isAdmin = user && user.authorities.some(auth => auth.authority === 'ROLE_ADMIN');

  return (
    <div>
      <h1>Welcome to the Home Page</h1>
      {isAdmin && <button>Admin Button</button>}
    </div>
  );
};

export default Home;
