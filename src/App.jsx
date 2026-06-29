import './index.css'
import './reset.css'
import { Layout } from 'antd';
import AppContent from './components/AppContent'
import AppFooter from './components/AppFooter'

const { Header, Footer, Sider, Content } = Layout;


function App() {

  return ( 
      <Layout className='app'>
        <AppContent />
        <AppFooter />
      </Layout>
  )
}

export default App
