import "./App.css";
import Editor from "@monaco-editor/react";
import { MonacoBinding } from "y-monaco";
import * as Y from "yjs";
import { SocketIOProvider } from "y-socket.io";
import { useRef, useMemo } from "react";
function App() {
  const editorRef = useRef(null);
  const monacoBindingRef = useRef<MonacoBinding | null>(null);

  const ydoc = useMemo(() => new Y.Doc(), []);
  const yText = useMemo(() => ydoc.getText("monaco"), [ydoc]);

  const handleMount = (editor: any) => {
    editorRef.current = editor;
    const provider = new SocketIOProvider(
      "http://localhost:3000",
      "monaco",
      ydoc,
      { autoConnect: true },
    );
    const model = editor.getModel();
    if (!model) {
      return;
    }

    monacoBindingRef.current = new MonacoBinding(
      yText,
      model,
      new Set([editor]),
      provider.awareness,
    );
  };
  return (
    <>
      <main className="flex gap-4 p-2 min-h-screen bg-gray-950">
        <aside className="w-1/5 rounded-md bg-gray-800"></aside>
        <section className="w-4/5 rounded-md bg-zinc-800 overflow-hidden">
          <Editor
            height="100%"
            defaultLanguage="javascript"
            defaultValue="// some comment"
            theme="vs-dark"
            onMount={handleMount}
          />
        </section>
      </main>
    </>
  );
}

export default App;
