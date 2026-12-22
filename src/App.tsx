import React from 'react'
import Header from './components/Header'
import Wallet from './components/Wallets'
import Crud from './components/Crud'
import Works from './components/Works'
import Collection from './components/Collection'
import Trending from './components/Trending'
import Live from './components/Live'
import Influencers from './components/Joined'
import Footer from './components/Footer'

const App = () => {
  return (
    <div>
      <Header />
      <Wallet />
      <Crud />
      <Works />
      <Collection />
      <Trending />
      <Live />
      <Influencers />
      <Footer />
    </div>
  )
}

export default App
