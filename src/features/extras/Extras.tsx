import { Modes } from './Modes';
import { Terminal } from './Terminal';

/** Lo que acompaña a todas las páginas y llega después de pintarlas. */
export function Extras() {
  return (
    <>
      <Modes />
      <Terminal />
    </>
  );
}
