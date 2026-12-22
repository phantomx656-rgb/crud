import React from 'react'
import Header from './components/Header'
import Wallet from './components/Wallets'
import Crud from './components/Crud'

import Collection from './components/Collection'
import Trending from './components/Trending'


import Footer from './components/Footer'

const App = () => {
  return (
    <div>
      <Header />
      <Wallet />
      <Crud />
      
      <Collection />
      <Trending />
      
      
      <Footer />
    </div>
  )
}

export default App
