import CircleArea from './components/CircleArea';
import CurrencyInput from './components/CurrencyInput';
import EulerFormula from './components/EulerFormula';
import Pythagorean from './components/Pythagorean';
import QuadraticFormula from './components/QuadraticFormula';
import SphereVolume from './components/SphereVolume';

export default function App() {
  return (
    <div>
      <h1>Математические формулы</h1>
      <ol>
        <CircleArea />
        <Pythagorean />
        <QuadraticFormula />
        <SphereVolume />
        <EulerFormula />
        <CurrencyInput />
      </ol>
    </div>
  );
}
