import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import ShoppingList from './pages/ShoppingList';
import WeeklyMenu from './pages/WeeklyMenu';
import RecipeDetail from './pages/RecipeDetail';
import TimerOverlay from './components/TimerOverlay';

function App() {
    return (
        <Router>
            <Layout>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/shopping-list" element={<ShoppingList />} />
                    <Route path="/menu" element={<WeeklyMenu />} />
                    <Route path="/recipe/:id" element={<RecipeDetail />} />
                </Routes>
                <TimerOverlay />
            </Layout>
        </Router>
    );
}

export default App;
