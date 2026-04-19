import Navbar from './components/Navbar';
import Home from './pages/Home';
import SoftBackdrop from './components/SoftBackdrop';
import Footer from './components/Footer';
import LenisScroll from './components/lenis';
import { Routes ,Route} from 'react-router-dom';
import Result from './pages/Result';
import Plans from './pages/Plans';
import Loading from './pages/Loading';
import Community from './pages/Community';
import MyGenerations from './pages/MyGenerations';
import Generator from './pages/Generator';

function App() {
	return (
		<>
			<SoftBackdrop />
			<LenisScroll />
			<Navbar />
			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/generator" element={<Generator />} />
				<Route path="/community" element={<Community />} />
				<Route path="/loading" element={<Loading />} />
				<Route path="/plans" element={<Plans />} />
				<Route path="/result" element={<Result  />} />
				<Route path="/my-generations" element={<MyGenerations />} />
			</Routes>
			<Footer />
		</>
	);
}
export default App;