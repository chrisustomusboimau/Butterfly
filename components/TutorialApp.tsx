import { Welcome } from "./chapters/Welcome";
import { Components } from "./chapters/Components";
import { Wiring } from "./chapters/Wiring";
import { Program } from "./chapters/Program";
import { CodeChapter } from "./chapters/CodeChapter";
import { Wings } from "./chapters/Wings";
import { TestChapter } from "./chapters/TestChapter";
import { Finale } from "./chapters/Finale";

/** The whole tutorial is one page: read it from top to bottom. */
export function TutorialApp() {
  return (
    <main>
      <Welcome />
      <Components />
      <Wiring />
      <Program />
      <CodeChapter />
      <Wings />
      <TestChapter />
      <Finale />
    </main>
  );
}
