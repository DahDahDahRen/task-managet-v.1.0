import Layout from "./layout/Layout";
import Sidebar from "./components/Sidebar";
import MainContent from "./components/MainContent";
import "./App.css";

function App() {
  return (
    <Layout>
      <Sidebar />
      <MainContent />
    </Layout>
  );
}

export default App;
